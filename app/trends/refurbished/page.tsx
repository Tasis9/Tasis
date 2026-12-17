'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

const trend = {
  score: 79,
  growth: '+42%',
  phase: { nl: 'Bekend', en: 'Known' },
  name: { nl: 'Refurbished elektronica', en: 'Refurbished electronics' },
  summary: {
    nl: 'Gecertificeerde marktplaatsen voor refurbished elektronica groeien, omdat kopers premium kwaliteit willen tegen een lagere prijs en minder afval.',
    en: 'Certified refurbished electronics marketplaces are growing, as buyers want premium quality at a lower price with less waste.',
  },
  why: {
    nl: [
      'Prijzen van nieuwe toestellen blijven hoog.',
      'Duurzaamheid wordt een aankoopargument.',
      'Garantie en keuring maken tweedehands betrouwbaar.',
    ],
    en: [
      'Prices of new devices stay high.',
      'Sustainability becomes a buying argument.',
      'Warranty and grading make second-hand reliable.',
    ],
  },
  audience: {
    nl: 'Prijsbewuste kopers, studenten, en bedrijven die apparatuur inkopen.',
    en: 'Price-conscious buyers, students, and businesses buying equipment.',
  },
  money: {
    nl: [
      {
        model: 'Inkopen en doorverkopen per categorie',
        difficulty: 'Medium',
        time: 'Enkele weken',
        cost: 'EUR 200 - 500',
        potential: 'EUR 300 - 2.000 per maand',
        tools: ['Marktplaats', 'Back Market', 'eBay'],
        steps: [
          'Kies een categorie, bijvoorbeeld laptops of telefoons.',
          'Koop in met garantie en test elk toestel.',
          'Maak duidelijke fotos en een eerlijke staatomschrijving.',
          'Verkoop met eigen garantie van drie maanden.',
        ],
      },
      {
        model: 'Contentplatform over refurbished kopen',
        difficulty: 'Easy',
        time: 'Enkele weken',
        cost: 'EUR 0 - 50',
        potential: 'EUR 150 - 1.200 per maand',
        tools: ['YouTube', 'CapCut'],
        steps: [
          'Maak videos waarin je toestellen test en vergelijkt.',
          'Vergelijk nieuw versus refurbished met echte prijzen.',
          'Verwijs naar aanbieders via affiliate.',
        ],
      },
    ],
    en: [
      {
        model: 'Buy and resell within one category',
        difficulty: 'Medium',
        time: 'A few weeks',
        cost: 'EUR 200 - 500',
        potential: 'EUR 300 - 2,000 per month',
        tools: ['Marktplaats', 'Back Market', 'eBay'],
        steps: [
          'Pick one category, such as laptops or phones.',
          'Source with warranty and test every device.',
          'Take clear photos and describe condition honestly.',
          'Sell with your own three-month warranty.',
        ],
      },
      {
        model: 'Content platform about buying refurbished',
        difficulty: 'Easy',
        time: 'A few weeks',
        cost: 'EUR 0 - 50',
        potential: 'EUR 150 - 1,200 per month',
        tools: ['YouTube', 'CapCut'],
        steps: [
          'Create videos testing and comparing devices.',
          'Compare new versus refurbished with real prices.',
          'Refer to sellers through affiliate links.',
        ],
      },
    ],
  },
  risks: {
    nl: [
      'Defecte toestellen zorgen voor kosten en klachten.',
      'Concurrentie van grote platforms met lagere prijzen.',
      'Regels rond garantie vragen administratie.',
    ],
    en: [
      'Faulty devices create costs and complaints.',
      'Competition from large platforms with lower prices.',
      'Warranty rules require administration.',
    ],
  },
};

const ui = {
  nl: {
    back: 'Terug',
    score: 'Trendscore',
    growth: 'Groei',
    phase: 'Fase',
    why: 'Waarom deze trend groeit',
    audience: 'Doelgroep',
    money: 'Hoe je hiermee geld verdient',
    difficulty: 'Moeilijkheid',
    time: 'Tijd tot eerste euro',
    cost: 'Startkosten',
    potential: 'Opbrengstpotentieel',
    tools: 'Tools',
    steps: 'Stappenplan',
    risks: 'Risicos',
    estimate: 'Alle bedragen zijn schattingen, geen garantie.',
    demo: 'Alle cijfers op deze pagina zijn demodata.',
  },
  en: {
    back: 'Back',
    score: 'Trend score',
    growth: 'Growth',
    phase: 'Phase',
    why: 'Why this trend is growing',
    audience: 'Audience',
    money: 'How to make money with this',
    difficulty: 'Difficulty',
    time: 'Time to first euro',
    cost: 'Startup cost',
    potential: 'Money potential',
    tools: 'Tools',
    steps: 'Playbook',
    risks: 'Risks',
    estimate: 'All amounts are estimates, not a guarantee.',
    demo: 'All figures on this page are demo data.',
  },
};

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const card =
    'rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';
  const muted = 'text-slate-500 dark:text-slate-400';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <Link href="/" className="text-sm text-emerald-500 underline">
          {t.back}
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold">{trend.name[lang]}</h1>
          <span className={badgeGreen}>Free</span>
        </div>

        <p className={`mt-4 text-lg ${muted}`}>{trend.summary[lang]}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className={card}>
            <p className={`text-xs uppercase ${muted}`}>{t.score}</p>
            <p className="mt-1 text-3xl font-bold">{trend.score}/100</p>
          </div>
          <div className={card}>
            <p className={`text-xs uppercase ${muted}`}>{t.growth}</p>
            <p className="mt-1 text-3xl font-bold">{trend.growth}</p>
          </div>
          <div className={card}>
            <p className={`text-xs uppercase ${muted}`}>{t.phase}</p>
            <p className="mt-1 text-3xl font-bold">{trend.phase[lang]}</p>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-bold">{t.why}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            {trend.why[lang].map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">{t.audience}</h2>
          <p className="mt-3">{trend.audience[lang]}</p>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold">{t.money}</h2>
          <p className={`mt-2 text-sm ${muted}`}>{t.estimate}</p>
          <div className="mt-5 space-y-5">
            {trend.money[lang].map((m) => (
              <div key={m.model} className={card}>
                <h3 className="text-lg font-semibold">{m.model}</h3>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className={`text-xs uppercase ${muted}`}>{t.difficulty}</dt>
                    <dd className="font-medium">{m.difficulty}</dd>
                  </div>
                  <div>
                    <dt className={`text-xs uppercase ${muted}`}>{t.time}</dt>
                    <dd className="font-medium">{m.time}</dd>
                  </div>
                  <div>
                    <dt className={`text-xs uppercase ${muted}`}>{t.cost}</dt>
                    <dd className="font-medium">{m.cost}</dd>
                  </div>
                  <div>
                    <dt className={`text-xs uppercase ${muted}`}>{t.potential}</dt>
                    <dd className="font-medium">{m.potential}</dd>
                  </div>
                </dl>
                <p className={`mt-4 text-xs uppercase ${muted}`}>{t.tools}</p>
                <p className="text-sm">{m.tools.join(', ')}</p>
                <p className={`mt-4 text-xs uppercase ${muted}`}>{t.steps}</p>
                <ol className="mt-2 list-decimal space-y-1 pl-6 text-sm">
                  {m.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold">{t.risks}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            {trend.risks[lang].map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        <p className={`mt-12 text-sm ${muted}`}>{t.demo}</p>
      </div>
    </div>
  );
}
