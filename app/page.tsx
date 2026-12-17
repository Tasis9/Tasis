'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

function scoreColor(score: number) {
  if (score >= 75) return 'text-emerald-600 dark:text-emerald-400';
  if (score >= 50) return 'text-amber-600 dark:text-amber-400';
  return 'text-slate-500 dark:text-slate-400';
}

function scoreBar(score: number) {
  if (score >= 75) return 'bg-emerald-500';
  if (score >= 50) return 'bg-amber-500';
  return 'bg-slate-400';
}

const catColor: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  Technology: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:text-violet-300',
};

const trends = [
  {
    slug: 'gta-6-shorts',
    name: {
      nl: 'Geld verdienen aan de GTA 6-hype',
      en: 'Making money from the GTA 6 hype',
    },
    cat: { nl: 'Creators', en: 'Creators' },
    score: 92,
    growth: '+148%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    hook: {
      nl: 'Shortskanaal vanaf nul opbouwen',
      en: 'Building a Shorts channel from zero',
    },
    exclusive: true,
  },
  {
    slug: 'ai-video-social',
    name: {
      nl: 'AI-video als dienst aan bedrijven',
      en: 'AI video as a service for businesses',
    },
    cat: { nl: 'Technologie', en: 'Technology' },
    score: 88,
    growth: '+121%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    hook: {
      nl: 'EUR 200 tot 400 per video',
      en: 'EUR 200 to 400 per video',
    },
    exclusive: true,
  },
  {
    slug: 'refurbished',
    name: {
      nl: 'Refurbished toestellen doorverkopen',
      en: 'Reselling refurbished devices',
    },
    cat: { nl: 'E-commerce', en: 'E-commerce' },
    score: 79,
    growth: '+42%',
    phase: { nl: 'Bekend', en: 'Known' },
    hook: {
      nl: 'Brutomarge rond 38 procent',
      en: 'Gross margin around 38 percent',
    },
    exclusive: false,
  },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'group flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:hover:border-emerald-500';
  const badgeGold =
    'rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <section>
        <h1 className="text-4xl font-bold md:text-5xl">
          {nl
            ? 'Ontdek trends voordat ze mainstream worden.'
            : 'Spot trends before they go mainstream.'}
        </h1>
        <p className={`mt-6 max-w-2xl text-lg ${muted}`}>
          {nl
            ? 'Tasis brengt vroeg groeiende marktsignalen, commerciele kansen en het verdienmodel erachter samen.'
            : 'Tasis brings early market signals, commercial opportunities and the business model behind them together.'}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/trends"
            className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-white"
          >
            {nl ? 'Bekijk trends' : 'View trends'}
          </Link>
          <Link
            href="/pricing"
            className="rounded-lg border border-slate-300 px-5 py-3 font-semibold dark:border-slate-600"
          >
            {nl ? 'Bekijk prijzen' : 'View pricing'}
          </Link>
        </div>
        <p className={`mt-6 text-sm ${muted}`}>
          {nl
            ? 'Demo: alle getoonde cijfers zijn fictief en alleen ter illustratie.'
            : 'Demo: all figures shown are fictional and for illustration only.'}
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold">
          {nl ? 'Trending deze week' : 'Trending this week'}
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {trends.map((tr) => (
            <Link key={tr.slug} href={`/trends/${tr.slug}`} className={card}>
              <div className="flex items-center justify-between">
                <span
                  className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${
                    catColor[tr.cat.en] || 'bg-slate-500/10'
                  }`}
                >
                  {tr.cat[lang]}
                </span>
                {tr.exclusive ? (
                  <span className={badgeGold}>Pro</span>
                ) : (
                  <span className={badgeGreen}>Free</span>
                )}
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug">
                {tr.name[lang]}
              </h3>

              <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                {tr.hook[lang]}
              </p>

              <div className="mt-5 flex items-center justify-between text-sm">
                <span className={muted}>
                  {nl ? 'Score' : 'Score'}{' '}
                  <span className={`font-bold ${scoreColor(tr.score)}`}>
                    {tr.score}
                  </span>
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  {tr.growth}
                </span>
              </div>

              <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className={`h-1.5 rounded-full ${scoreBar(tr.score)}`}
                  style={{ width: `${tr.score}%` }}
                />
              </div>

              <div className={`mt-5 flex items-center justify-between text-xs ${muted}`}>
                <span>{tr.phase[lang]}</span>
                <span className="font-semibold text-emerald-600 opacity-0 transition group-hover:opacity-100 dark:text-emerald-400">
                  {nl ? 'Bekijk kans' : 'View opportunity'} &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold">
          {nl ? 'Zo werkt het' : 'How it works'}
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <p className="text-2xl font-bold text-emerald-500">1</p>
            <p className="mt-2 text-sm">
              {nl
                ? 'Signalen verzamelen uit Europese bronnen, marktplaatsen en communities.'
                : 'Signals collected from European sources, marketplaces and communities.'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <p className="text-2xl font-bold text-emerald-500">2</p>
            <p className="mt-2 text-sm">
              {nl
                ? 'Trends scoren op groei, versnelling, nieuwheid en betrouwbaarheid.'
                : 'Trends scored on growth, acceleration, novelty and reliability.'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <p className="text-2xl font-bold text-emerald-500">3</p>
            <p className="mt-2 text-sm">
              {nl
                ? 'Per trend zie je het verdienmodel: businessmodel, kosten en opbrengstpotentieel.'
                : 'Each trend shows the money side: business model, costs and earning potential.'}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
