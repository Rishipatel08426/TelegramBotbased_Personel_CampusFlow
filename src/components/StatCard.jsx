export default function StatCard({ label, value, caption, tone = 'default' }) {
  const tones = {
    default: 'from-slate-900 to-slate-800',
    success: 'from-brand-900/80 to-brand-700/20',
    warning: 'from-amber-900/70 to-slate-900',
    info: 'from-sky-900/60 to-slate-900',
  };

  return (
    <div className={`rounded-3xl border border-white/10 bg-gradient-to-br p-5 ${tones[tone]}`}>
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-bold text-white">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{caption}</p>
    </div>
  );
}
