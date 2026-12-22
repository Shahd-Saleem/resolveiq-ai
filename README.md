# ResolveIQ

ResolveIQ is an AI-assisted customer complaint triage and operational intelligence system built on self-hosted n8n. It handles complaint intake, human-in-the-loop approval, SLA monitoring and escalation, approved response delivery, and recurring-issue analytics across five modular workflows.

## Technical Stack

* Orchestration & Runtime: Self-hosted n8n (Community Edition) via Docker and Docker Compose
* AI / LLM: Google Gemini API
* Data & Messaging: Google Sheets, Gmail, and Webhook endpoints
* Configuration & Secrets: Local .env with N8N_ENCRYPTION_KEY (excluded from Git via .gitignore)

## Workflows

| Workflow File | Purpose | Trigger / Flow |
| :--- | :--- | :--- |
| `workflows/ResolveIQ.json` | Main intake, classification, routing, and guardrail checks | Webhook / intake entry -> calls ticket review sub-workflow |
| `workflows/ResolveIQ - Ticket Management & Human Approval.json` | Ticket tracking, approval gate, and review orchestration | Invoked by main workflow -> calls delivery sub-workflow |
| `workflows/ResolveIQ - Approved Customer Response Delivery.json` | Sends approved responses to customers | Invoked after human approval |
| `workflows/ResolveIQ - SLA Monitoring & Escalation.json` | Monitors open tickets and flags SLA breaches | Scheduled check (keep disabled during initial tests) |
| `workflows/ResolveIQ - Recurring Complaint Detection & Business Intelligence.json` | Clusters repeat complaints and summarizes trends | Scheduled analysis (keep disabled during initial tests) |

## Project Structure

```text
resolveiq-ai/
├── workflows/
├── docker-compose.yml
├── .env.example
├── .gitignore
├── LICENSE
└── README.md
