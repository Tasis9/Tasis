'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

type SavedTrend = {
  slug: string;
  name: { nl: string; en: string };
  hook: { nl: string; en: string };
  cat: string;
  score: number;
  growth: string;
  exclusive: boolean;
};

export default function FavoritesPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [items, setItems] = useState<SavedTrend[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
    const fav = JSON.parse(localStorage.getItem('tasis-favorites') || '[]');
    setItems(fav);
  }, []);

  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'group flex flex-col rounded-2xl border border-slate-700/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 transition hover:-translate-y-0.5 hover:border-emerald-500/60 dark:border-slate-700 dark:shadow-none';

  function remove(slug: string) {
    const next = items.filter((i) => i.slug !== slug);
    setItems(next);
    localStorage.setItem('tasis-favorites', JSON.stringify(next));
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        {nl ? 'Jouw favorieten' : 'Your favourites'}
      </h1>
      <p className={`mt-3 max-w-2xl ${muted}`}>
        {nl
          ? 'Kansen die je hebt bewaard. Ze blijven staan in deze browser tot je ze verwijdert.'
          : 'Opportunities you saved. They stay in this browser until you remove them.'}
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
            <div key={tr.slug} className={card}>
              <div className="flex items-center justify-between">
                <span className="rounded bg-slate-800 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-300">
                  {tr.cat}
                </span>
                {tr.exclusive && (
                  <span className="rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold text-amber-300">
                    Pro
                  </span>
                )}
              </div>

              <Link href={`/trends/${tr.slug}`} className="mt-4 block">
                <h2 className="text-lg font-semibold leading-snug text-white">
                  {tr.name[lang]}
                </h2>
                <p className="mt-2 text-sm font-medium text-emerald-300">
                  {tr.hook[lang]}
                </p>
              </Link>

              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="text-slate-300">
                  Score <span className="font-bold text-white">{tr.score}</span>
                </span>
                <span className="rounded-full bg-slate-800 px-2 py-1 text-xs font-semibold text-emerald-300">
                  {tr.growth}
                </span>
              </div>

              <button
                onClick={() => remove(tr.slug)}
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
