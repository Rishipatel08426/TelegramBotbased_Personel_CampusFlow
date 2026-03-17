# CampusFlow Setup Guide

## 1. Firebase Project

1. Create a Firebase project.
2. Enable Authentication:
   - Email/Password
   - Google
3. Create Firestore in production mode.
4. Enable Storage.
5. Add a web app and copy the config into `.env`.
6. Deploy rules and indexes:

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage
```

## 2. Collections

Create these collections through the UI or let the app create them automatically:

- `users`: `id`, `name`, `email`, `phone`
- `tasks`: `id`, `userId`, `title`, `deadline`, `status`, `reminder24Sent`, `reminder12Sent`, `reminder1Sent`
- `notes`: `id`, `userId`, `title`, `content`, `createdAt`
- `events`: `id`, `userId`, `title`, `datetime`
- `documents`: `id`, `userId`, `fileName`, `fileUrl`, `createdAt`

## 3. Frontend Environment

Use `.env.example` as the template:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_N8N_TASK_WEBHOOK_URL=
VITE_N8N_AI_WEBHOOK_URL=
VITE_N8N_NOTES_WEBHOOK_URL=
```

## 4. n8n Import Order

Import these workflows in this order:

1. `n8n/task-creation-workflow.json`
2. `n8n/reminder-workflow.json`
3. `n8n/notes-workflow.json`
4. `n8n/document-workflow.json`
5. `n8n/ai-and-whatsapp-router.json`

Note:
- The React frontend needs webhook-based `n8n` workflows.
- Telegram Trigger workflows do not plug into the web app directly.
- If you have a Telegram workflow already, use it alongside this project or convert only the relevant command logic into a webhook workflow.

### Task Creation Workflow

The included `n8n/task-creation-workflow.json` is intentionally minimal so it imports cleanly in `n8n Cloud`:

1. Import it
2. Activate it
3. Copy the production webhook URL
4. Put that URL into `VITE_N8N_TASK_WEBHOOK_URL` in `.env`
5. Restart the frontend

Expected request body from the app:

```json
{
  "taskId": "firestore-doc-id",
  "userId": "firebase-user-id",
  "title": "DBMS Assignment",
  "deadline": "2026-03-20T12:00:00.000Z",
  "status": "pending",
  "userEmail": "student@example.com",
  "userName": "Rishi"
}
```

Expected response body from the workflow:

```json
{
  "ok": true,
  "message": "Task received successfully",
  "taskId": "firestore-doc-id",
  "title": "DBMS Assignment",
  "deadline": "2026-03-20T12:00:00.000Z"
}
```

After that basic version works, you can add Google Calendar nodes inside `n8n`.

## 5. Twilio WhatsApp

1. Create a Twilio account.
2. Open the WhatsApp sandbox.
3. Copy the sandbox number and auth credentials.
4. Set the inbound webhook to your `n8n` WhatsApp router workflow URL.
5. Join the sandbox from your phone.

## 6. Google Calendar

1. Create a Google Cloud project.
2. Enable Google Calendar API.
3. Create OAuth credentials or a service account for `n8n`.
4. Add Google credentials inside `n8n`.
5. Choose the calendar ID from `.env` or use `primary`.

## 7. AI Provider

CampusFlow is configured for Groq-first usage.

- Provider: Groq
- Recommended model: `llama-3.3-70b-versatile`
- API base URL: `https://api.groq.com/openai/v1/chat/completions`

Store the API key only in `n8n` credentials or environment variables. The frontend sends plain requests to `n8n`, not directly to Groq.

## 8. Deployment

### Netlify

1. Push the project to GitHub.
2. Connect the repo to Netlify.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add the same frontend environment variables in Netlify.

### Firebase

Deploy rules and indexes after every schema change.

### n8n

Use `n8n.cloud`, Railway, Render, or Docker.

## 9. Hackathon Demo Checklist

- Login works
- Add task from web
- Task appears instantly with countdown
- Task creates calendar event
- WhatsApp confirmation arrives
- AI summary works
- Document upload works
- Reminder workflow is active
