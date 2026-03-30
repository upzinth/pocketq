'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    const supabase = createClient();

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName
          }
        }
      });

      if (error) {
        setMessage(error.message);
        setLoading(false);
        return;
      }

      setMessage('Account created. If email confirmation is enabled, please verify your inbox before logging in.');
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    router.refresh();
    router.push('/app/queue');
  };

  return (
    <div className="panel rounded-[2rem] p-8">
      <div className="mb-6 flex gap-3">
        <button
          type="button"
          onClick={() => setMode('login')}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            mode === 'login' ? 'bg-brand text-slate-950' : 'border border-white/10 text-slate-300'
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => setMode('signup')}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            mode === 'signup' ? 'bg-brand text-slate-950' : 'border border-white/10 text-slate-300'
          }`}
        >
          Create account
        </button>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-4">
        {mode === 'signup' ? (
          <label className="text-sm text-slate-300">
            Full name
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white"
              required
            />
          </label>
        ) : null}
        <label className="text-sm text-slate-300">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white"
            required
          />
        </label>
        <label className="text-sm text-slate-300">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white"
            required
            minLength={6}
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-brand px-5 py-3 font-semibold text-slate-950 transition hover:bg-white disabled:opacity-60"
        >
          {loading ? 'Processing...' : mode === 'login' ? 'Login' : 'Create account'}
        </button>
      </form>
      {message ? <p className="mt-4 text-sm text-slate-300">{message}</p> : null}
    </div>
  );
}
