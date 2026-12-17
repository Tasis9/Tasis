'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { scoreTier } from './theme';
import Logo from './components/Logo';

type Lang = 'nl' | 'en';

const catLabel: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  Duurzaamheid: 'bg-teal-500/10 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300',
  Wellness: 'bg-rose-500/10 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  Automatisering: 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300',
};

const trends = [
  { slug: 'ai-automatisering', name: { nl: 'AI-automatisering voor bedrijven', en: 'AI automation for businesses' }, cat: { nl: 'Automatisering', en: 'Automatisering' }, score: 93, hook: { nl: 'EUR 1.800 tot 4.500 per opdracht', en: 'EUR 1,800 to 4,500 per project' }, exclusive: true, sources: 3, freshness: 'dec 2026' },
  { slug: 'gta-6-shorts', name: { nl: 'GTA 6 Shortskanaal', en: 'GTA 6 Shorts channel' }, cat: { nl: 'Creators', en: 'Creators' }, score: 92, hook: { nl: 'EUR 500 tot 2.500 per maand na zes maanden', en: 'EUR 500 to 2,500 per month after six months' }, exclusive: true, sources: 3, freshness: 'dec 2026' },
  { slug: 'ai-video-verkopen', name: { nl: 'AI-video als dienst', en: 'AI video as a service' }, cat: { nl: 'Technologie', en: 'Technologie' }, score: 88, hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' }, exclusive: true, sources: 2, freshness: 'dec 2026' },
  { slug: 'tiktok-shop-europa', name: { nl: 'TikTok Shop verkopen', en: 'Selling on TikTok Shop' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 86, hook: { nl: 'Commissie van 9 tot 18 procent', en: 'Commission of 9 to 18 percent' }, exclusive: true, sources: 2, freshness: 'nov 2026' },
  { slug: 'tweedehands-mode', name: { nl: 'Tweedehands mode', en: 'Pre-owned fashion' }, cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' }, score: 84, hook: { nl: 'EUR 2.380 netto per maand na een jaar', en: 'EUR 2,380 net per month after a year' }, exclusive: true, sources: 2, freshness: 'jul 2026' },
  { slug: 'kinderspeelgoed', name: { nl: 'Educatief kinderspeelgoed', en: 'Educational kids toys' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 83, hook: { nl: 'Tien tot twintig euro winst per bestelling', en: 'Ten to twenty euro profit per order' }, exclusive: true, sources: 2, freshness: 'nov 2026' },
  { slug: 'hervulbare-schoonmaak', name: { nl: 'Hervulbare schoonmaak', en: 'Refillable cleaning' }, cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' }, score: 81, hook: { nl: 'Duitsland groeit 14,5 procent per jaar', en: 'Germany grows 14.5 percent a year' }, exclusive: false, sources: 2, freshness: 'sep 2026' },
  { slug: 'betaalde-nieuwsbrief', name: { nl: 'Betaalde nieuwsbrief', en: 'Paid newsletter' }, cat: { nl: 'Creators', en: 'Creators' }, score: 80, hook: { nl: 'EUR 4.500 per maand bij 300 betalers', en: 'EUR 4,500 a month with 300 paying readers' }, exclusive: false, sources: 3, freshness: 'jun 2026' },
  { slug: 'refurbished-inkopen', name: { nl: 'Refurbished doorverkopen', en: 'Reselling refurbished' }, cat: { nl: 'E-commerce', en: 'E-commerce' }, score: 79, hook: { nl: 'Brutomarge rond 38 procent', en: 'Gross margin around 38 percent' }, exclusive: false, sources: 2, freshness: 'okt 2026' },
  { slug: 'somatische-wellness', name: { nl: 'Somatische wellness', en: 'Somatic wellness' }, cat: { nl: 'Wellness', en: 'Wellness' }, score: 76, hook: { nl: 'EUR 60 tot 120 per sessie', en: 'EUR 60 to 120 per session' }, exclusive: false, sources: 2, freshness: 'dec 2026' },
];

const ui = {
  nl: {
    badge: 'Vroeg signaleren, Europees',
    title: 'Zie welke kansen geld opleveren voordat de markt het doorheeft.',
    sub: 'Tasis volgt vroeg groeiende signalen uit Europa en laat per kans zien hoe je eraan verdient: businessmodel, startkosten en een stappenplan.',
    ctaStart: 'Start gratis',
    ctaPricing: 'Bekijk abonnementen',
    stat1: 'kansen in de radar',
    stat2: 'bronnen per kans',
    stat3: 'nieuwe kansen deze week',
    trendsTitle: 'Trending deze week',
    trendsSub: 'De sterkste kansen van dit moment, gesorteerd op Tasis Opportunity Score.',
    tiers: { high: 'Sterk', mid: 'Gemiddeld', low: 'Zwak' },
    open: 'Bekijk kans',
    sourcesWord: 'bronnen',
    updated: 'bijgewerkt',
    howTitle: 'Zo werkt het',
    step1h: 'Signalen verzamelen',
    step1p: 'Europese bronnen, marktplaatsen en communities, elke dag opnieuw.',
    step2h: 'Scoren',
    step2p: 'Elke kans krijgt de Tasis Opportunity Score van 0 tot 100.',
    step3h: 'Verdienen',
    step3p: 'Per kans een businessmodel, startkosten en een concreet stappenplan.',
    newsTitle: 'Blijf op de hoogte',
    newsSub: 'Elke week de sterkste nieuwe kansen in je inbox. Gratis, uitschrijven met één klik.',
    newsPlaceholder: 'jouw@email.nl',
    newsButton: 'Aanmelden',
    newsDone: 'Bedankt. Je staat op de lijst.',
    demo: 'Demo: alle getoonde cijfers zijn fictief en alleen ter illustratie.',
  },
  en: {
    badge: 'Early signals, European',
    title: 'See which opportunities pay off before the market catches on.',
    sub: 'Tasis tracks early-growing signals from Europe and shows you how to earn from each one: business model, startup cost and a playbook.',
    ctaStart: 'Start free',
    ctaPricing: 'View plans',
    stat1: 'opportunities tracked',
    stat2: 'sources per opportunity',
    stat3: 'new opportunities this week',
    trendsTitle: 'Trending this week',
    trendsSub: 'The strongest opportunities right now, sorted by the Tasis Opportunity Score.',
    tiers: { high: 'Strong', mid: 'Average', low: 'Weak' },
    open: 'View opportunity',
    sourcesWord: 'sources',
    updated: 'updated',
    howTitle: 'How it works',
    step1h: 'Collect signals',
    step1p: 'European sources, marketplaces and communities, every day.',
    step2h: 'Score',
    step2p: 'Each opportunity gets the Tasis Opportunity Score from 0 to 100.',
    step3h: 'Earn',
    step3p: 'A business model, startup cost and a concrete playbook per opportunity.',
    newsTitle: 'Stay ahead',
    newsSub: 'The strongest new opportunities in your inbox every week. Free, one-click unsubscribe.',
    newsPlaceholder: 'you@email.com',
    newsButton: 'Subscribe',
    newsDone: 'Thanks. You are on the list.',
    demo: 'Demo: all figures shown are fictional and for illustration only.',
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const nl = lang === 'nl';
  const muted = 'text-slate-600 dark:text-slate-400';
  const card =
    'group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:shadow-none';
  const badgeGold =
    'rounded border border-amber-500/50 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <section className="flex flex-col items-start">
        <div className="flex items-center gap-3">
          <Logo size={36} className="dark:hidden" />
          <Logo size={36} className="hidden dark:block" gold />
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
            {t.badge}
          </span>
        </div>

        <h1 className="mt-8 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          {t.title}
        </h1>

        <p className={`mt-6 max-w-2xl text-lg ${muted}`}>{t.sub}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/trends"
            className="rounded-xl bg-emerald-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
          >
            {t.ctaStart}
          </Link>
          <Link
            href="/pricing"
            className="rounded-xl border border-slate-300 px-6 py-3.5 font-semibold transition hover:border-emerald-500 dark:border-slate-600"
          >
            {t.ctaPricing}
          </Link>
        </div>

        <div className="mt-12 grid w-full gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3 dark:border-slate-800">
          <div>
            <p className="text-2xl font-bold">10</p>
            <p className={`text-sm ${muted}`}>{t.stat1}</p>
          </div>
          <div>
            <p className="text-2xl font-bold">24</p>
            <p className={`text-sm ${muted}`}>{t.stat2}</p>
          </div>
          <div>
            <p className="text-2xl font-bold">4</p>
            <p className={`text-sm ${muted}`}>{t.stat3}</p>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-bold tracking-tight">{t.trendsTitle}</h2>
        <p className={`mt-2 text-sm ${muted}`}>{t.trendsSub}</p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {trends.map((tr) => {
            const tier = scoreTier(tr.score);
            const tierLabel =
              tr.score >= 75 ? t.tiers.high : tr.score >= 50 ? t.tiers.mid : t.tiers.low;
            return (
              <Link key={tr.slug} href={`/trends/${tr.slug}`} className={card}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span
                      className={`self-start rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${
                        catLabel[tr.cat.nl] || 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {tr.cat[lang]}
                    </span>
                    {tr.exclusive ? (
                      <span className={`self-start ${badgeGold}`}>Pro</span>
                    ) : (
                      <span className={`self-start ${badgeGreen}`}>Free</span>
                    )}
                  </div>

                  <div className="flex flex-col items-center">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-full border-4"
                      style={{ borderColor: tier.color, color: tier.color }}
                    >
                      <span className="text-lg font-bold">{tr.score}</span>
                    </div>
                    <span className="mt-1 text-xs font-semibold" style={{ color: tier.color }}>
                      {tierLabel}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug tracking-tight">
                  {tr.name[lang]}
                </h3>

                <p className="mt-2 text-base font-medium text-emerald-700 dark:text-emerald-400">
                  {tr.hook[lang]}
                </p>

                <div className={`mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs dark:border-slate-700 ${muted}`}>
                  <span>{tr.sources} {t.sourcesWord} &middot; {t.updated} {tr.freshness}</span>
                  <span className="font-semibold text-emerald-600 opacity-0 transition group-hover:opacity-100 dark:text-emerald-400">
                    {t.open} &rarr;
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-bold tracking-tight">{t.howTitle}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none"
            >
              <p className="text-2xl font-bold text-emerald-500">{n}</p>
              <h3 className="mt-2 font-semibold">
                {n === 1 ? t.step1h : n === 2 ? t.step2h : t.step3h}
              </h3>
              <p className={`mt-2 text-sm ${muted}`}>
                {n === 1 ? t.step1p : n === 2 ? t.step2p : t.step3p}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-8">
          <h2 className="text-xl font-bold">{t.newsTitle}</h2>
          <p className={`mt-2 max-w-xl text-sm ${muted}`}>{t.newsSub}</p>

          {sent ? (
            <p className="mt-6 font-semibold text-emerald-700 dark:text-emerald-300">
              {t.newsDone}
            </p>
          ) : (
            <form
              className="mt-6 flex flex-wrap gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSent(true);
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.newsPlaceholder}
                className="w-72 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
              >
                {t.newsButton}
              </button>
            </form>
          )}
        </div>
      </section>

      <p className={`mt-12 text-sm ${muted}`}>{t.demo}</p>
    </main>
  );
}
