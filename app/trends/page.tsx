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

const catLabel: Record<string, string> = {
  Creators: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
  Technologie: 'bg-sky-500/15 text-sky-800 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/15 text-violet-800 dark:text-violet-300',
  Duurzaamheid: 'bg-teal-500/15 text-teal-800 dark:text-teal-300',
  Wellness: 'bg-rose-500/15 text-rose-800 dark:text-rose-300',
};

const catChip: Record<string, string> = {
  Creators:
    'rounded-full border border-emerald-500/60 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300',
  Technologie:
    'rounded-full border border-sky-500/60 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-800 dark:bg-sky-500/10 dark:text-sky-300',
  'E-commerce':
    'rounded-full border border-violet-500/60 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-800 dark:bg-violet-500/10 dark:text-violet-300',
  Duurzaamheid:
    'rounded-full border border-teal-500/60 bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-500/10 dark:text-teal-300',
  Wellness:
    'rounded-full border border-rose-500/60 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-800 dark:bg-rose-500/10 dark:text-rose-300',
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
    slug: 'ai-video-verkopen',
    name: {
      nl: 'AI-videos verkopen aan lokale bedrijven',
      en: 'Selling AI videos to local businesses',
    },
    cat: { nl: 'Technologie', en: 'Technologie' },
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
    slug: 'tiktok-shop-europa',
    name: {
      nl: 'Verkopen via TikTok Shop in Europa',
      en: 'Selling through TikTok Shop in Europe',
    },
    cat: { nl: 'E-commerce', en: 'E-commerce' },
    score: 86,
    growth: '+76%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    hook: {
      nl: 'Commissie van 9 tot 18 procent per verkoop',
      en: 'Commission of 9 to 18 percent per sale',
    },
    exclusive: true,
  },
  {
    slug: 'tweedehands-mode',
    name: {
      nl: 'Tweedehands mode inkopen en verkopen',
      en: 'Buying and selling pre-owned fashion',
    },
    cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' },
    score: 84,
    growth: '+18%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    hook: {
      nl: 'Britse verkoper: EUR 2.380 netto per maand',
      en: 'UK reseller: EUR 2,380 net per month',
    },
    exclusive: true,
  },
  {
    slug: 'hervulbare-schoonmaak',
    name: {
      nl: 'Hervulbare schoonmaakproducten verkopen',
      en: 'Selling refillable cleaning products',
    },
    cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' },
    score: 81,
    growth: '+10,4%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    hook: {
      nl: 'Duitsland groeit 14,5 procent per jaar',
      en: 'Germany growing 14.5 percent a year',
    },
    exclusive: false,
  },
  {
    slug: 'refurbished-inkopen',
    name: {
      nl: 'Refurbished toestellen inkopen en doorverkopen',
      en: 'Buying and reselling refurbished devices',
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
  {
    slug: 'somatische-wellness',
    name: {
      nl: 'Somatische en traditionele wellness verkopen',
      en: 'Selling somatic and traditional wellness',
    },
    cat: { nl: 'Wellness', en: 'Wellness' },
    score: 76,
    growth: '+64%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    hook: {
      nl: 'Menselijke content verslaat AI-content',
      en: 'Human content beats AI content',
    },
    exclusive: false,
  },
];

const ui = {
  nl: {
    title: 'Trenddashboard',
    intro: 'Elke kans op een rij, met de score en waar je geld verdient.',
    premiumLine: '4 premium kansen beschikbaar',
    premiumCta: 'Bekijk abonnementen',
    all: 'Alle',
  },
  en: {
    title: 'Trend dashboard',
    intro: 'Every opportunity in one place, with its score and how you earn from it.',
    premiumLine: '4 premium opportunities available',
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
    'group flex flex-col rounded-xl border border-slate-800 bg-slate-900 p-6 text-slate-100 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900';
  const chipIdle =
    'rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300';
  const chipActive =
    'rounded-full border border-emerald-500 bg-emerald-500 px-3 py-1 text-xs font-semibold text-white';
  const badgeGold =
    'rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';

  const cats = ['all', ...Array.from(new Set(trends.map((tr) => tr.cat.nl)))];
  const shown =
    filter === 'all' ? trends : trends.filter((tr) => tr.cat.nl === filter);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold">{t.title}</h1>
      <p className={`mt-3 max-w-2xl ${muted}`}>{t.intro}</p>

      <Link
        href="/pricing"
        className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-lg border border-amber-500/60 bg-amber-500/10 px-4 py-3 text-sm dark:border-amber-400/60"
      >
        <span className="text-amber-700 dark:text-amber-300">&#128274;</span>
        <span className="font-semibold">{t.premiumLine}</span>
        <span className={`${muted} underline`}>{t.premiumCta}</span>
      </Link>

      <div className="mt-8 flex flex-wrap gap-2">
        {cats.map((c) => {
          const active = filter === c;
          const colored = catChip[c];
          const className = active
            ? c === 'all'
              ? chipActive
              : `${colored} ring-2 ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-950`
            : colored || chipIdle;
          return (
            <button key={c} onClick={() => setFilter(c)} className={className}>
              {c === 'all' ? t.all : c}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {shown.map((tr) => (
          <Link key={tr.slug} href={`/trends/${tr.slug}`} className={card}>
            <div className="flex items-center justify-between">
              <span
                className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${
                  catLabel[tr.cat.nl] || 'bg-slate-500/15 text-slate-800'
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

            <h2 className="mt-4 text-lg font-semibold leading-snug text-white">
              {tr.name[lang]}
            </h2>

            <p className="mt-2 text-sm font-medium text-emerald-400">
              {tr.hook[lang]}
            </p>

            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="text-slate-300">
                Score{' '}
                <span className={`font-bold ${scoreColor(tr.score)}`}>
                  {tr.score}
                </span>
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-1 text-xs font-semibold text-emerald-300">
                {tr.growth}
              </span>
            </div>

            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-700">
              <div
                className={`h-1.5 rounded-full ${scoreBar(tr.score)}`}
                style={{ width: `${tr.score}%` }}
              />
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
              <span>{tr.phase[lang]}</span>
              <span className="font-semibold text-emerald-400 opacity-0 transition group-hover:opacity-100">
                {nl ? 'Bekijk kans' : 'View opportunity'} &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
