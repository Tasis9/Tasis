'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { scoreTier, planFor, planLabel, planNote, planClass } from '../theme';
import { useLang } from '../components/LanguageProvider';

const catLabel: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  Duurzaamheid: 'bg-teal-500/10 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300',
  Wellness: 'bg-rose-500/10 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  Automatisering: 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300',
};

const trends = [
  { slug: 'ai-automatisering', name: { nl: 'AI-automatisering voor bedrijven', en: 'AI automation for businesses' }, cat: { nl: 'Automatisering', en: 'Automatisering' }, score: 93, phaseKey: 'early', growth: '+187%', hook: { nl: 'EUR 1.800 tot 4.500 per opdracht', en: 'EUR 1,800 to 4,500 per project' }, sources: 3, freshness: 'dec 2026', tag: 'fastest' },
  { slug: 'gta-6-shorts', name: { nl: 'GTA 6 Shortskanaal', en: 'GTA 6 Shorts channel' }, cat: { nl: 'Creators', en: 'Creators' }, score: 92, phaseKey: 'early', growth: '+148%', hook: { nl: 'EUR 500 tot 2.500 per maand', en: 'EUR 500 to 2,500 per month' }, sources: 3, freshness: 'dec 2026', tag: 'new' },
  { slug: 'ai-video-verkopen', name: { nl: 'AI-video als dienst', en: 'AI video as a service' }, cat: { nl: 'Technologie', en: 'Technologie' }, score: 88, phaseKey: 'growing', growth: '+121%', hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' }, sources: 5, freshness: 'dec 2026', tag: 'new' },
  { slug: 'tiktok-shop-europa', name: { nl: 'TikTok Shop verkopen', en: 'Selling on TikTok Shop' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 86, phaseKey: 'early', growth: '+76%', hook: { nl: 'Commissie van 9 tot 18 procent', en: 'Commission of 9 to 18 percent' }, sources: 2, freshness: 'nov 2026', tag: 'new' },
  { slug: 'tweedehands-mode', name: { nl: 'Tweedehands mode', en: 'Pre-owned fashion' }, cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' }, score: 84, phaseKey: 'growing', growth: '+18%', hook: { nl: 'EUR 2.380 netto per maand', en: 'EUR 2,380 net per month' }, sources: 1, freshness: 'jul 2026', tag: 'popular' },
  { slug: 'kinderspeelgoed', name: { nl: 'Educatief kinderspeelgoed', en: 'Educational kids toys' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 83, phaseKey: 'growing', growth: '+231%', hook: { nl: 'Tien tot twintig euro winst per bestelling', en: 'Ten to twenty euro profit per order' }, sources: 1, freshness: 'nov 2026', tag: 'fastest' },
  { slug: 'muziek-ai-persona', name: { nl: 'Muziek AI persona', en: 'Music AI persona' }, cat: { nl: 'Creators', en: 'Creators' }, score: 82, phaseKey: 'growing', growth: '+58%', hook: { nl: 'EUR 0,003 tot 0,005 per stream', en: 'EUR 0.003 to 0.005 per stream' }, sources: 3, freshness: 'dec 2026', tag: 'new' },
  { slug: 'hervulbare-schoonmaak', name: { nl: 'Hervulbare schoonmaak', en: 'Refillable cleaning' }, cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' }, score: 81, phaseKey: 'growing', growth: '+10,4%', hook: { nl: 'Duitsland groeit 14,5 procent per jaar', en: 'Germany grows 14.5 percent a year' }, sources: 1, freshness: 'sep 2026', tag: 'popular' },
  { slug: 'betaalde-nieuwsbrief', name: { nl: 'Betaalde nieuwsbrief', en: 'Paid newsletter' }, cat: { nl: 'Creators', en: 'Creators' }, score: 80, phaseKey: 'growing', growth: '+96%', hook: { nl: 'EUR 4.500 per maand bij 300 betalers', en: 'EUR 4,500 a month with 300 paying readers' }, sources: 3, freshness: 'jun 2026', tag: 'popular' },
  { slug: 'refurbished-inkopen', name: { nl: 'Refurbished doorverkopen', en: 'Reselling refurbished' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 79, phaseKey: 'saturated', growth: '+42%', hook: { nl: 'Brutomarge rond 38 procent', en: 'Gross margin around 38 percent' }, sources: 1, freshness: 'okt 2026', tag: 'popular' },
  { slug: 'somatische-wellness', name: { nl: 'Somatische wellness', en: 'Somatic wellness' }, cat: { nl: 'Wellness', en: 'Wellness' }, score: 76, phaseKey: 'early', growth: '+64%', hook: { nl: 'EUR 60 tot 120 per sessie', en: 'EUR 60 to 120 per session' }, sources: 1, freshness: 'dec 2026', tag: 'fastest' },
];

const ui = {
  nl: {
    title: 'Trenddashboard',
    intro: 'Zoek, filter en sorteer elke kans. De score loopt van 0 tot 100.',
    premiumLine: '5 premium kansen beschikbaar',
    premiumCta: 'Bekijk abonnementen',
    all: 'Alle',
    views: { all: 'Alles', popular: 'Populair', new: 'Nieuw', fastest: 'Snelst groeiend' },
    search: 'Zoek een kans of onderwerp',
    sort: 'Sorteren',
    sortScore: 'Hoogste score',
    minScore: 'Minimale score',
    onlyPro: 'Alleen Pro',
    none: 'Geen kansen gevonden met deze filters.',
    reset: 'Filters wissen',
    tiers: { high: 'Sterk', mid: 'Gemiddeld', low: 'Zwak' },
    sourcesWord: 'bronnen',
    updated: 'bijgewerkt',
    open: 'Bekijk kans',
  },
  en: {
    title: 'Trend dashboard',
    intro: 'Search, filter and sort every opportunity. The score runs from 0 to 100.',
    premiumLine: '5 premium opportunities available',
    premiumCta: 'View plans',
    all: 'All',
    views: { all: 'All', popular: 'Popular', new: 'New', fastest: 'Fastest growing' },
    search: 'Search an opportunity or topic',
    sort: 'Sort by',
    sortScore: 'Highest score',
    minScore: 'Minimum score',
    onlyPro: 'Pro only',
    none: 'No opportunities match these filters.',
    reset: 'Clear filters',
    tiers: { high: 'Strong', mid: 'Average', low: 'Weak' },
    sourcesWord: 'sources',
    updated: 'updated',
    open: 'View opportunity',
  },
};

export default function TrendsPage() {
  const { lang } = useLang();
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('score');
  const [minScore, setMinScore] = useState(0);
  const [onlyPro, setOnlyPro] = useState(false);

  const t = ui[lang];
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'flex h-full min-h-[340px] flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:shadow-none';
  const field =
    'rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100';
  const chipIdle =
    'rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300';
  const chipActive =
    'rounded-full border border-emerald-500 bg-emerald-500 px-3 py-1 text-xs font-semibold text-white';

  const cats = ['all', ...Array.from(new Set(trends.map((tr) => tr.cat.nl)))];

  const shown = useMemo(() => {
    let list = [...trends];
    if (view !== 'all') list = list.filter((tr) => tr.tag === view);
    if (filter !== 'all') list = list.filter((tr) => tr.cat.nl === filter);
    if (onlyPro) list = list.filter((tr) => planFor(tr.score, tr.phaseKey, tr.sources) === 'pro');
    list = list.filter((tr) => tr.score >= minScore);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (tr) =>
          tr.name.nl.toLowerCase().includes(q) ||
          tr.name.en.toLowerCase().includes(q) ||
          tr.hook.nl.toLowerCase().includes(q) ||
          tr.hook.en.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => b.score - a.score);
    return list;
  }, [filter, view, onlyPro, minScore, query, sort]);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t.title}</h1>
      <p className={`mt-3 max-w-2xl ${muted}`}>{t.intro}</p>

      <Link
        href="/pricing"
        className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-xl border border-amber-500/60 bg-amber-500/10 px-4 py-3 text-sm dark:border-amber-400/60"
      >
        <span className="text-amber-700 dark:text-amber-300">&#128274;</span>
        <span className="font-semibold">{t.premiumLine}</span>
        <span className={`${muted} underline`}>{t.premiumCta}</span>
      </Link>

      <div className="mt-8 flex flex-wrap gap-2">
        {(['all', 'popular', 'new', 'fastest'] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={
              view === v
                ? 'rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white'
                : 'rounded-full border border-slate-300 px-4 py-1.5 text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300'
            }
          >
            {t.views[v]}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={filter === c ? chipActive : chipIdle}
          >
            {c === 'all' ? t.all : c}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search}
          className={field + ' md:col-span-2'}
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={field}
          aria-label={t.sort}
        >
          <option value="score">{t.sortScore}</option>
        </select>
        <label className={`flex items-center gap-2 text-sm ${muted}`}>
          <input
            type="checkbox"
            checked={onlyPro}
            onChange={(e) => setOnlyPro(e.target.checked)}
            className="h-4 w-4 accent-emerald-500"
          />
          {t.onlyPro}
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label className={`text-sm ${muted}`}>
          {t.minScore}: <span className="font-semibold">{minScore}</span>
        </label>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={minScore}
          onChange={(e) => setMinScore(Number(e.target.value))}
          className="w-48 accent-emerald-500"
        />
        <button
          onClick={() => {
            setFilter('all');
            setView('all');
            setQuery('');
            setMinScore(0);
            setOnlyPro(false);
          }}
          className={`text-xs underline ${muted}`}
        >
          {t.reset}
        </button>
      </div>

      {shown.length === 0 ? (
        <p className={`mt-10 text-sm ${muted}`}>{t.none}</p>
      ) : (
        <div className="mt-6 grid items-stretch gap-5 md:grid-cols-3">
          {shown.map((tr) => {
            const tier = scoreTier(tr.score);
            const plan = planFor(tr.score, tr.phaseKey, tr.sources);
            const tierLabel =
              tr.score >= 75 ? t.tiers.high : tr.score >= 50 ? t.tiers.mid : t.tiers.low;
            return (
              <div key={tr.slug} className={card}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${
                        catLabel[tr.cat.nl] ||
                        'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {tr.cat[lang]}
                    </span>
                    <Link href={`/pricing?plan=${plan}`} className={planClass[plan]}>
                      {planLabel[plan][lang]}
                    </Link>
                    <span className={`w-full text-xs ${muted}`}>{planNote[plan][lang]}</span>
                  </div>

                  <div className="flex flex-none flex-col items-center">
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full border-4"
                      style={{ borderColor: tier.color, color: tier.color }}
                    >
                      <span className="text-xl font-bold">{tr.score}</span>
                    </div>
                    <span className="mt-1.5 text-xs font-semibold" style={{ color: tier.color }}>
                      {tierLabel}
                    </span>
                  </div>
                </div>

                <Link href={`/trends/${tr.slug}`} className="mt-5 block">
                  <h2 className="text-xl font-bold leading-snug tracking-tight hover:text-emerald-600 dark:hover:text-emerald-400">
                    {tr.name[lang]}
                  </h2>
                </Link>

                <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                    {lang === 'nl' ? 'Opbrengst' : 'Earnings'}
                  </p>
                  <p className="mt-1 text-base font-semibold text-emerald-700 dark:text-emerald-300">
                    {tr.hook[lang]}
                  </p>
                </div>

                <div
                  className={`mt-auto flex items-center justify-between border-t border-slate-200 pt-4 text-xs dark:border-slate-700 ${muted}`}
                >
                  <span>
                    {tr.sources} {t.sourcesWord} &middot; {t.updated} {tr.freshness}
                  </span>
                  <Link
                    href={`/trends/${tr.slug}`}
                    className="font-semibold text-emerald-600 transition hover:translate-x-0.5 dark:text-emerald-400"
                  >
                    {t.open} &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
