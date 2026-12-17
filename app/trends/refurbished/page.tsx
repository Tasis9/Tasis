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
      'Prijzen van nieuwe toestellen blijven hoog en stijgen door duurdere geheugenchips.',
      'Duurzaamheid wordt een aankoopargument.',
      'Garantie en keuring maken tweedehands betrouwbaar.',
    ],
    en: [
      'Prices of new devices stay high and rise with more expensive memory chips.',
      'Sustainability becomes a buying argument.',
      'Warranty and grading make second-hand reliable.',
    ],
  },
  audience: {
    nl: 'Prijsbewuste kopers, studenten, en bedrijven die apparatuur inkopen.',
    en: 'Price-conscious buyers, students, and businesses buying equipment.',
  },
  moneyNote: {
    nl: 'De markt groeit hard: de verkoop van refurbished smartphones steeg 38 procent in 2025, en in het eerste kwartaal van 2026 nog eens 39,4 procent. Tegelijk daalde de verkoop van nieuwe toestellen. De gemiddelde inruilprijs van een smartphone in Europa is 189 euro, en 54 procent van de verkopen zit tussen 200 en 400 euro.',
    en: 'The market is growing fast: refurbished smartphone sales rose 38% in 2025 and another 39.4% in the first quarter of 2026, while new device sales fell. The average trade-in price of a smartphone in Europe is EUR 189, and 54% of sales sit between EUR 200 and 400.',
  },
  money: {
    nl: [
      {
        model: 'Inkopen en doorverkopen per categorie',
        difficulty: 'Medium',
        time: 'Enkele weken',
        cost: 'EUR 200 - 500',
        levels: 'EUR 100 - 400 in maand 1 | EUR 800 - 2.500 na 6 maanden | EUR 10.000+ met eigen voorraad en team',
        potential: 'Brutomarge op refurbished ligt rond 38,8 procent, en gereviseerde telefoons halen meer dan twee keer de marge van nieuwe.',
        tools: ['Marktplaats', 'Back Market', 'eBay'],
        steps: [
          'Kies een categorie, bijvoorbeeld laptops of telefoons.',
          'Koop in met garantie en test elk toestel.',
          'Maak duidelijke fotos en een eerlijke staatomschrijving.',
          'Verkoop met eigen garantie van drie maanden.',
        ],
        source: 'inside_retail_2026',
      },
      {
        model: 'Contentplatform over refurbished kopen',
        difficulty: 'Easy',
        time: 'Enkele weken',
        cost: 'EUR 0 - 50',
        levels: 'EUR 0 - 150 in maand 1 | EUR 300 - 1.200 na 6 maanden | EUR 5.000+ met sponsoring',
        potential: 'Vergelijkingscontent trekt kopers die al willen kopen, dus affiliate levert hier meer op dan advertenties.',
        tools: ['YouTube', 'CapCut'],
        steps: [
          'Maak videos waarin je toestellen test en vergelijkt.',
          'Vergelijk nieuw versus refurbished met echte prijzen.',
          'Verwijs naar aanbieders via affiliate.',
        ],
        source: 'niq_2026',
      },
    ],
    en: [
      {
        model: 'Buy and resell within one category',
        difficulty: 'Medium',
        time: 'A few weeks',
        cost: 'EUR 200 - 500',
        levels: 'EUR 100 - 400 in month 1 | EUR 800 - 2,500 after 6 months | EUR 10,000+ with own stock and a team',
        potential: 'Gross margin on refurbished sits around 38.8%, and refurbished phones earn more than twice the margin of new ones.',
        tools: ['Marktplaats', 'Back Market', 'eBay'],
        steps: [
          'Pick one category, such as laptops or phones.',
          'Source with warranty and test every device.',
          'Take clear photos and describe condition honestly.',
          'Sell with your own three-month warranty.',
        ],
        source: 'inside_retail_2026',
      },
      {
        model: 'Content platform about buying refurbished',
        difficulty: 'Easy',
        time: 'A few weeks',
        cost: 'EUR 0 - 50',
        levels: 'EUR 0 - 150 in month 1 | EUR 300 - 1,200 after 6 months | EUR 5,000+ with sponsorship',
        potential: 'Comparison content attracts buyers who are already shopping, so affiliate pays better than ads here.',
        tools: ['YouTube', 'CapCut'],
        steps: [
          'Create videos testing and comparing devices.',
          'Compare new versus refurbished with real prices.',
          'Refer to sellers through affiliate links.',
        ],
        source: 'niq_2026',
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

const sources: Record<string, { label: string; url: string }> = {
  inside_retail_2026: {
    label: 'Inside Retail: Harris Technology, 38,8% marge (2026)',
    url: 'https://insideretail.com.au/business/financial/harris-technology-continues-re-commerce-revolution-202609',
  },
  niq_2026: {
    label: 'NIQ: refurbished marktcijfers 2025-2026',
    url: 'https://nielseniq.com/global/de/news-center/2026/besser-als-neu-refurbished-produkte-gewinnen-spurbar-an-marktanteil',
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
    moneyNote: 'Waar het geld vandaan komt',
    levels: 'Verdienpotentieel in de tijd',
    difficulty: 'Moeilijkheid',
    time: 'Tijd tot eerste euro',
    cost: 'Startkosten',
    potential: 'Toelichting opbrengst',
    tools: 'Tools',
    steps: 'Stappenplan',
    source: 'Bron',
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
    moneyNote: 'Where the money comes from',
    levels: 'Earning potential over time',
    difficulty: 'Difficulty',
    time: 'Time to first euro',
    cost: 'Startup cost',
    potential: 'What the payout means',
    tools: 'Tools',
    steps: 'Playbook',
    source: 'Source',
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

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-700 dark:bg-slate-900/60">
            <p className={`text-xs uppercase ${muted}`}>{t.moneyNote}</p>
            <p className="mt-2 text-sm">{trend.moneyNote[lang]}</p>
          </div>

          <div className="mt-5 space-y-5">
            {trend.money[lang].map((m) => (
              <div key={m.model} className={card}>
                <h3 className="text-lg font-semibold">{m.model}</h3>
                <p className={`mt-3 text-xs uppercase ${muted}`}>{t.levels}</p>
                <p className="mt-1 font-medium">{m.levels}</p>
                <p className={`mt-3 text-xs uppercase ${muted}`}>{t.potential}</p>
                <p className="mt-1 text-sm">{m.potential}</p>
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
                    <dt className={`text-xs uppercase ${muted}`}>{t.tools}</dt>
                    <dd className="font-medium">{m.tools.join(', ')}</dd>
                  </div>
                </dl>
                <p className={`mt-4 text-xs uppercase ${muted}`}>{t.steps}</p>
                <ol className="mt-2 list-decimal space-y-1 pl-6 text-sm">
                  {m.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                {sources[m.source] && (
                  <p className={`mt-4 text-xs ${muted}`}>
                    {t.source}:{' '}
                    <a
                      className="text-emerald-600 underline dark:text-emerald-400"
                      href={sources[m.source].url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {sources[m.source].label}
                    </a>
                  </p>
                )}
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
