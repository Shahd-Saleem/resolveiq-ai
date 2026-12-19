import { NextResponse } from 'next/server';
import { getN8nConfig } from '@/lib/server/n8n';
import { complaintSchema, ticketIdSchema } from '@/lib/validation/complaint';

export const runtime = 'nodejs';
const TIMEOUT_MS = 15000;

function failure(code: string, status: number) {
  return NextResponse.json({ success: false, code }, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return failure('VALIDATION_ERROR', 400); }
  const parsed = complaintSchema.safeParse(body);
  if (!parsed.success) return failure('VALIDATION_ERROR', 400);

  const { intakeWebhookUrl, customerApiKey } = getN8nConfig();
  if (!intakeWebhookUrl || !customerApiKey) return failure('UNAVAILABLE', 503);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(intakeWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-ResolveIQ-Customer-Key': customerApiKey },
      body: JSON.stringify(parsed.data),
      signal: controller.signal,
      redirect: 'error',
      cache: 'no-store',
    });
    if (response.status === 401 || response.status === 403) return failure('UNAVAILABLE', 502);
    if (response.status === 400) return failure('VALIDATION_ERROR', 400);
    if (response.status === 500) {
      let data: unknown;
      try { data = await response.json(); } catch { return failure('UNKNOWN_STATUS', 502); }
      if (typeof data === 'object' && data !== null && 'error' in data && data.error === 'STORAGE_ERROR') return failure('STORAGE_ERROR', 502);
      return failure('UNKNOWN_STATUS', 502);
    }
    if (response.status !== 201) return failure('UNKNOWN_STATUS', 502);
    let data: unknown;
    try { data = await response.json(); } catch { return failure('UNKNOWN_STATUS', 502); }
    if (typeof data !== 'object' || data === null || !('success' in data) || data.success !== true || !('ticket_id' in data)) return failure('UNKNOWN_STATUS', 502);
    const ticket = ticketIdSchema.safeParse(data.ticket_id);
    if (!ticket.success) return failure('UNKNOWN_STATUS', 502);
    return NextResponse.json({ success: true, ticket_id: ticket.data }, { status: 201 });
  } catch {
    // A request may have reached n8n even if no response was received.
    return failure('UNKNOWN_STATUS', 504);
  } finally { clearTimeout(timer); }
}
