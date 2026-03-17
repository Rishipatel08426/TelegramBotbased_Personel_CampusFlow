import { useCountdown } from '../hooks/useCountdown';

function pad(value) {
  return String(value).padStart(2, '0');
}

export default function CountdownBadge({ deadline }) {
  const { totalMs, hours, minutes, seconds, completed } = useCountdown(deadline);

  let tone = 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30';
  if (totalMs < 24 * 60 * 60 * 1000) tone = 'bg-amber-500/15 text-amber-300 ring-amber-500/30';
  if (totalMs < 60 * 60 * 1000) tone = 'bg-rose-500/15 text-rose-300 ring-rose-500/30';

  return (
    <div className={`inline-flex flex-col rounded-2xl px-3 py-2 ring-1 ${tone}`}>
      <span className="text-[10px] font-medium uppercase tracking-[0.25em] opacity-70">Remaining</span>
      <span className="font-mono text-sm font-bold">
        {completed ? '00:00:00' : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`}
      </span>
    </div>
  );
}
