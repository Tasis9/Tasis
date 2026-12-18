'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { scoreTier, planFor, planLabel, planNote, planClass } from './theme';
import { useLang } from './components/LanguageProvider';

const catLabel: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  Duurzaamheid: 'bg-teal-500/10 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300',
  Wellness: 'bg-rose-500/10 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  Automatisering: 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300',
};

const trends = [
  { slug: 'ai-automatisering', name: { nl: 'AI-automatisering voor bedrijven', en: 'AI automation for businesses' }, cat: { nl: 'Automatisering', en: 'Automatisering' }, score: 93, phaseKey: 'early', growth: '+187%', hook: { nl: 'EUR 1.800 tot 4.500 per opdracht', en: 'EUR 1,800 to 4,500 per project' }, exclusive: true, sources: 3, freshness: 'dec 2026', tag: 'fastest' },
  { slug: 'gta-6-shorts', name: { nl: 'GTA 6 Shortskanaal', en: 'GTA 6 Shorts channel' }, cat: { nl: 'Creators', en: 'Creators' }, score: 92, phaseKey: 'early', growth: '+148%', hook: { nl: 'EUR 500 tot 2.500 per maand na zes maanden', en: 'EUR 500 to 2,500 per month after six months' }, exclusive: true, sources: 3, freshness: 'dec 2026', tag: 'new' },
  { slug: 'ai-video-verkopen', name: { nl: 'AI-video als dienst', en: 'AI video as a service' }, cat: { nl: 'Technologie', en: 'Technologie' }, score: 88, phaseKey: 'growing', growth: '+121%', hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' }, exclusive: true, sources: 5, freshness: 'dec 2026', tag: 'new' },
  { slug: 'tiktok-shop-europa', name: { nl: 'TikTok Shop verkopen', en: 'Selling on TikTok Shop' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 86, phaseKey: 'early', growth: '+76%', hook: { nl: 'Commissie van 9 tot 18 procent', en: 'Commission of 9 to 18 percent' }, exclusive: true, sources: 2, freshness: 'nov 2026', tag: 'new' },
  { slug: 'tweedehands-mode', name: { nl: 'Tweedehands mode', en: 'Pre-owned fashion' }, cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' }, score: 84, phaseKey: 'growing', growth: '+18%', hook: { nl: 'EUR 2.380 netto per maand na een jaar', en: 'EUR 2,380 net per month after a year' }, exclusive: true, sources: 1, freshness: 'jul 2026', tag: 'popular' },
  { slug: 'kinderspeelgoed', name: { nl: 'Educatief kinderspeelgoed', en: 'Educational kids toys' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 83, phaseKey: 'growing', growth: '+231%', hook: { nl: 'Tien tot twintig euro winst per bestelling', en: 'Ten to twenty euro profit per order' }, exclusive: true, sources: 1, freshness: 'nov 2026', tag: 'fastest' },
  { slug: 'muziek-ai-persona', name: { nl: 'Muziek AI persona', en: 'Music AI persona' }, cat: { nl: 'Creators', en: 'Creators' }, score: 82, phaseKey: 'growing', growth: '+58%', hook: { nl: 'EUR 0,003 tot 0,005 per stream', en: 'EUR 0.003 to 0.005 per stream' }, exclusive: true, sources: 3, freshness: 'dec 2026', tag: 'new' },
  { slug: 'hervulbare-schoonmaak', name: { nl: 'Hervulbare schoonmaak', en: 'Refillable cleaning' }, cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' }, score: 81, phaseKey: 'growing', growth: '+10,4%', hook: { nl: 'Duitsland groeit 14,5 procent per jaar', en: 'Germany grows 14.5 percent a year' }, exclusive: false, sources: 1, freshness: 'sep 2026', tag: 'popular' },
  { slug: 'betaalde-nieuwsbrief', name: { nl: 'Betaalde nieuwsbrief', en: 'Paid newsletter' }, cat: { nl: 'Creators', en: 'Creators' }, score: 80, phaseKey: 'growing', growth: '+96%', hook: { nl: 'EUR 4.500 per maand bij 300 betalers', en: 'EUR 4,500 a month with 300 paying readers' }, exclusive: false, sources: 3, freshness: 'jun 2026', tag: 'popular' },
  { slug: 'refurbished-inkopen', name: { nl: 'Refurbished doorverkopen', en: 'Reselling refurbished' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 79, phaseKey: 'saturated', growth: '+42%', hook: { nl: 'Brutomarge rond 38 procent', en: 'Gross margin around 38 percent' }, exclusive: false, sources: 1, freshness: 'okt 2026', tag: 'popular' },
  { slug: 'somatische-wellness', name: { nl: 'Somatische wellness', en: 'Somatic wellness' }, cat: { nl: 'Wellness', en: 'Wellness' }, score: 76, phaseKey: 'early', growth: '+64%', hook: { nl: 'EUR 60 tot 120 per sessie', en: 'EUR 60 to 120 per session' }, exclusive: false, sources: 1, freshness: 'dec 2026', tag: 'fastest' },
];

const ui = {
  nl: {
    badge: 'Nieuw',
    title: 'Zie wat morgen groeit.',
    intro: 'Tasis Europe volgt vroeg groeiende marktsignalen en vertaalt ze naar een concreet verdienmodel.',
    ctaPrimary: 'Bekijk alle trends',
    ctaSecondary: 'Hoe het werkt',
    topTitle: 'Sterkste kansen nu',
    topIntro: 'De trends met de hoogste Tasis Opportunity Score deze week.',
    allTitle: 'Alle trends',
    allIntro: 'Filter op categorie en zie wat er speelt.',
    score: 'Score',
    growth: 'Groei',
    open: 'Bekijk kans',
    sourcesWord: 'bronnen',
    updated: 'bijgewerkt',
    proTitle: 'Premium kansen',
    proText: 'Zes kansen zijn alleen voor Pro. Met Pro zie je alle analyses zonder limiet.',
    proCta: 'Bekijk abonnementen',
    howTitle: 'Hoe Tasis werkt',
    how: [
      { title: 'Centraal onderzoek', text: 'We volgen openbare bronnen en meten groei op meerdere plekken tegelijk.' },
      { title: 'Score en verificatie', text: 'Elke kans krijgt een score van 0 tot 100, met het bewijs eronder.' },
      { title: 'Verdienmodel erbij', text: 'Je ziet wat het kost, hoeveel tijd het vraagt en wat het kan opleveren.' },
    ],
    newsletterTitle: 'Elke week de sterkste signalen',
    newsletterText: 'Eén mail per week met de trends die het snelst groeien.',
    newsletterPlaceholder: 'Je e-mailadres',
    newsletterCta: 'Aanmelden',
    newsletterDone: 'Bedankt, je staat op de lijst.',
    tiers: { high: 'Sterk', mid: 'Gemiddeld', low: 'Zwak' },
  },
  en: {
    badge: 'New',
    title: 'See what grows tomorrow.',
    intro: 'Tasis Europe tracks early market signals and turns them into a concrete business model.',
    ctaPrimary: 'Browse all trends',
    ctaSecondary: 'How it works',
    topTitle: 'Strongest opportunities now',
    topIntro: 'The trends with the highest Tasis Opportunity Score this week.',
    allTitle: 'All trends',
    allIntro: 'Filter by category and see what is moving.',
    score: 'Score',
    growth: 'Growth',
    open: 'View opportunity',
    sourcesWord: 'sources',
    updated: 'updated',
    proTitle: 'Premium opportunities',
    proText: 'Six opportunities are Pro only. With Pro you see every analysis without a limit.',
    proCta: 'View plans',
    howTitle: 'How Tasis works',
    how: [
      { title: 'Central research', text: 'We track public sources and measure growth across several places at once.' },
      { title: 'Score and verification', text: 'Every opportunity gets a score from 0 to 100, with the evidence underneath.' },
      { title: 'The business model', text: 'You see what it costs, how much time it takes and what it can bring in.' },
    ],
    newsletterTitle: 'The strongest signals, every week',
    newsletterText: 'One email a week with the fastest growing trends.',
    newsletterPlaceholder: 'Your email address',
    newsletterCta: 'Subscribe',
    newsletterDone: 'Thank you, you are on the list.',
    tiers: { high: 'Strong', mid: 'Average', low: 'Weak' },
  },
};

export default function HomePage() {
  const { lang } = useLang();
  const [cat, setCat] = useState('all');
  const [sent, setSent] = useState(false);

  const t = ui[lang];
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:shadow-none';
  const chipIdle =
    'rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300';
  const chipActive =
    'rounded-full border border-emerald-500 bg-emerald-500 px-3 py-1 text-xs font-semibold text-white';

  const cats = ['all', ...Array.from(new Set(trends.map((tr) => tr.cat.nl)))];
  const shown = useMemo(
    () => (cat === 'all' ? trends : trends.filter((tr) => tr.cat.nl === cat)),
    [cat]
  );
  const top3 = trends.slice(0, 3);

    const cardView = (tr: (typeof trends)[number]) => {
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
          <h3 className="text-xl font-bold leading-snug tracking-tight hover:text-emerald-600 dark:hover:text-emerald-400">
            {tr.name[lang]}
          </h3>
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
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <section className="max-w-3xl">
        <span className="inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
          {t.badge}
        </span>
        <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          {t.title}
        </h1>
        <p className={`mt-5 text-lg ${muted}`}>{t.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/trends"
            className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
          >
            {t.ctaPrimary}
          </Link>
          <Link
            href="/about"
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 dark:border-slate-600 dark:text-slate-200"
          >
            {t.ctaSecondary}
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">{t.topTitle}</h2>
        <p className={`mt-2 ${muted}`}>{t.topIntro}</p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">{top3.map(cardView)}</div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">{t.allTitle}</h2>
        <p className={`mt-2 ${muted}`}>{t.allIntro}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cat === c ? chipActive : chipIdle}>
              {c === 'all' ? (lang === 'nl' ? 'Alle' : 'All') : c}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">{shown.map(cardView)}</div>
      </section>

      <section className="mt-16">
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-amber-500/50 bg-amber-500/10 p-6">
          <span className="text-amber-700 dark:text-amber-300">&#128274;</span>
          <div className="flex-1">
            <p className="font-semibold">{t.proTitle}</p>
            <p className={`mt-1 text-sm ${muted}`}>{t.proText}</p>
          </div>
          <Link
            href="/pricing"
            className="rounded-lg border border-amber-500/60 px-4 py-2 text-sm font-semibold text-amber-700 dark:border-amber-400/60 dark:text-amber-300"
          >
            {t.proCta}
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">{t.howTitle}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {t.how.map((h) => (
            <div key={h.title} className={card + ' hover:translate-y-0 hover:shadow-md'}>
              <p className="text-lg font-semibold">{h.title}</p>
              <p className={`mt-2 text-sm ${muted}`}>{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-md shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none">
          <h2 className="text-2xl font-bold tracking-tight">{t.newsletterTitle}</h2>
          <p className={`mt-2 ${muted}`}>{t.newsletterText}</p>
          {sent ? (
            <p className="mt-5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              {t.newsletterDone}
            </p>
          ) : (
            <form
              className="mt-6 flex flex-wrap justify-center gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input
                type="email"
                required
                placeholder={t.newsletterPlaceholder}
                className="w-full max-w-xs rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600"
              >
                {t.newsletterCta}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
