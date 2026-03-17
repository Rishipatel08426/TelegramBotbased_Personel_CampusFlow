import { useState } from 'react';

export default function NoteComposer({ onSave, loading }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    await onSave({ title, content });
    setTitle('');
    setContent('');
  }

  return (
    <form className="rounded-3xl border border-white/10 bg-slate-950/50 p-5" onSubmit={handleSubmit}>
      <div className="grid gap-4">
        <input className="input" placeholder="Note title" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <textarea
          className="input min-h-40 resize-none"
          placeholder="Write your note, class summary, or quick idea..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          required
        />
        <button className="btn-primary w-full sm:w-fit" disabled={loading}>
          {loading ? 'Saving...' : 'Save note'}
        </button>
      </div>
    </form>
  );
}
