import 'server-only';

// Configuration only. No webhook requests are made in Phase 1.
// When integrations are added, admin and delivery requests must authenticate
// with the X-ResolveIQ-API-Key header and remain on the server.
export function getN8nConfig() {
  return {
    adminWebhookUrl: process.env.N8N_ADMIN_WEBHOOK_URL,
    sendResponseWebhookUrl: process.env.N8N_SEND_RESPONSE_WEBHOOK_URL,
    intakeWebhookUrl: process.env.N8N_INTAKE_WEBHOOK_URL,
    apiKey: process.env.N8N_API_KEY,
  };
}
