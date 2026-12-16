'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

type Lang = 'nl' | 'en';

const trendData: Record<string, any> = {
  'gta-6-shorts': {
    score: 92,
    growth: '+148%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    status: 'exclusive',
    name: {
      nl: 'GTA 6 Shorts-content',
      en: 'GTA 6 Shorts content',
    },
    summary: {
      nl: 'Korte video\'s over GTA 6 op YouTube Shorts, TikTok en Instagram Reels trekken massaal kijkers, terwijl het aanbod aan goede kanalen nog klein is.',
      en: 'Short videos about GTA 6 on YouTube Shorts, TikTok and Instagram Reels attract huge audiences, while the supply of good channels is still small.',
    },
    why: {
      nl: [
        'De game is aangekondigd en de zoekinteresse groeit maanden voor de release.',
        'Shorts-algoritmes belonen nieuwe onderwerpen met veel kijkers.',
        'Er zijn nog weinig kanalen die zich volledig op dit onderwerp richten.',
      ],
      en: [
        'The game is announced and search interest grows months before release.',
        'Shorts algorithms reward new topics with high reach.',
        'Few channels focus entirely on this topic yet.',
      ],
    },
    audience: {
      nl: 'Gamers van 16 tot 34 jaar, en creators die snel willen groeien op korte video.',
      en: 'Gamers aged 16 to 34, and creators who want fast growth on short video.',
    },
    money: {
      nl: [
        {
          model: 'YouTube Shorts-kanaal',
          difficulty: 'Easy',
          time: 'Enkele weken',
          cost: 'EUR 0',
          potential: 'EUR 150 - 2.000 per maand',
          tools: ['CapCut', 'YouTube Studio'],
          steps: [
            'Maak een kanaal met een duidelijke naam rond GTA 6.',
            'Publiceer dagelijks 2 tot 3 Shorts van 20 tot 40 seconden.',
            'Gebruik herkenbare beelden en een sterke eerste seconde.',
            'Monetiseer via advertenties, affiliate en sponsoring.',
          ],
        },
        {
          model: 'Templates en presets verkopen',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 20 - 50',
          potential: 'EUR 200 - 1.500 per maand',
          tools: ['Gumroad', 'Canva', 'CapCut'],
          steps: [
            'Maak een pakket met overlays, geluiden en ondertitels voor gameclips.',
            'Verkoop het via Gumroad of je eigen pagina.',
            'Promoot het in je eigen Shorts en in gamecommunities.',
          ],
        },
      ],
      en: [
        {
          model: 'YouTube Shorts channel',
          difficulty: 'Easy',
          time: 'A few weeks',
          cost: 'EUR 0',
          potential: 'EUR 150 - 2,000 per month',
          tools: ['CapCut', 'YouTube Studio'],
          steps: [
            'Create a channel with a clear GTA 6 name.',
            'Publish 2 to 3 Shorts of 20 to 40 seconds daily.',
            'Use recognisable footage and a strong first second.',
            'Monetise through ads, affiliate and sponsorship.',
          ],
        },
        {
          model: 'Selling templates and presets',
          difficulty: 'Medium',
          time: 'A few weeks',
          cost: 'EUR 20 - 50',
          potential: 'EUR 200 - 1,500 per month',
          tools: ['Gumroad', 'Canva', 'CapCut'],
          steps: [
            'Build a pack with overlays, sounds and captions for game clips.',
            'Sell it through Gumroad or your own page.',
            'Promote it in your own Shorts and in gaming communities.',
          ],
        },
      ],
    },
    risks: {
      nl: [
        'Concurrentie neemt snel toe rond de release.',
        'Beelden kunnen auteursrechtelijk beschermd zijn.',
        'Het onderwerp kan na de hype snel wegzakken.',
      ],
      en: [
        'Competition rises fast around release.',
        'Footage may be protected by copyright.',
        'Interest may fade quickly after the hype.',
      ],
    },
  },
};

const ui = {
  nl: {
    back: 'Terug',
    exclusive: 'Exclusief',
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
    risks: 'Risico\'s',
    estimate: 'Alle bedragen zijn schattingen, geen garantie.',
    demo: 'Alle cijfers op deze pagina zijn demodata.',
    locked: 'Deze kans is beschikbaar in Pro.',
    unlock: 'Bekijk abonnementen',
  },
  en: {
    back: 'Back',
    exclusive: 'Exclusive',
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
    locked: 'This opportunity is available in Pro.',
    unlock: 'View plans',
  },
};

export default function TrendDetail() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const trend = trendData[slug];

  if (!trend) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-20 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Link href="/" className="text-emerald-500 underline">
          Tasis
        </Link>
        <p className="mt-6">Trend niet gevonden / Trend not found.</p>
      </div>
    );
  }

  const t = ui[lang];
  const card =
    'rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';
  const muted = 'text-slate-500 dark:text-slate-400';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <Link href="/" className="text-sm text-emerald-500 underline">
          {t.back}
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold">{trend.name[lang]}</h1>
          <span className="rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white">
            {t.exclusive}
          </span>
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
            {trend.why[lang].map((w: string) => (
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
            {trend.money[lang].map((m: any) => (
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
                  {m.steps.map((s: string) => (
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
            {trend.risks[lang].map((r: string) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        <p className={`mt-12 text-sm ${muted}`}>{t.demo}</p>
      </div>
    </div>
  );
}
