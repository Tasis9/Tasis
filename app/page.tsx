'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

function scoreBar(score: number) {
  if (score >= 75) return 'bg-emerald-500';
  if (score >= 50) return 'bg-amber-500';
  return 'bg-slate-500';
}

const catLabel: Record<string, string> = {
  Creators: 'bg-slate-800 text-emerald-300',
  Technologie: 'bg-slate-800 text-sky-300',
  'E-commerce': 'bg-slate-800 text-violet-300',
  Duurzaamheid: 'bg-slate-800 text-teal-300',
  Wellness: 'bg-slate-800 text-rose-300',
};

const trends = [
  {
    slug: 'gta-6-shorts',
    name: { nl: 'Geld verdienen aan de GTA 6-hype', en: 'Making money from the GTA 6 hype' },
    cat: { nl: 'Creators', en: 'Creators' },
    score: 92,
    growth: '+148%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    hook: { nl: 'Shortskanaal vanaf nul opbouwen', en: 'Building a Shorts channel from zero' },
    exclusive: true,
  },
  {
    slug: 'ai-video-verkopen',
    name: { nl: 'AI-videos verkopen aan lokale bedrijven', en: 'Selling AI videos to local businesses' },
    cat: { nl: 'Technologie', en: 'Technologie' },
    score: 88,
    growth: '+121%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' },
    exclusive: true,
  },
  {
    slug: 'tiktok-shop-europa',
    name: { nl: 'Verkopen via TikTok Shop in Europa', en: 'Selling through TikTok Shop in Europe' },
    cat: { nl: 'E-commerce', en: 'E-commerce' },
    score: 86,
    growth: '+76%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    hook: { nl: 'Commissie van 9 tot 18 procent per verkoop', en: 'Commission of 9 to 18 percent per sale' },
    exclusive: true,
  },
  {
    slug: 'tweedehands-mode',
    name: { nl: 'Tweedehands mode inkopen en verkopen', en: 'Buying and selling pre-owned fashion' },
    cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' },
    score: 84,
    growth: '+18%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    hook: { nl: 'Britse verkoper: EUR 2.380 netto per maand', en: 'UK reseller: EUR 2,380 net per month' },
    exclusive: true,
  },
  {
    slug: 'hervulbare-schoonmaak',
    name: { nl: 'Hervulbare schoonmaakproducten verkopen', en: 'Selling refillable cleaning products' },
    cat: { nl: 'Duurzaamheid', en: 'Duurzaamheid' },
    score: 81,
    growth: '+10,4%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    hook: { nl: 'Duitsland groeit 14,5 procent per jaar', en: 'Germany growing 14.5 percent a year' },
    exclusive: false,
  },
  {
    slug: 'refurbished-inkopen',
    name: { nl: 'Refurbished toestellen inkopen en doorverkopen', en: 'Buying and reselling refurbished devices' },
    cat: { nl: 'E-commerce', en: 'E-commerce' },
    score: 79,
    growth: '+42%',
    phase: { nl: 'Bekend', en: 'Known' },
    hook: { nl: 'Brutomarge rond 38 procent', en: 'Gross margin around 38 percent' },
    exclusive: false,
  },
  {
    slug: 'somatische-wellness',
    name: { nl: 'Somatische en traditionele wellness verkopen', en: 'Selling somatic and traditional wellness' },
    cat: { nl: 'Wellness', en: 'Wellness' },
    score: 76,
    growth: '+64%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    hook: { nl: 'Menselijke content verslaat AI-content', en: 'Human content beats AI content' },
    exclusive: false,
  },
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
    stat3: 'trends deze week',
    trendsTitle: 'Trending deze week',
    trendsSub: 'De sterkste kansen van dit moment, gesorteerd op Tasis Opportunity Score.',
    howTitle: 'Zo werkt het',
    step1h: 'Signalen verzamelen',
    step1p: 'Europese bronnen, marktplaatsen en communities, elke dag opnieuw.',
    step2h: 'Scoren',
    step2p: 'Elke kans krijgt de Tasis Opportunity Score van 0 tot 100.',
    step3h: 'Verdienen',
    step3p: 'Per kans een businessmodel, startkosten en een concreet stappenplan.',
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
    stat3: 'trends this week',
    trendsTitle: 'Trending this week',
    trendsSub: 'The strongest opportunities right now, sorted by the Tasis Opportunity Score.',
    howTitle: 'How it works',
    step1h: 'Collect signals',
    step1p: 'European sources, marketplaces and communities, every day.',
    step2h: 'Score',
    step2p: 'Each opportunity gets the Tasis Opportunity Score from 0 to 100.',
    step3h: 'Earn',
    step3p: 'A business model, startup cost and a concrete playbook per opportunity.',
    demo: 'Demo: all figures shown are fictional and for illustration only.',
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const nl = lang === 'nl';
  const muted = 'text-slate-600 dark:text-slate-400';
  const card =
    'group flex flex-col rounded-2xl border border-slate-700/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-2xl dark:border-slate-700 dark:shadow-none';
  const badgeGold =
    'rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-300';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <section>
        <span className="inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
          {t.badge}
        </span>

        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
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

        <div className="mt-12 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3 dark:border-slate-800">
          <div>
            <p className="text-2xl font-bold">7</p>
            <p className={`text-sm ${muted}`}>{t.stat1}</p>
          </div>
          <div>
            <p className="text-2xl font-bold">12</p>
            <p className={`text-sm ${muted}`}>{t.stat2}</p>
          </div>
          <div>
            <p className="text-2xl font-bold">3</p>
            <p className={`text-sm ${muted}`}>{t.stat3}</p>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-bold tracking-tight">{t.trendsTitle}</h2>
        <p className={`mt-2 text-sm ${muted}`}>{t.trendsSub}</p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {trends.map((tr) => (
            <Link key={tr.slug} href={`/trends/${tr.slug}`} className={card}>
              <div className="flex items-center justify-between">
                <span
                  className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${
                    catLabel[tr.cat.nl] || 'bg-slate-800 text-slate-300'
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

              <h3 className="mt-4 text-lg font-semibold leading-snug text-white">
                {tr.name[lang]}
              </h3>

              <p className="mt-2 text-sm font-medium text-emerald-300">
                {tr.hook[lang]}
              </p>

              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="text-slate-300">
                  Score{' '}
                  <span className="font-bold text-white">{tr.score}</span>
                </span>
                <span className="rounded-full bg-slate-800 px-2 py-1 text-xs font-semibold text-emerald-300">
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
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-bold tracking-tight">{t.howTitle}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-700/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 dark:border-slate-700 dark:shadow-none">
            <p className="text-2xl font-bold text-emerald-400">1</p>
            <h3 className="mt-2 font-semibold text-white">{t.step1h}</h3>
            <p className="mt-2 text-sm text-slate-300">{t.step1p}</p>
          </div>
          <div className="rounded-2xl border border-slate-700/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 dark:border-slate-700 dark:shadow-none">
            <p className="text-2xl font-bold text-emerald-400">2</p>
            <h3 className="mt-2 font-semibold text-white">{t.step2h}</h3>
            <p className="mt-2 text-sm text-slate-300">{t.step2p}</p>
          </div>
          <div className="rounded-2xl border border-slate-700/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 dark:border-slate-700 dark:shadow-none">
            <p className="text-2xl font-bold text-emerald-400">3</p>
            <h3 className="mt-2 font-semibold text-white">{t.step3h}</h3>
            <p className="mt-2 text-sm text-slate-300">{t.step3p}</p>
          </div>
        </div>
      </section>

      <p className={`mt-12 text-sm ${muted}`}>{t.demo}</p>
    </main>
  );
}
