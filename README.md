# n8n-nodes-formbnb

Official FormBnB community node for n8n.

`n8n-nodes-formbnb` lets you create FormBnB forms, submit data to public FormBnB forms, and trigger n8n workflows whenever a new submission is received.

## Features

- Trigger: `New Submission`
- Action: `Create Form`
- Action: `Submit Form`
- Live dropdowns for organizations and forms
- API key authentication

## Installation

In n8n:

1. Open `Settings`
2. Open `Community Nodes`
3. Click `Install`
4. Enter `n8n-nodes-formbnb`
5. Restart n8n if your deployment requires it

You can also install manually:

```bash
npm install n8n-nodes-formbnb
```

## Credentials

Create `FormBnB API` credentials in n8n with:

- `API Key`: your FormBnB API key
- `Base URL`: usually `https://api.formbnb.com`

## Nodes

### FormBnB Trigger

Starts a workflow when FormBnB receives a new submission for a selected form.

How it works:

- n8n registers a webhook subscription with FormBnB
- FormBnB stores the subscription in `automation_webhooks`
- Each new submission is delivered to your n8n webhook URL

### FormBnB

Available operations:

- `Create Form`
- `Submit Form`

`Create Form` uses your authenticated FormBnB API account.

`Submit Form` sends raw JSON to a public FormBnB form endpoint using:

- organization slug
- form slug

## Requirements

- A FormBnB account
- A FormBnB API key
- A reachable FormBnB API deployment for webhook subscriptions if you use `FormBnB Trigger`

## Webhook Trigger Requirements

For `FormBnB Trigger` to work, your FormBnB backend must expose:

- `POST /integrations/n8n/hooks`
- `DELETE /integrations/n8n/hooks`

and must dispatch submission events from FormBnB to stored automation webhooks.

## Package

- npm: `https://www.npmjs.com/package/n8n-nodes-formbnb`

## Development

```bash
pnpm install
pnpm --filter n8n-nodes-formbnb build
pnpm --filter n8n-nodes-formbnb typecheck
```
