import { CalendarDays, FileText, LayoutDashboard, LogOut, NotebookPen, SquareCheckBig } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navigation = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'Tasks', icon: SquareCheckBig },
  { to: '/notes', label: 'Notes', icon: NotebookPen },
  { to: '/documents', label: 'Documents', icon: FileText },
  { to: '/events', label: 'Events', icon: CalendarDays },
];

export default function AppShell() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl grid-cols-1 gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="glass-panel rounded-[28px] p-5">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.35em] text-brand-300">CampusFlow</p>
            <h1 className="mt-2 text-3xl font-bold text-white">Student command center</h1>
            <p className="mt-3 text-sm text-slate-400">
              Tasks, notes, reminders, files, calendar sync, and WhatsApp automation in one place.
            </p>
          </div>

          <nav className="space-y-2">
            {navigation.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                    isActive
                      ? 'bg-brand-500 text-slate-950'
                      : 'bg-white/0 text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Signed in</p>
            <p className="mt-2 text-sm font-semibold text-white">{user?.displayName || user?.email}</p>
            <p className="text-sm text-slate-400">{user?.email}</p>
            <button className="btn-secondary mt-4 w-full gap-2" onClick={logout}>
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </aside>

        <main className="glass-panel rounded-[28px] p-5 md:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
