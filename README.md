# CampusFlow

CampusFlow is a production-ready hackathon starter for an AI-powered student productivity ecosystem built with React, Tailwind, Firebase, Twilio WhatsApp, `n8n`, AI APIs, and Google Calendar.

## Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Firebase Auth, Firestore, Storage
- Automation: `n8n` workflows
- Messaging: Twilio WhatsApp
- AI: Groq via `n8n`
- Calendar: Google Calendar API

## Folder Structure

```text
CampusFlow/
├── docs/
│   ├── CAMPUSFLOW_SETUP.md
│   ├── DEMO_SCRIPT.md
│   └── TWILIO_GOOGLE_CALENDAR_SETUP.md
├── n8n/
│   ├── ai-and-whatsapp-router.json
│   ├── document-workflow.json
│   ├── notes-workflow.json
│   ├── reminder-workflow.json
│   └── task-creation-workflow.json
├── src/
│   ├── components/
│   ├── context/
│   ├── firebase/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── firebase.json
├── firestore.indexes.json
├── firestore.rules
├── netlify.toml
├── package.json
├── postcss.config.js
├── storage.rules
├── tailwind.config.js
└── vite.config.js
```

## Core Features

- Email/password and Google authentication
- Realtime task, note, event, and document sync via Firestore `onSnapshot`
- Live countdown timer per task with green, yellow, and red urgency states
- Firebase Storage file uploads for PDFs and images
- AI summary panel wired to an `n8n` AI webhook
- Modular pages for dashboard, tasks, notes, documents, and events
- Importable `n8n` workflows for task automation, reminders, notes, documents, and WhatsApp routing
- The bundled task workflow is webhook-based for the web app and returns a clean JSON success response. Add Google Calendar in `n8n` after import if you want calendar sync there too.

## Local Run

1. Copy `.env.example` to `.env`
2. Fill in Firebase and `n8n` webhook values
3. Run `npm install`
4. Run `npm run dev`

## Deploy

- Frontend: Netlify
- Firebase: deploy Firestore rules, indexes, and storage rules
- `n8n`: hosted instance or Docker deployment

The full setup, Twilio wiring, Google Calendar steps, and demo flow are in [`docs/CAMPUSFLOW_SETUP.md`](/c:/Users/mohan/OneDrive/Desktop/Hackthon/docs/CAMPUSFLOW_SETUP.md).
