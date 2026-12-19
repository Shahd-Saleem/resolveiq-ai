// Exercise the route with a mocked webhook; this never sends a network request.
/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');
const ts = require('typescript');

function loadTs(file, mocks = {}) {
  const filename = path.resolve(file);
  const source = fs.readFileSync(filename, 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const loaded = new Module(filename, module);
  loaded.filename = filename;
  loaded.paths = Module._nodeModulePaths(path.dirname(filename));
  const original = loaded.require.bind(loaded);
  loaded.require = name => Object.hasOwn(mocks, name) ? mocks[name] : original(name);
  loaded._compile(compiled, filename);
  return loaded.exports;
}

const validation = loadTs('src/lib/validation/complaint.ts');
const route = loadTs('src/app/api/customer/submit/route.ts', {
  '@/lib/validation/complaint': validation,
  '@/lib/server/n8n': { getN8nConfig: () => ({ intakeWebhookUrl: 'https://example.invalid/webhook', customerApiKey: 'test-key' }) },
});
const payload = { customer_name: 'Test Customer', customer_email: 'test@example.com', order_id: '1234', complaint_subject: 'Order issue', complaint_description: 'The order arrived damaged.', previous_contact_attempts: 0 };
const request = data => new Request('http://localhost/api/customer/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });

async function main() {
  let calls = 0;
  global.fetch = async (url, options) => {
    calls++;
    assert.equal(url, 'https://example.invalid/webhook');
    assert.equal(options.headers['X-ResolveIQ-Customer-Key'], 'test-key');
    assert.deepEqual(JSON.parse(options.body), payload);
    return Response.json({ success: true, ticket_id: 'RIQ-20261220-76SJIJ', message: 'ok' }, { status: 201 });
  };
  let response = await route.POST(request(payload));
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { success: true, ticket_id: 'RIQ-20261220-76SJIJ' });
  response = await route.POST(request({ ...payload, order_id: 'a b' }));
  assert.equal(response.status, 400);
  assert.equal(calls, 1);
  for (const [upstream, code] of [
    [new Response('bad', { status: 201 }), 'UNKNOWN_STATUS'],
    [Response.json({ success: true, ticket_id: 'bad' }, { status: 201 }), 'UNKNOWN_STATUS'],
    [Response.json({ error: 'STORAGE_ERROR' }, { status: 500 }), 'STORAGE_ERROR'],
    [new Response(null, { status: 401 }), 'UNAVAILABLE'],
    [Response.json({ success: false }, { status: 400 }), 'VALIDATION_ERROR'],
  ]) {
    global.fetch = async () => upstream;
    response = await route.POST(request(payload));
    assert.equal((await response.json()).code, code);
  }
  global.fetch = async () => { throw new Error('network failure'); };
  response = await route.POST(request(payload));
  assert.equal((await response.json()).code, 'UNKNOWN_STATUS');
  const originalSetTimeout = global.setTimeout;
  let timeoutCalls = 0;
  global.setTimeout = callback => originalSetTimeout(callback, 0);
  global.fetch = async (_url, options) => {
    timeoutCalls++;
    return new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(new Error('aborted'))));
  };
  try {
    response = await route.POST(request(payload));
    assert.equal((await response.json()).code, 'UNKNOWN_STATUS');
    assert.equal(timeoutCalls, 1);
  } finally { global.setTimeout = originalSetTimeout; }
  assert.equal(validation.complaintSchema.safeParse({ ...payload, previous_contact_attempts: 100 }).success, false);
  console.log('Customer submission route mock tests passed.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
