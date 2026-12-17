'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

const trends = [
  {
    slug: 'gta-6-shorts',
    name: { nl: 'GTA 6 Shorts-content', en: 'GTA 6 Shorts content' },
    cat: { nl: 'Creators', en: 'Creators' },
    score: 92,
    growth: '+148%',
    exclusive: true,
  },
  {
    slug: 'ai-video-social',
    name: { nl: 'AI-video voor social media', en: 'AI video for social media' },
    cat: { nl: 'Technologie', en: 'Technology' },
    score: 88,
    growth: '+121%',
    exclusive: true,
  },
  {
    slug: 'refurbished',
    name: { nl: 'Refurbished elektronica', en: 'Refurbished electronics' },
    cat: { nl: 'E-commerce', en: 'E-commerce' },
    score: 79,
    growth: '+42%',
    exclusive: false,
  },
];

const ui = {
  nl: {
    title: 'Trenddashboard',
    intro: 'Alle gesignaleerde trends op een rij, gesorteerd op score.',
    premiumLine: '2 premium kansen beschikbaar',
    premiumCta: 'Bekijk abonnementen',
    all: 'Alle',
  },
  en: {
    title: 'Trend dashboard',
    intro: 'Every tracked trend in one place, sorted by score.',
    premiumLine: '2 premium opportunities available',
    premiumCta: 'View plans',
    all: 'All',
  },
};

export default function TrendsPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'block rounded-xl border border-slate-200 bg-white p-6 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900';
  const chip =
    'rounded-full border border-slate-300 px-3 py-1 text-xs dark:border-slate-600';
  const chipActive =
    'rounded-full border border-emerald-500 bg-emerald-500 px-3 py-1 text-xs font-semibold text-white';
  const badgeGold =
    'rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';

  const cats = ['all', ...Array.from(new Set(trends.map((tr) => tr.cat.en)))];
  const shown =
    filter === 'all'
      ? trends
      : trends.filter((tr) => tr.cat.en === filter);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold">{t.title}</h1>
      <p className={`mt-3 ${muted}`}>{t.intro}</p>

      <Link
        href="/pricing"
        className="mt-6 inline-flex items-center gap-2 rounded-lg border border-amber-500/60 bg-amber-500/10 px-4 py-3 text-sm dark:border-amber-400/60"
      >
        <span className="text-amber-700 dark:text-amber-300">&#128274;</span>
        <span className="font-semibold">{t.premiumLine}</span>
        <span className={`${muted} underline`}>{t.premiumCta}</span>
      </Link>

      <div className="mt-8 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={filter === c ? chipActive : chip}
          >
            {c === 'all' ? t.all : c}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {shown.map((tr) => (
          <Link key={tr.slug} href={`/trends/${tr.slug}`} className={card}>
            <div className="flex items-center justify-between">
              <span className={`text-xs uppercase tracking-wide ${muted}`}>
                {tr.cat[lang]}
              </span>
              {tr.exclusive ? (
                <span className={badgeGold}>Pro</span>
              ) : (
                <span className={badgeGreen}>Free</span>
              )}
            </div>
            <h2 className="mt-3 text-lg font-semibold">{tr.name[lang]}</h2>
            <p className="mt-2 text-3xl font-bold">{tr.score}</p>
            <p className={`text-sm ${muted}`}>{tr.growth}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
