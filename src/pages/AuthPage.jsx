import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const { user, login, signup, loginWithGoogle } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await signup(form.email, form.password);
      }
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleAuth() {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="grid w-full max-w-5xl gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel relative overflow-hidden rounded-[32px] p-8 md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(32,171,134,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.15),transparent_30%)]" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.35em] text-brand-300">CampusFlow</p>
            <h1 className="mt-4 max-w-xl text-5xl font-black leading-tight text-white">
              Your study life, scheduled and synced automatically.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
              Manage tasks, notes, documents, reminders, and Google Calendar events from one dashboard or directly from WhatsApp.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {['Live countdowns', 'Realtime Firebase sync', 'AI + WhatsApp workflows'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-[32px] p-8">
          <p className="text-sm text-slate-400">{mode === 'login' ? 'Welcome back' : 'Create your account'}</p>
          <h2 className="mt-2 text-3xl font-bold text-white">{mode === 'login' ? 'Login' : 'Sign up'}</h2>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <input
              className="input"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              required
            />
            <input
              className="input"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
            />
            {error ? <p className="text-sm text-rose-400">{error}</p> : null}
            <button className="btn-primary w-full" disabled={loading}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
            </button>
          </form>

          <button className="btn-secondary mt-4 w-full" onClick={handleGoogleAuth} disabled={loading}>
            Continue with Google
          </button>

          <button
            className="mt-6 text-sm text-brand-300"
            onClick={() => setMode((current) => (current === 'login' ? 'signup' : 'login'))}
          >
            {mode === 'login' ? 'Need an account? Sign up' : 'Already registered? Login'}
          </button>
        </div>
      </div>
    </div>
  );
}
