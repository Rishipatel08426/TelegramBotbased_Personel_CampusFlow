import { Bot } from 'lucide-react';
import { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import NoteComposer from '../components/NoteComposer';
import { COLLECTIONS } from '../firebase/collections';
import { useAuth } from '../context/AuthContext';
import { useCollection } from '../hooks/useCollection';
import { addNote } from '../services/firestore';
import { triggerAiAutomation, triggerNotesAutomation } from '../services/automation';

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export default function NotesPage() {
  const { user } = useAuth();
  const { items: notes } = useCollection(COLLECTIONS.NOTES, user?.uid);
  const [saving, setSaving] = useState(false);
  const [summaryInput, setSummaryInput] = useState('');
  const [summaryResult, setSummaryResult] = useState('');

  async function handleSave(note) {
    setSaving(true);
    const payload = {
      userId: user.uid,
      title: note.title,
      content: note.content,
      userEmail: user.email,
    };

    try {
      const noteSave = addNote(payload).catch((error) => {
        console.error('CampusFlow note save failed:', error);
        return null;
      });

      // Firestore local cache usually updates instantly; don't keep the button stuck if the network is slow.
      await Promise.race([noteSave, delay(2500)]);

      void triggerNotesAutomation(payload).catch((error) => {
        console.error('CampusFlow note automation failed:', error);
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleSummarize() {
    // AI is called through n8n so provider keys stay server-side.
    const response = await triggerAiAutomation({
      action: 'summarize',
      text: summaryInput,
      userId: user.uid,
      userEmail: user.email,
    });
    setSummaryResult(response.summary || 'No summary returned from the AI workflow.');
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Notes"
        title="Capture study notes and turn long messages into quick bullets"
        description="Notes stay in Firestore while AI summaries are routed through the n8n automation layer so secrets stay out of the frontend."
      />

      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <NoteComposer onSave={handleSave} loading={saving} />

        <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-brand-500/15 p-3 text-brand-200">
              <Bot size={18} />
            </div>
            <div>
              <h3 className="section-title">AI notice summarizer</h3>
              <p className="text-sm text-slate-400">Paste a long announcement and get 3 quick bullets.</p>
            </div>
          </div>
          <textarea
            className="input mt-5 min-h-44 resize-none"
            placeholder="Paste class notice, faculty message, or WhatsApp announcement..."
            value={summaryInput}
            onChange={(event) => setSummaryInput(event.target.value)}
          />
          <button className="btn-primary mt-4" onClick={handleSummarize}>
            Summarize with AI
          </button>
          <div className="mt-4 whitespace-pre-wrap rounded-2xl border border-white/10 bg-slate-900/80 p-4 text-sm text-slate-300">
            {summaryResult || 'Your AI-generated 3-bullet summary will appear here.'}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {notes.map((note) => (
          <div key={note.id} className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
            <p className="text-lg font-semibold text-white">{note.title}</p>
            <p className="mt-3 text-sm leading-7 text-slate-400">{note.content}</p>
          </div>
        ))}
        {!notes.length ? <p className="text-sm text-slate-500">No notes saved yet.</p> : null}
      </div>
    </div>
  );
}
