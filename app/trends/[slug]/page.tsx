'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

type Lang = 'nl' | 'en';

function scoreColor(score: number) {
  if (score >= 75) return 'text-emerald-600 dark:text-emerald-400';
  if (score >= 50) return 'text-amber-600 dark:text-amber-400';
  return 'text-slate-500 dark:text-slate-400';
}

function scoreBar(score: number) {
  if (score >= 75) return 'bg-emerald-500';
  if (score >= 50) return 'bg-amber-500';
  return 'bg-slate-400';
}

function phaseColor(phase: string) {
  const p = phase.toLowerCase();
  if (p.includes('vroege') || p.includes('early'))
    return 'text-emerald-600 dark:text-emerald-400';
  if (p.includes('groeiend') || p.includes('growing'))
    return 'text-sky-600 dark:text-sky-400';
  return 'text-slate-500 dark:text-slate-400';
}

const catColor: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  Technology: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:text-violet-300',
};

const trendData: Record<string, any> = {
  'gta-6-shorts': {
    score: 92,
    growth: '+148%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    cat: 'Creators',
    name: {
      nl: 'Geld verdienen aan de GTA 6-hype',
      en: 'Making money from the GTA 6 hype',
    },
    hook: {
      nl: 'Shortskanaal vanaf nul opbouwen',
      en: 'Building a Shorts channel from zero',
    },
    summary: {
      nl: 'Korte videos over GTA 6 op YouTube Shorts, TikTok en Instagram Reels trekken massaal kijkers, terwijl het aanbod aan goede kanalen nog klein is.',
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
    moneyNote: {
      nl: 'Shorts zelf betalen weinig: ongeveer 0,08 dollar per 1.000 views, en in gaming zelfs 0,02 tot 0,06 dollar. Het geld komt uit sponsoring, eigen producten en langere videos. Daarom staan hieronder drie niveaus in plaats van een enkel bedrag.',
      en: 'Shorts themselves pay little: about $0.08 per 1,000 views, and in gaming just $0.02 to $0.06. The money comes from sponsorship, your own products and longer videos. That is why three levels are shown below instead of one figure.',
    },
    money: {
      nl: [
        {
          model: 'YouTube Shorts-kanaal',
          difficulty: 'Easy',
          time: 'Enkele weken',
          cost: 'EUR 0',
          levels:
            'EUR 0 - 200 in maand 1 | EUR 500 - 2.500 na 6 maanden | EUR 10.000+ met meerdere kanalen',
          potential:
            'Advertenties alleen: EUR 120 - 860 per maand bij 100K tot 1M abonnees. Sponsoring en eigen producten verdienen het meest.',
          tools: ['CapCut', 'YouTube Studio'],
          steps: [
            'Maak een kanaal met een duidelijke naam rond GTA 6.',
            'Publiceer dagelijks 2 tot 3 Shorts van 20 tot 40 seconden.',
            'Gebruik herkenbare beelden en een sterke eerste seconde.',
            'Bouw daarna sponsordeals en een eigen product op.',
          ],
          source: 'air_media_shorts_2026',
        },
        {
          model: 'Templates en presets verkopen',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 20 - 50',
          levels:
            'EUR 100 - 500 in maand 1 | EUR 1.000 - 3.000 na 6 maanden | EUR 10.000+ bij meerdere niches',
          potential: 'EUR 200 - 1.500 per maand bij een klein aanbod',
          tools: ['Gumroad', 'Canva', 'CapCut'],
          steps: [
            'Maak een pakket met overlays, geluiden en ondertitels voor gameclips.',
            'Verkoop het via Gumroad of je eigen pagina.',
            'Promoot het in je eigen Shorts en in gamecommunities.',
          ],
          source: 'air_media_shorts_2026',
        },
      ],
      en: [
        {
          model: 'YouTube Shorts channel',
          difficulty: 'Easy',
          time: 'A few weeks',
          cost: 'EUR 0',
          levels:
            'EUR 0 - 200 in month 1 | EUR 500 - 2,500 after 6 months | EUR 10,000+ with multiple channels',
          potential:
            'Ads alone: EUR 120 - 860 per month at 100K to 1M subscribers. Sponsorship and own products earn the most.',
          tools: ['CapCut', 'YouTube Studio'],
          steps: [
            'Create a channel with a clear GTA 6 name.',
            'Publish 2 to 3 Shorts of 20 to 40 seconds daily.',
            'Use recognisable footage and a strong first second.',
            'Then build sponsorship deals and your own product.',
          ],
          source: 'air_media_shorts_2026',
        },
        {
          model: 'Selling templates and presets',
          difficulty: 'Medium',
          time: 'A few weeks',
          cost: 'EUR 20 - 50',
          levels:
            'EUR 100 - 500 in month 1 | EUR 1,000 - 3,000 after 6 months | EUR 10,000+ across niches',
          potential: 'EUR 200 - 1,500 per month with a small catalogue',
          tools: ['Gumroad', 'Canva', 'CapCut'],
          steps: [
            'Build a pack with overlays, sounds and captions for game clips.',
            'Sell it through Gumroad or your own page.',
            'Promote it in your own Shorts and in gaming communities.',
          ],
          source: 'air_media_shorts_2026',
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

const sources: Record<string, { label: string; url: string }> = {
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
      <main className="mx-auto max-w-4xl px-6 py-20">
        <Link href="/trends" className="text-emerald-500 underline">
          Tasis
        </Link>
        <p className="mt-6">Trend niet gevonden / Trend not found.</p>
      </main>
    );
  }

  const t = ui[lang];
  const card =
    'rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';
  const muted = 'text-slate-500 dark:text-slate-400';
  const badgeGold =
    'rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';
  const catClass =
    catColor[trend.cat] || 'bg-slate-500/10 text-slate-700 dark:text-slate-300';

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <Link href="/trends" className="text-sm text-emerald-500 underline">
        {t.back}
      </Link>

      <div className={`mt-5 inline-block rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${catClass}`}>
        {trend.cat}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
          {trend.name[lang]}
        </h1>
        <span className={badgeGold}>Pro</span>
      </div>

      <p className="mt-3 text-lg font-semibold text-emerald-700 dark:text-emerald-400">
        {trend.hook[lang]}
      </p>

      <p className={`mt-4 text-lg ${muted}`}>{trend.summary[lang]}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className={card}>
          <p className={`text-xs uppercase ${muted}`}>{t.score}</p>
          <p className={`mt-1 text-4xl font-bold ${scoreColor(trend.score)}`}>
            {trend.score}
            <span className={`ml-1 text-lg font-normal ${muted}`}>/100</span>
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className={`h-1.5 rounded-full ${scoreBar(trend.score)}`}
              style={{ width: `${trend.score}%` }}
            />
          </div>
        </div>

        <div className={card}>
          <p className={`text-xs uppercase ${muted}`}>{t.growth}</p>
          <p className="mt-1 text-4xl font-bold text-emerald-600 dark:text-emerald-400">
            {trend.growth}
          </p>
          <p className={`mt-3 text-xs ${muted}`}>
            {lang === 'nl' ? 'in acht weken' : 'over eight weeks'}
          </p>
        </div>

        <div className={card}>
          <p className={`text-xs uppercase ${muted}`}>{t.phase}</p>
          <p className={`mt-1 text-2xl font-bold ${phaseColor(trend.phase.en)}`}>
            {trend.phase[lang]}
          </p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-bold">{t.why}</h2>
        <ul className="mt-3 space-y-2">
          {trend.why[lang].map((w: string) => (
            <li key={w} className="flex gap-3">
              <span className="text-emerald-500">&#10003;</span>
              <span>{w}</span>
            </li>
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

        <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-4">
          <p className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-300">
            {t.moneyNote}
          </p>
          <p className="mt-2 text-sm">{trend.moneyNote[lang]}</p>
        </div>

        <div className="mt-5 space-y-5">
          {trend.money[lang].map((m: any) => (
            <div key={m.model} className={card}>
              <h3 className="text-lg font-semibold">{m.model}</h3>

              <p className={`mt-4 text-xs uppercase ${muted}`}>{t.levels}</p>
              <p className="mt-1 font-medium">{m.levels}</p>

              <p className={`mt-3 text-xs uppercase ${muted}`}>{t.potential}</p>
              <p className="mt-1 text-sm">{m.potential}</p>

              <dl className="mt-5 grid gap-3 sm:grid-cols-2">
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

              <p className={`mt-5 text-xs uppercase ${muted}`}>{t.steps}</p>
              <ol className="mt-2 space-y-2 text-sm">
                {m.steps.map((s: string, i: number) => (
                  <li key={s} className="flex gap-3">
                    <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-emerald-500/15 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {i + 1}
                    </span>
                    <span>{s}</span>
                  </li>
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
        <ul className="mt-3 space-y-2">
          {trend.risks[lang].map((r: string) => (
            <li key={r} className="flex gap-3">
              <span className="text-amber-500">&#9888;</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>

      <p className={`mt-12 text-sm ${muted}`}>{t.demo}</p>
    </main>
  );
}
