# ResolveIQ

Phase 1 is a Next.js application shell for Alto Retail customer support and the ResolveIQ employee workspace. It contains no live customer data or integrations.

## Getting started

Use Node.js 20.9 or later and npm:

```sh
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp` if preferred. Configuration values can remain empty for the Phase 1 preview.

## Project structure

- `src/app`: App Router routes and layouts.
- `src/components`: customer and workspace UI.
- `src/lib/branding.ts`: centralized product and organization names.
- `src/lib/translations.ts`: customer portal translations.
- `src/lib/server`: server-only integration configuration.
- `src/lib/validation` and `src/types`: locations for future contracts.

## Integration and scope

No webhook requests or authentication are implemented. The employee workspace is an unauthenticated preview and must not be deployed with sensitive data. Customer submission and tracking are placeholders; no API contracts are assumed. The four environment variables in `.env.example` allow webhook endpoints to be changed when migrating n8n hosting. When implemented, webhook calls must stay on the server; admin and response delivery requests require the `X-ResolveIQ-API-Key` header. Never commit credentials. The existing n8n workflows are outside this application and are not modified.

Run `npm run lint`, `npm run typecheck`, and `npm run build` to validate changes.
