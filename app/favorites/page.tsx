'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../supabase';

type Lang = 'nl' | 'en';

type SavedTrend = {
  trend_slug: string;
  trend_name: string;
  trend_cat: string | null;
  trend_score: number | null;
  trend_hook: string | null;
};

function scoreBar(score: number) {
  if (score >= 75) return 'bg-emerald-500';
  if (score >= 50) return 'bg-amber-500';
  return 'bg-slate-500';
}

export default function FavoritesPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [items, setItems] = useState<SavedTrend[]>([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);

    async function load() {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        setLoggedIn(false);
        setLoading(false);
        return;
      }
      setLoggedIn(true);
      const { data: rows } = await supabase
        .from('favorites')
        .select('trend_slug, trend_name, trend_cat, trend_score, trend_hook')
        .order('created_at', { ascending: false });
      setItems(rows || []);
      setLoading(false);
    }

    load();
  }, []);

  async function remove(slug: string) {
    const { data } = await supabase.auth.getUser();
    if (!data.user) return;
    await supabase
      .from('favorites')
      .delete()
      .eq('trend_slug', slug)
      .eq('user_id', data.user.id);
    setItems(items.filter((i) => i.trend_slug !== slug));
  }

  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'group flex flex-col rounded-2xl border border-slate-700/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 transition hover:-translate-y-0.5 hover:border-emerald-500/60 dark:border-slate-700 dark:shadow-none';

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className={muted}>{nl ? 'Laden...' : 'Loading...'}</p>
      </main>
    );
  }

  if (!loggedIn) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-3xl font-bold tracking-tight">
          {nl ? 'Jouw favorieten' : 'Your favourites'}
        </h1>
        <p className={`mt-3 max-w-2xl ${muted}`}>
          {nl
            ? 'Log in om je favorieten te zien. Ze blijven dan bewaard op elk apparaat.'
            : 'Sign in to see your favourites. They are then saved on every device.'}
        </p>
        <Link
          href="/login"
          className="mt-8 inline-block rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
        >
          {nl ? 'Inloggen' : 'Sign in'}
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        {nl ? 'Jouw favorieten' : 'Your favourites'}
      </h1>
      <p className={`mt-3 max-w-2xl ${muted}`}>
        {nl
          ? 'Kansen die je hebt bewaard. Ze staan in je account en komen terug op elk apparaat.'
          : 'Opportunities you saved. They live in your account and follow you to every device.'}
      </p>

      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 p-8 dark:border-slate-700">
          <p className={muted}>
            {nl
              ? 'Je hebt nog niets bewaard. Open een kans en klik op Bewaren.'
              : 'You have not saved anything yet. Open an opportunity and click Save.'}
          </p>
          <Link
            href="/trends"
            className="mt-6 inline-block rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
          >
            {nl ? 'Bekijk trends' : 'View trends'}
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {items.map((tr) => (
            <div key={tr.trend_slug} className={card}>
              {tr.trend_cat && (
                <span className="self-start rounded bg-slate-800 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-300">
                  {tr.trend_cat}
                </span>
              )}

              <Link href={`/trends/${tr.trend_slug}`} className="mt-4 block">
                <h2 className="text-lg font-semibold leading-snug text-white">
                  {tr.trend_name}
                </h2>
              </Link>

              {tr.trend_hook && (
                <p className="mt-2 text-sm font-medium text-emerald-300">
                  {tr.trend_hook}
                </p>
              )}

              {typeof tr.trend_score === 'number' && (
                <>
                  <div className="mt-5 flex items-center justify-between text-sm">
                    <span className="text-slate-300">
                      Score{' '}
                      <span className="font-bold text-white">{tr.trend_score}</span>
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-slate-700">
                    <div
                      className={`h-1.5 rounded-full ${scoreBar(tr.trend_score)}`}
                      style={{ width: `${tr.trend_score}%` }}
                    />
                  </div>
                </>
              )}

              <button
                onClick={() => remove(tr.trend_slug)}
                className="mt-5 self-start text-xs text-slate-400 underline hover:text-amber-400"
              >
                {nl ? 'Verwijderen' : 'Remove'}
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
