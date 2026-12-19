import 'server-only';

// Admin and delivery integrations use X-ResolveIQ-API-Key.
export function getN8nConfig() {
  return {
    adminWebhookUrl: process.env.N8N_ADMIN_WEBHOOK_URL,
    sendResponseWebhookUrl: process.env.N8N_SEND_RESPONSE_WEBHOOK_URL,
    intakeWebhookUrl: process.env.N8N_INTAKE_WEBHOOK_URL,
    customerApiKey: process.env.N8N_CUSTOMER_API_KEY,
    apiKey: process.env.N8N_API_KEY,
  };
}
