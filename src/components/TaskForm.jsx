import { useState } from 'react';

const initialState = {
  title: '',
  deadline: '',
};

export default function TaskForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialState);

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit(form);
    setForm(initialState);
  }

  return (
    <form className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/50 p-5 md:grid-cols-[1.2fr_1fr_auto]" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Task title"
        value={form.title}
        onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
        required
      />
      <input
        className="input"
        type="datetime-local"
        value={form.deadline}
        onChange={(event) => setForm((current) => ({ ...current, deadline: event.target.value }))}
        required
      />
      <button className="btn-primary" disabled={loading}>
        {loading ? 'Adding...' : 'Add task'}
      </button>
    </form>
  );
}
