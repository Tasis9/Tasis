'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '../supabase';

type Lang = 'nl' | 'en';

export default function LoginPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const nav = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const field =
    'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100';

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setDone('');

    if (mode === 'up') {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
        return;
      }
      setDone(
        nl
          ? 'Je account is aangemaakt. Je kunt nu inloggen.'
          : 'Your account has been created. You can sign in now.'
      );
      setMode('in');
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      return;
    }
    nav.push('/favorites');
  }

  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">
        {mode === 'in'
          ? nl
            ? 'Inloggen'
            : 'Sign in'
          : nl
          ? 'Account aanmaken'
          : 'Create account'}
      </h1>
      <p className={`mt-3 ${muted}`}>
        {nl
          ? 'Met een account bewaar je favorieten en zie je ze op elk apparaat terug.'
          : 'With an account your favourites follow you to every device.'}
      </p>

      <form onSubmit={submit} className="mt-8 space-y-4">
        <div>
          <label className={`text-xs font-semibold uppercase tracking-wide ${muted}`}>
            E-mail
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field + ' mt-1'}
          />
        </div>

        <div>
          <label className={`text-xs font-semibold uppercase tracking-wide ${muted}`}>
            {nl ? 'Wachtwoord' : 'Password'}
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={field + ' mt-1'}
          />
        </div>

        {error && (
          <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-300">
            {error}
          </p>
        )}
        {done && (
          <p className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
            {done}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
        >
          {mode === 'in'
            ? nl
              ? 'Inloggen'
              : 'Sign in'
            : nl
            ? 'Account aanmaken'
            : 'Create account'}
        </button>
      </form>

      <button
        onClick={() => {
          setMode(mode === 'in' ? 'up' : 'in');
          setError('');
          setDone('');
        }}
        className={`mt-6 text-sm underline ${muted}`}
      >
        {mode === 'in'
          ? nl
            ? 'Nog geen account? Maak er een aan.'
            : 'No account yet? Create one.'
          : nl
          ? 'Heb je al een account? Log in.'
          : 'Already have an account? Sign in.'}
      </button>

      <p className={`mt-10 text-sm ${muted}`}>
        <Link href="/" className="underline">
          {nl ? 'Terug naar home' : 'Back to home'}
        </Link>
      </p>
    </main>
  );
}
