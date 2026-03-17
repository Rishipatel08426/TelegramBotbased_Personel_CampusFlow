import { CheckCircle2, Clock3, Trash2 } from 'lucide-react';
import CountdownBadge from './CountdownBadge';
import { formatDateTime } from '../utils/date';

export default function TaskCard({ task, onComplete, onDelete }) {
  return (
    <div className="animate-fadeIn rounded-3xl border border-white/10 bg-slate-950/50 p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">{task.title}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <Clock3 size={16} />
              {formatDateTime(task.deadline)}
            </span>
            <CountdownBadge deadline={task.deadline} />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            className="btn-secondary gap-2"
            onClick={() => onComplete(task)}
            disabled={task.status === 'completed'}
          >
            <CheckCircle2 size={16} />
            {task.status === 'completed' ? 'Completed' : 'Mark complete'}
          </button>
          <button className="btn-secondary gap-2 text-rose-200 hover:bg-rose-500/10" onClick={() => onDelete(task.id)}>
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
