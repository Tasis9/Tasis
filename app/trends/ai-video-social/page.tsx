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
  moneyNote: {
    nl: 'Dit is de sterkste kans van de drie. Bedrijven betalen per video, niet per maand, en de productiekosten met AI zijn laag. Een bureau vraagt 200 tot 400 euro per video en 250 tot 1.190 euro per maand voor een contentpakket. Grotere bureaus rekenen 4.000 tot 21.500 euro per maand.',
    en: 'This is the strongest of the three. Businesses pay per video, not per month, and AI keeps production costs low. A studio charges EUR 200 to 400 per video and EUR 250 to 1,190 per month for a content pack. Larger agencies charge EUR 4,000 to 21,500 per month.',
  },
  money: {
    nl: [
      {
        model: 'AI-video als dienst voor lokale bedrijven',
        difficulty: 'Medium',
        time: 'Enkele weken',
        cost: 'EUR 30 - 100 per maand',
        levels: 'EUR 200 - 800 in maand 1 | EUR 2.000 - 5.000 na 6 maanden | EUR 10.000+ met vijf vaste klanten',
        potential: 'Per video EUR 200 - 400. Maandretainer EUR 250 - 1.190. Grotere bureaus: EUR 4.000 - 21.500 per maand.',
        tools: ['HeyGen', 'CapCut', 'Canva'],
        steps: [
          'Kies een type bedrijf, bijvoorbeeld horeca of kapsalons.',
          'Maak drie voorbeeldvideos zonder dat iemand erom vroeg.',
          'Bied een maandpakket aan van twaalf videos.',
          'Lever hetzelfde format aan meerdere klanten.',
        ],
        source: 'spain_ai_2026',
      },
      {
        model: 'Eigen contentkanaal met AI-video',
        difficulty: 'Easy',
        time: 'Enkele weken',
        cost: 'EUR 0 - 30',
        levels: 'EUR 0 - 150 in maand 1 | EUR 300 - 1.500 na 6 maanden | EUR 5.000+ bij sponsoring',
        potential: 'Advertentie-inkomsten alleen zijn laag. Sponsoring en eigen producten verdienen het meest.',
        tools: ['CapCut', 'ElevenLabs'],
        steps: [
          'Kies een niche waarin je zelf iets weet.',
          'Publiceer dagelijks een video van 30 seconden.',
          'Herhaal de formats die het beste werken.',
          'Verdien via advertenties en affiliate.',
        ],
        source: 'air_media_shorts_2026',
      },
    ],
    en: [
      {
        model: 'AI video as a service for local businesses',
        difficulty: 'Medium',
        time: 'A few weeks',
        cost: 'EUR 30 - 100 per month',
        levels: 'EUR 200 - 800 in month 1 | EUR 2,000 - 5,000 after 6 months | EUR 10,000+ with five regular clients',
        potential: 'Per video EUR 200 - 400. Monthly retainer EUR 250 - 1,190. Larger agencies: EUR 4,000 - 21,500 per month.',
        tools: ['HeyGen', 'CapCut', 'Canva'],
        steps: [
          'Pick one business type, such as restaurants or hair salons.',
          'Create three sample videos nobody asked for.',
          'Offer a monthly pack of twelve videos.',
          'Deliver the same format to multiple clients.',
        ],
        source: 'spain_ai_2026',
      },
      {
        model: 'Your own content channel with AI video',
        difficulty: 'Easy',
        time: 'A few weeks',
        cost: 'EUR 0 - 30',
        levels: 'EUR 0 - 150 in month 1 | EUR 300 - 1,500 after 6 months | EUR 5,000+ with sponsorship',
        potential: 'Ad revenue alone is low. Sponsorship and own products earn the most.',
        tools: ['CapCut', 'ElevenLabs'],
        steps: [
          'Pick a niche you already know something about.',
          'Publish one 30-second video daily.',
          'Repeat the formats that perform best.',
          'Earn through ads and affiliate.',
        ],
        source: 'air_media_shorts_2026',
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

const sources: Record<string, { label: string; url: string }> = {
  spain_ai_2026: {
    label: 'SpainAI prijsmonitor, 30 bureaus (dec 2026)',
    url: 'https://www.spainai.studio/observatorio-precios-video-ia',
  },
  air_media_shorts_2026: {
    label: 'AIR Media-Tech, 274 kanalen (2026)',
    url: 'https://milx.app/en/cases/how-much-do-youtube-shorts-pay-to-successful-creators',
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
