import { useMemo } from 'react';
import SectionHeader from '../components/SectionHeader';
import CalendarGrid from '../components/CalendarGrid';
import { COLLECTIONS } from '../firebase/collections';
import { useAuth } from '../context/AuthContext';
import { useCollection } from '../hooks/useCollection';
import { formatDateTime } from '../utils/date';

export default function EventsPage() {
  const { user } = useAuth();
  const { items: events } = useCollection(COLLECTIONS.EVENTS, user?.uid);
  const { items: tasks } = useCollection(COLLECTIONS.TASKS, user?.uid);

  const calendarItems = useMemo(() => {
    const mappedEvents = events.map((event) => ({
      ...event,
      id: `event-${event.id}`,
      kind: 'event',
      datetime: event.datetime,
    }));

    const mappedTasks = tasks.map((task) => ({
      id: `task-${task.id}`,
      title: task.title,
      datetime: task.deadline,
      kind: 'task',
      status: task.status,
    }));

    const combined = [...mappedEvents, ...mappedTasks];
    const seen = new Set();

    return combined
      .filter((item) => {
        const key = `${item.title}-${item.datetime}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((left, right) => new Date(left.datetime).getTime() - new Date(right.datetime).getTime());
  }, [events, tasks]);

  return (
    <div>
      <SectionHeader
        eyebrow="Events"
        title="View your synced class and deadline calendar"
        description="Tasks and calendar events are both shown here, so anything you schedule from the app appears on the matching date."
      />

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <CalendarGrid events={calendarItems} />

        <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
          <h3 className="section-title">Upcoming schedule</h3>
          <div className="mt-4 space-y-3">
            {calendarItems.map((item) => (
              <div key={item.id} className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{item.title}</p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.kind === 'task' ? 'bg-sky-500/15 text-sky-200' : 'bg-brand-500/15 text-brand-200'
                    }`}
                  >
                    {item.kind}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{formatDateTime(item.datetime)}</p>
              </div>
            ))}
            {!calendarItems.length ? (
              <p className="text-sm text-slate-500">No scheduled items found yet. New tasks will appear here on their deadline date.</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
