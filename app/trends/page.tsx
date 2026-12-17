'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { scoreTier } from '../theme';

type Lang = 'nl' | 'en';

const catLabel: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  Duurzaamheid: 'bg-teal-500/10 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300',
  Wellness: 'bg-rose-500/10 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
};

const trends = [
  { slug: 'gta-6-shorts', name: { nl: 'Geld verdienen aan de GTA 6-hype', en: 'Making money from the GTA 6 hype' }, cat: { nl: 'Creators', en: 'Creators' }, score: 92, growth: '+148%', phase: { nl: 'Vroege groei', en: 'Early growth' }, hook: { nl: 'Shortskanaal vanaf nul opbouwen', en: 'Building a Shorts channel from zero' }, exclusive: true, freshness: '2026-12', tag: 'new' },
  { slug: 'ai-video-verkopen', name: { nl: 'AI-videos verkopen aan lokale bedrijven', en: 'Selling AI videos to local businesses' }, cat: { nl: 'Technologie', en: 'Technologie' }, score: 88, growth: '+121%', phase: { nl: 'Groeiend', en: 'Growing' }, hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' }, exclusive: true, freshness: '2026-12', tag: 'fastest' },
  { slug: 'tiktok-shop-europa', name: { nl: 'Verkopen via TikTok Shop in Europa', en: 'Selling through TikTok Shop in Europe' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 86, growth: '+76%', phase: { nl: 'Vroege groei', en: 'Early growth' }, hook: { nl: 'Commissie van 9 tot 18 procent per verkoop', en: 'Commission of 9 to 18 percent per sale' }, exclusive: true, freshness: '2026-11', tag: 'new' },
  { slug: 'tweedehands-mode', name: { nl: 'Tweedehands mode inkopen en verkopen', en: 'Buying and selling pre-owned fashion' }, cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' }, score: 84, growth: '+18%', phase: { nl: 'Groeiend', en: 'Growing' }, hook: { nl: 'Britse verkoper: EUR 2.380 netto per maand', en: 'UK reseller: EUR 2,380 net per month' }, exclusive: true, freshness: '2026-07', tag: 'popular' },
  { slug: 'hervulbare-schoonmaak', name: { nl: 'Hervulbare schoonmaakproducten verkopen', en: 'Selling refillable cleaning products' }, cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' }, score: 81, growth: '+10,4%', phase: { nl: 'Groeiend', en: 'Growing' }, hook: { nl: 'Duitsland groeit 14,5 procent per jaar', en: 'Germany growing 14.5 percent a year' }, exclusive: false, freshness: '2026-09', tag: 'popular' },
  { slug: 'refurbished-inkopen', name: { nl: 'Refurbished toestellen inkopen en doorverkopen', en: 'Buying and reselling refurbished devices' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 79, growth: '+42%', phase: { nl: 'Verzadigd', en: 'Saturated' }, hook: { nl: 'Brutomarge rond 38 procent', en: 'Gross margin around 38 percent' }, exclusive: false, freshness: '2026-10', tag: 'popular' },
  { slug: 'somatische-wellness', name: { nl: 'Somatische en traditionele wellness verkopen', en: 'Selling somatic and traditional wellness' }, cat: { nl: 'Wellness', en: 'Wellness' }, score: 76, growth: '+64%', phase: { nl: 'Vroege groei', en: 'Early growth' }, hook: { nl: 'Menselijke content verslaat AI-content', en: 'Human content beats AI content' }, exclusive: false, freshness: '2026-12', tag: 'fastest' },
];

const ui = {
  nl: {
    title: 'Trenddashboard',
    intro: 'Zoek, filter en sorteer elke kans. De score loopt van 0 tot 100.',
    premiumLine: '4 premium kansen beschikbaar',
    premiumCta: 'Bekijk abonnementen',
    all: 'Alle',
    views: { all: 'Alles', popular: 'Populair', new: 'Nieuw', fastest: 'Snelst groeiend' },
    search: 'Zoek een kans of onderwerp',
    sort: 'Sorteren',
    sortScore: 'Hoogste score',
    sortGrowth: 'Snelste groei',
    minScore: 'Minimale score',
    onlyPro: 'Alleen premium',
    none: 'Geen kansen gevonden met deze filters.',
    reset: 'Filters wissen',
    scoreLabel: 'Opportunity Score',
    tiers: { high: 'Sterk', mid: 'Gemiddeld', low: 'Zwak' },
    updated: 'Bijgewerkt',
    open: 'Bekijk kans',
  },
  en: {
    title: 'Trend dashboard',
    intro: 'Search, filter and sort every opportunity. The score runs from 0 to 100.',
    premiumLine: '4 premium opportunities available',
    premiumCta: 'View plans',
    all: 'All',
    views: { all: 'All', popular: 'Popular', new: 'New', fastest: 'Fastest growing' },
    search: 'Search an opportunity or topic',
    sort: 'Sort by',
    sortScore: 'Highest score',
    sortGrowth: 'Fastest growth',
    minScore: 'Minimum score',
    onlyPro: 'Premium only',
    none: 'No opportunities match these filters.',
    reset: 'Clear filters',
    scoreLabel: 'Opportunity Score',
    tiers: { high: 'Strong', mid: 'Average', low: 'Weak' },
    updated: 'Updated',
    open: 'View opportunity',
  },
};

export default function TrendsPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('score');
  const [minScore, setMinScore] = useState(0);
  const [onlyPro, setOnlyPro] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'group flex flex-col rounded-2xl border border-slate-300 bg-slate-100 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:bg-slate-50 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-900 dark:shadow-none';
  const field =
    'rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100';
  const chipIdle =
    'rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300';
  const chipActive =
    'rounded-full border border-emerald-500 bg-emerald-500 px-3 py-1 text-xs font-semibold text-white';
  const badgeGold =
    'rounded border border-amber-500/50 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';

  const cats = ['all', ...Array.from(new Set(trends.map((tr) => tr.cat.nl)))];

  const shown = useMemo(() => {
    let list = [...trends];
    if (view !== 'all') list = list.filter((tr) => tr.tag === view);
    if (filter !== 'all') list = list.filter((tr) => tr.cat.nl === filter);
    if (onlyPro) list = list.filter((tr) => tr.exclusive);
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
    if (sort === 'score') list.sort((a, b) => b.score - a.score);
    if (sort === 'growth')
      list.sort(
        (a, b) =>
          parseFloat(b.growth.replace(/[^0-9,.]/g, '').replace(',', '.')) -
          parseFloat(a.growth.replace(/[^0-9,.]/g, '').replace(',', '.'))
      );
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
          <option value="growth">{t.sortGrowth}</option>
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
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {shown.map((tr) => {
            const tier = scoreTier(tr.score);
            const tierLabel =
              tr.score >= 75 ? t.tiers.high : tr.score >= 50 ? t.tiers.mid : t.tiers.low;
            return (
              <Link key={tr.slug} href={`/trends/${tr.slug}`} className={card}>
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${
                      catLabel[tr.cat.nl] || 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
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

                <h2 className="mt-4 text-lg font-semibold leading-snug">
                  {tr.name[lang]}
                </h2>

                <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  {tr.hook[lang]}
                </p>

                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className={muted}>
                    {t.scoreLabel}{' '}
                    <span className="font-bold text-slate-900 dark:text-white">
                      {tr.score}
                    </span>
                  </span>
                  <span
                    className="rounded-full px-2 py-1 text-xs font-semibold"
                    style={{ backgroundColor: tier.color + '22', color: tier.color }}
                  >
                    {tierLabel}
                  </span>
                </div>

                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-300 dark:bg-slate-700">
                  <div
                    className="h-1.5 rounded-full"
                    style={{ width: `${tr.score}%`, backgroundColor: tier.color }}
                  />
                </div>

                <div className={`mt-5 flex items-center justify-between text-xs ${muted}`}>
                  <span>
                    {tr.phase[lang]}
                    <span className="ml-2 opacity-70">
                      &middot; {t.updated} {tr.freshness}
                    </span>
                  </span>
                  <span className="font-semibold text-emerald-600 opacity-0 transition group-hover:opacity-100 dark:text-emerald-400">
                    {t.open} &rarr;
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
