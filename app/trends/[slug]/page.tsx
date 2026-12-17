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
  'ai-video-verkopen': {
    score: 88,
    growth: '+121%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    cat: 'Technologie',
    name: {
      nl: 'AI-videos verkopen aan lokale bedrijven',
      en: 'Selling AI videos to local businesses',
    },
    hook: {
      nl: 'EUR 200 tot 400 per video',
      en: 'EUR 200 to 400 per video',
    },
    summary: {
      nl: 'Bedrijven willen dagelijks korte videos, maar hebben geen editor. Met AI-tools maak je die in minuten en verkoop je ze per stuk of als maandpakket.',
      en: 'Businesses want daily short videos but have no editor. With AI tools you make them in minutes and sell them per video or as a monthly pack.',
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
      nl: 'Horeca, kapsalons, sportscholen en webshops zonder videoteam.',
      en: 'Restaurants, hair salons, gyms and webshops without a video team.',
    },
    moneyNote: {
      nl: 'Dit is de sterkste kans van de drie. Bedrijven betalen per video, niet per maand, en de productiekosten met AI zijn laag. Een studio vraagt 200 tot 400 euro per video en 250 tot 1.190 euro per maand voor een contentpakket. Grotere bureaus rekenen 4.000 tot 21.500 euro per maand.',
      en: 'This is the strongest of the three. Businesses pay per video, not per month, and AI keeps production costs low. A studio charges EUR 200 to 400 per video and EUR 250 to 1,190 per month for a content pack. Larger agencies charge EUR 4,000 to 21,500 per month.',
    },
    money: {
      nl: [
        {
          model: 'AI-video als dienst voor lokale bedrijven',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 30 - 100 per maand',
          levels:
            'EUR 200 - 800 in maand 1 | EUR 2.000 - 5.000 na 6 maanden | EUR 10.000+ met vijf vaste klanten',
          potential:
            'Per video EUR 200 - 400. Maandretainer EUR 250 - 1.190. Grotere bureaus: EUR 4.000 - 21.500 per maand.',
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
          levels:
            'EUR 0 - 150 in maand 1 | EUR 300 - 1.500 na 6 maanden | EUR 5.000+ bij sponsoring',
          potential:
            'Advertentie-inkomsten alleen zijn laag. Sponsoring en eigen producten verdienen het meest.',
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
          levels:
            'EUR 200 - 800 in month 1 | EUR 2,000 - 5,000 after 6 months | EUR 10,000+ with five regular clients',
          potential:
            'Per video EUR 200 - 400. Monthly retainer EUR 250 - 1,190. Larger agencies: EUR 4,000 - 21,500 per month.',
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
          levels:
            'EUR 0 - 150 in month 1 | EUR 300 - 1,500 after 6 months | EUR 5,000+ with sponsorship',
          potential:
            'Ad revenue alone is low. Sponsorship and own products earn the most.',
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
  },
  'refurbished-inkopen': {
    score: 79,
    growth: '+42%',
    phase: { nl: 'Bekend', en: 'Known' },
    cat: 'E-commerce',
    name: {
      nl: 'Refurbished toestellen inkopen en doorverkopen',
      en: 'Buying and reselling refurbished devices',
    },
    hook: {
      nl: 'Brutomarge rond 38 procent',
      en: 'Gross margin around 38 percent',
    },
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
          levels:
            'EUR 100 - 400 in maand 1 | EUR 800 - 2.500 na 6 maanden | EUR 10.000+ met eigen voorraad en team',
          potential:
            'Brutomarge op refurbished ligt rond 38,8 procent, en gereviseerde telefoons halen meer dan twee keer de marge van nieuwe.',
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
          levels:
            'EUR 0 - 150 in maand 1 | EUR 300 - 1.200 na 6 maanden | EUR 5.000+ met sponsoring',
          potential:
            'Vergelijkingscontent trekt kopers die al willen kopen, dus affiliate levert hier meer op dan advertenties.',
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
          levels:
            'EUR 100 - 400 in month 1 | EUR 800 - 2,500 after 6 months | EUR 10,000+ with own stock and a team',
          potential:
            'Gross margin on refurbished sits around 38.8%, and refurbished phones earn more than twice the margin of new ones.',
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
          levels:
            'EUR 0 - 150 in month 1 | EUR 300 - 1,200 after 6 months | EUR 5,000+ with sponsorship',
          potential:
            'Comparison content attracts buyers who are already shopping, so affiliate pays better than ads here.',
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
        'Warranty terms require administration.',
      ],
    },
  },
};

const sources: Record<string, { label: string; url: string }> = {
  air_media_shorts_2026: {
    label: 'AIR Media-Tech, 274 kanalen (2026)',
    url: 'https://milx.app/en/cases/how-much-do-youtube-shorts-pay-to-successful-creators',
  },
  spain_ai_2026: {
    label: 'SpainAI prijsmonitor, 30 bureaus (dec 2026)',
    url: 'https://www.spainai.studio/observatorio-precios-video-ia',
  },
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
  const isFree = trend.cat === 'E-commerce';

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <Link href="/trends" className="text-sm text-emerald-500 underline">
        {t.back}
      </Link>

      <div
        className={`mt-5 inline-block rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${catClass}`}
      >
        {trend.cat}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
          {trend.name[lang]}
        </h1>
        {isFree ? (
          <span className="rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white">
            Free
          </span>
        ) : (
          <span className={badgeGold}>Pro</span>
        )}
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
