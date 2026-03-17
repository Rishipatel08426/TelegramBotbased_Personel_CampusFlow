import { Sparkles } from 'lucide-react';
import { COLLECTIONS } from '../firebase/collections';
import { useAuth } from '../context/AuthContext';
import { useCollection } from '../hooks/useCollection';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import TaskCard from '../components/TaskCard';
import { updateTask, deleteTask } from '../services/firestore';

export default function DashboardPage() {
  const { user } = useAuth();
  const { items: tasks } = useCollection(COLLECTIONS.TASKS, user?.uid);
  const { items: notes } = useCollection(COLLECTIONS.NOTES, user?.uid);
  const { items: documents } = useCollection(COLLECTIONS.DOCUMENTS, user?.uid);
  const { items: events } = useCollection(COLLECTIONS.EVENTS, user?.uid);

  const upcomingTasks = tasks.filter((task) => task.status !== 'completed').slice(0, 3);
  const scheduledCount = new Set([
    ...events.map((event) => `${event.title}-${event.datetime}`),
    ...tasks.map((task) => `${task.title}-${task.deadline}`),
  ]).size;

  return (
    <div>
      <SectionHeader
        eyebrow="Overview"
        title="Keep classes, deadlines, and reminders moving"
        description="CampusFlow stays in sync across the web dashboard, WhatsApp bot, calendar events, and AI workflows."
        action={
          <div className="rounded-2xl border border-brand-400/20 bg-brand-500/10 px-4 py-3 text-sm text-brand-100">
            <span className="inline-flex items-center gap-2">
              <Sparkles size={16} />
              Realtime Firestore sync is active
            </span>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Open tasks" value={tasks.filter((task) => task.status !== 'completed').length} caption="Live countdowns update every second" tone="success" />
        <StatCard label="Saved notes" value={notes.length} caption="Quick revision and summaries" tone="info" />
        <StatCard label="Documents" value={documents.length} caption="PDFs and images in storage" tone="default" />
        <StatCard label="Calendar events" value={scheduledCount} caption="Tasks and synced events shown in calendar" tone="warning" />
      </div>

      <div className="mt-8 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
          <h3 className="section-title">Upcoming tasks</h3>
          <div className="mt-4 space-y-4">
            {upcomingTasks.length ? (
              upcomingTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onComplete={(item) => updateTask(item.id, { status: 'completed' })}
                  onDelete={deleteTask}
                />
              ))
            ) : (
              <p className="text-sm text-slate-500">No active tasks yet. Add one from the Tasks page or through WhatsApp.</p>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
          <h3 className="section-title">Latest notes</h3>
          <div className="mt-4 space-y-3">
            {notes.slice(0, 4).map((note) => (
              <div key={note.id} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                <p className="font-semibold text-white">{note.title}</p>
                <p className="mt-2 text-sm text-slate-400">
                  {note.content.length > 160 ? `${note.content.slice(0, 160)}...` : note.content}
                </p>
              </div>
            ))}
            {!notes.length ? <p className="text-sm text-slate-500">Notes from the UI and WhatsApp bot will appear here.</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
