'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

const trend = {
  score: 88,
  growth: '+121%',
  phase: { nl: 'Groeiend', en: 'Growing' },
  name: { nl: 'AI-video voor social media', en: 'AI video for social media' },
  summary: {
    nl: 'Met AI-tools maak je in minuten korte videos die er professioneel uitzien. Kleine merken en creators gebruiken dit om dagelijks te publiceren zonder editor.',
    en: 'AI tools let you produce professional-looking short videos in minutes. Small brands and creators use them to publish daily without an editor.',
  },
  why: {
    nl: [
      'AI-videotools worden snel goedkoper en makkelijker.',
      'Platforms belonen dagelijkse, korte content.',
      'Het tekort aan betaalbare editors blijft groot.',
    ],
    en: [
      'AI video tools are getting cheaper and easier fast.',
      'Platforms reward daily, short-form content.',
      'The shortage of affordable editors remains large.',
    ],
  },
  audience: {
    nl: 'Kleine merken, webshops en solo-creators zonder videoteam.',
    en: 'Small brands, webshops and solo creators without a video team.',
  },
  money: {
    nl: [
      {
        model: 'AI-video als dienst voor lokale bedrijven',
        difficulty: 'Medium',
        time: 'Enkele weken',
        cost: 'EUR 30 - 100 per maand',
        potential: 'EUR 500 - 3.000 per maand',
        tools: ['HeyGen', 'CapCut', 'Canva'],
        steps: [
          'Kies een type bedrijf, bijvoorbeeld horeca of kapsalons.',
          'Maak drie voorbeeldvideos zonder dat iemand erom vroeg.',
          'Bied een maandpakket aan van twaalf videos.',
          'Lever hetzelfde format aan meerdere klanten.',
        ],
      },
      {
        model: 'Eigen contentkanaal met AI-video',
        difficulty: 'Easy',
        time: 'Enkele weken',
        cost: 'EUR 0 - 30',
        potential: 'EUR 150 - 2.000 per maand',
        tools: ['CapCut', 'ElevenLabs'],
        steps: [
          'Kies een niche waarin je zelf iets weet.',
          'Publiceer dagelijks een video van 30 seconden.',
          'Herhaal de formats die het beste werken.',
          'Verdien via advertenties en affiliate.',
        ],
      },
    ],
    en: [
      {
        model: 'AI video as a service for local businesses',
        difficulty: 'Medium',
        time: 'A few weeks',
        cost: 'EUR 30 - 100 per month',
        potential: 'EUR 500 - 3,000 per month',
        tools: ['HeyGen', 'CapCut', 'Canva'],
        steps: [
          'Pick one business type, such as restaurants or hair salons.',
          'Create three sample videos nobody asked for.',
          'Offer a monthly pack of twelve videos.',
          'Deliver the same format to multiple clients.',
        ],
      },
      {
        model: 'Your own content channel with AI video',
        difficulty: 'Easy',
        time: 'A few weeks',
        cost: 'EUR 0 - 30',
        potential: 'EUR 150 - 2,000 per month',
        tools: ['CapCut', 'ElevenLabs'],
        steps: [
          'Pick a niche you already know something about.',
          'Publish one 30-second video daily.',
          'Repeat the formats that perform best.',
          'Earn through ads and affiliate.',
        ],
      },
    ],
  },
  risks: {
    nl: [
      'Veel aanbod met dezelfde tools, dus prijsdruk.',
      'Platforms kunnen AI-content minder bereik geven.',
      'Kwaliteit valt op als je niets aanpast.',
    ],
    en: [
      'Lots of supply with the same tools, so price pressure.',
      'Platforms may reduce reach for AI content.',
      'Quality shows if you do not add your own touch.',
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
  const badgeGold =
    'rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <Link href="/" className="text-sm text-emerald-500 underline">
          {t.back}
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold">{trend.name[lang]}</h1>
          <span className={badgeGold}>Pro</span>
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
