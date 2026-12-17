'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

function scoreColor(score: number) {
  if (score >= 75) return 'text-emerald-400';
  if (score >= 50) return 'text-amber-400';
  return 'text-slate-400';
}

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

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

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
                  <span className={`font-bold ${scoreColor(tr.score)}`}>
                    {tr.score}
                  </span>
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

      <section className="mt-16">
        <h2 className="text-2xl font-bold">
          {nl ? 'Zo werkt het' : 'How it works'}
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-700/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 dark:border-slate-700 dark:shadow-none">
            <p className="text-2xl font-bold text-emerald-400">1</p>
            <p className="mt-2 text-sm text-slate-300">
              {nl
                ? 'Signalen verzamelen uit Europese bronnen, marktplaatsen en communities.'
                : 'Signals collected from European sources, marketplaces and communities.'}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-700/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 dark:border-slate-700 dark:shadow-none">
            <p className="text-2xl font-bold text-emerald-400">2</p>
            <p className="mt-2 text-sm text-slate-300">
              {nl
                ? 'Trends scoren op groei, versnelling, nieuwheid en betrouwbaarheid.'
                : 'Trends scored on growth, acceleration, novelty and reliability.'}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-700/40 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 dark:border-slate-700 dark:shadow-none">
            <p className="text-2xl font-bold text-emerald-400">3</p>
            <p className="mt-2 text-sm text-slate-300">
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
