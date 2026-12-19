# ResolveIQ

ResolveIQ is a Next.js application for Alto Retail customer support and the ResolveIQ employee workspace.

## Getting started

Use Node.js 20.9 or later and npm:

```sh
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp` if preferred. To enable customer submission, configure `N8N_INTAKE_WEBHOOK_URL` and `N8N_CUSTOMER_API_KEY` in `.env.local`.

## Project structure

- `src/app`: App Router routes and layouts.
- `src/components`: customer and workspace UI.
- `src/lib/branding.ts`: centralized product and organization names.
- `src/lib/translations.ts`: customer portal translations.
- `src/lib/server`: server-only integration configuration.
- `src/lib/validation` and `src/types`: locations for future contracts.

## Integration and scope

Customer submissions are sent from the server to the configured intake webhook using `X-ResolveIQ-Customer-Key`. Tracking is not implemented. The employee workspace is an unauthenticated preview and must not be deployed with sensitive data. Webhook endpoints are configurable for migration between n8n deployments; future admin and response delivery requests require the `X-ResolveIQ-API-Key` header. Never commit credentials. The existing n8n workflows are outside this application and are not modified.

Run `npm run lint`, `npm run typecheck`, `npm run build`, and `node tests/customer-submit.cjs` to validate changes. The submission tests mock the webhook and do not send complaints.
