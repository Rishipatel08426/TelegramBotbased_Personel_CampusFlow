import { ChevronLeft, ChevronRight } from 'lucide-react';
import { addMonths, format, isSameDay, startOfMonth } from 'date-fns';
import { useEffect, useMemo, useState } from 'react';
import { getMonthMatrix } from '../utils/date';

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarGrid({ events }) {
  const firstRelevantDate = useMemo(() => {
    if (!events.length) return new Date();
    return events
      .map((event) => new Date(event.datetime))
      .sort((left, right) => left.getTime() - right.getTime())[0];
  }, [events]);

  const [currentMonth, setCurrentMonth] = useState(startOfMonth(firstRelevantDate));

  useEffect(() => {
    setCurrentMonth(startOfMonth(firstRelevantDate));
  }, [firstRelevantDate]);

  const matrix = getMonthMatrix(currentMonth);

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="btn-secondary !rounded-xl px-3 py-2" onClick={() => setCurrentMonth((value) => addMonths(value, -1))}>
            <ChevronLeft size={16} />
          </button>
          <h3 className="text-xl font-semibold text-white">{format(currentMonth, 'MMMM yyyy')}</h3>
          <button className="btn-secondary !rounded-xl px-3 py-2" onClick={() => setCurrentMonth((value) => addMonths(value, 1))}>
            <ChevronRight size={16} />
          </button>
        </div>
        <p className="text-sm text-slate-400">{events.length} scheduled items</p>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center text-xs uppercase tracking-[0.2em] text-slate-500">
        {weekDays.map((day) => (
          <div key={day} className="py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {matrix.flat().map(({ date, currentMonth }) => {
          const dayEvents = events.filter((event) => isSameDay(new Date(event.datetime), date));

          return (
            <div
              key={date.toISOString()}
              className={`min-h-28 rounded-2xl border p-3 ${
                currentMonth ? 'border-white/10 bg-slate-900/80' : 'border-white/5 bg-slate-950/40 text-slate-600'
              }`}
            >
              <div className="mb-2 text-sm font-semibold">{format(date, 'd')}</div>
              <div className="space-y-2">
                {dayEvents.slice(0, 2).map((event) => (
                  <div
                    key={event.id}
                    className={`rounded-xl px-2 py-1 text-xs ${
                      event.kind === 'task' ? 'bg-sky-500/15 text-sky-200' : 'bg-brand-500/15 text-brand-200'
                    }`}
                  >
                    {event.title}
                  </div>
                ))}
                {dayEvents.length > 2 ? <div className="text-xs text-slate-500">+{dayEvents.length - 2} more</div> : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
