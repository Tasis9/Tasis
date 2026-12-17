'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import PhaseBar from '../../components/PhaseBar';
import SaveButton from '../../components/SaveButton';

type Lang = 'nl' | 'en';

function scoreColor(score: number) {
  if (score >= 75) return 'text-emerald-600 dark:text-emerald-400';
  if (score >= 50) return 'text-amber-600 dark:text-amber-400';
  return 'text-slate-500 dark:text-slate-400';
}

function phaseColor(phase: string) {
  const p = phase.toLowerCase();
  if (p.includes('vroege') || p.includes('early'))
    return 'text-emerald-600 dark:text-emerald-400';
  if (p.includes('groeiend') || p.includes('growing'))
    return 'text-sky-600 dark:text-sky-400';
  if (p.includes('verzadigd') || p.includes('saturated'))
    return 'text-amber-600 dark:text-amber-400';
  return 'text-slate-500 dark:text-slate-400';
}

const catLabel: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  Duurzaamheid: 'bg-teal-500/10 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300',
  Wellness: 'bg-rose-500/10 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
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
  lengow_2026: {
    label: 'Lengow / Kalodata: TikTok Shop Europa (nov 2026)',
    url: 'https://blog.lengow.com/how-tiktok-shop-is-performing-in-poland-the-netherlands-and-europe-s-other-newer-markets',
  },
  medialabs_2026: {
    label: 'MediaLabs: TikTok Shop affiliate-commissies (dec 2026)',
    url: 'https://medialabs-co.com/blog/tiktok-shop-affiliate-commission-rates',
  },
  messina_2026: {
    label: 'Messina Wholesale: inkomsten Britse verkoper (2026)',
    url: 'https://messinawholesale.com/blogs/news/vintage-reselling-business-real-income-expectations-2026',
  },
  tbrc_2026: {
    label: 'The Business Research Company: hervulbare schoonmaak (2026)',
    url: 'https://www.thebusinessresearchcompany.com/report/refillable-cleaning-products-market-report',
  },
  sprout_2026: {
    label: 'Sprout Social: sociale trends 2027 (dec 2026)',
    url: 'https://sproutsocial.com/insights/social-media-trends/',
  },
};

const trendData: Record<string, any> = {
  'gta-6-shorts': {
    score: 92,
    growth: '+148%',
    phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    cat: 'Creators',
    exclusive: true,
    momentum: {
      nl: 'Groeit al acht weken op een rij, nog geen teken van afvlakking.',
      en: 'Growing for eight weeks straight, no sign of levelling off yet.',
    },
    name: { nl: 'GTA 6 Shortskanaal', en: 'GTA 6 Shorts channel' },
    hook: { nl: 'EUR 500 tot 2.500 per maand na zes maanden', en: 'EUR 500 to 2,500 per month after six months' },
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
      nl: 'Shorts zelf betalen weinig: ongeveer 0,07 euro per 1.000 views. Het geld komt uit sponsoring, eigen producten en langere videos. Reken dus niet op advertentiegeld alleen.',
      en: 'Shorts themselves pay little: about EUR 0.07 per 1,000 views. The money comes from sponsorship, your own products and longer videos. Do not count on ad revenue alone.',
    },
    money: {
      nl: [
        {
          model: 'YouTube Shorts-kanaal',
          difficulty: 'Easy',
          time: 'Enkele weken',
          cost: 'EUR 0',
          stages: [
            { label: 'Maand 1', value: 'EUR 0 - 200' },
            { label: 'Na 6 maanden', value: 'EUR 500 - 2.500' },
            { label: 'Bovengrens', value: 'EUR 10.000+' },
          ],
          potential: 'Advertenties alleen: EUR 110 - 800 per maand bij 100K tot 1M abonnees. Sponsoring verdient het meest.',
          tools: ['CapCut', 'YouTube Studio'],
          steps: [
            'Maak een kanaal met een duidelijke naam rond GTA 6.',
            'Publiceer dagelijks 2 tot 3 Shorts van 20 tot 40 seconden.',
            'Gebruik herkenbare beelden en een sterke eerste seconde.',
            'Bouw daarna sponsordeals en een eigen product op.',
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
          stages: [
            { label: 'Month 1', value: 'EUR 0 - 200' },
            { label: 'After 6 months', value: 'EUR 500 - 2,500' },
            { label: 'Upper range', value: 'EUR 10,000+' },
          ],
          potential: 'Ads alone: EUR 110 - 800 per month at 100K to 1M subscribers. Sponsorship earns the most.',
          tools: ['CapCut', 'YouTube Studio'],
          steps: [
            'Create a channel with a clear GTA 6 name.',
            'Publish 2 to 3 Shorts of 20 to 40 seconds daily.',
            'Use recognisable footage and a strong first second.',
            'Then build sponsorship deals and your own product.',
          ],
          source: 'air_media_shorts_2026',
        },
      ],
    },
    risks: {
      nl: ['Concurrentie neemt snel toe rond de release.', 'Beelden kunnen auteursrechtelijk beschermd zijn.', 'Het onderwerp kan na de hype snel wegzakken.'],
      en: ['Competition rises fast around release.', 'Footage may be protected by copyright.', 'Interest may fade quickly after the hype.'],
    },
  },

  'ai-video-verkopen': {
    score: 88,
    growth: '+121%',
    phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' },
    cat: 'Technologie',
    exclusive: true,
    momentum: {
      nl: 'Groeit nog, maar het aanbod neemt sneller toe dan de vraag.',
      en: 'Still growing, but supply is rising faster than demand.',
    },
    name: { nl: 'AI-video als dienst', en: 'AI video as a service' },
    hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' },
    summary: {
      nl: 'Bedrijven willen dagelijks korte videos, maar hebben geen editor. Met AI-tools maak je die in minuten en verkoop je ze per stuk of als maandpakket.',
      en: 'Businesses want daily short videos but have no editor. With AI tools you make them in minutes and sell them per video or as a monthly pack.',
    },
    why: {
      nl: ['AI-videotools worden snel goedkoper en makkelijker.', 'Platforms belonen dagelijkse, korte content.', 'Het tekort aan betaalbare editors blijft groot.'],
      en: ['AI video tools are getting cheaper and easier fast.', 'Platforms reward daily, short-form content.', 'The shortage of affordable editors remains large.'],
    },
    audience: {
      nl: 'Horeca, kapsalons, sportscholen en webshops zonder videoteam.',
      en: 'Restaurants, hair salons, gyms and webshops without a video team.',
    },
    moneyNote: {
      nl: 'Bedrijven betalen per video, niet per maand. Een studio vraagt 200 tot 400 euro per video en 250 tot 1.190 euro per maand voor een contentpakket.',
      en: 'Businesses pay per video, not per month. A studio charges EUR 200 to 400 per video and EUR 250 to 1,190 per month for a content pack.',
    },
    money: {
      nl: [
        {
          model: 'AI-video als dienst voor lokale bedrijven',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 30 - 100 per maand',
          stages: [
            { label: 'Maand 1', value: 'EUR 200 - 800' },
            { label: 'Na 6 maanden', value: 'EUR 2.000 - 5.000' },
            { label: 'Bovengrens', value: 'EUR 10.000+' },
          ],
          potential: 'Per video EUR 200 - 400. Maandretainer EUR 250 - 1.190.',
          tools: ['HeyGen', 'CapCut', 'Canva'],
          steps: [
            'Kies een type bedrijf, bijvoorbeeld horeca of kapsalons.',
            'Maak drie voorbeeldvideos zonder dat iemand erom vroeg.',
            'Bied een maandpakket aan van twaalf videos.',
            'Lever hetzelfde format aan meerdere klanten.',
          ],
          source: 'spain_ai_2026',
        },
      ],
      en: [
        {
          model: 'AI video as a service for local businesses',
          difficulty: 'Medium',
          time: 'A few weeks',
          cost: 'EUR 30 - 100 per month',
          stages: [
            { label: 'Month 1', value: 'EUR 200 - 800' },
            { label: 'After 6 months', value: 'EUR 2,000 - 5,000' },
            { label: 'Upper range', value: 'EUR 10,000+' },
          ],
          potential: 'Per video EUR 200 - 400. Monthly retainer EUR 250 - 1,190.',
          tools: ['HeyGen', 'CapCut', 'Canva'],
          steps: [
            'Pick one business type, such as restaurants or hair salons.',
            'Create three sample videos nobody asked for.',
            'Offer a monthly pack of twelve videos.',
            'Deliver the same format to multiple clients.',
          ],
          source: 'spain_ai_2026',
        },
      ],
    },
    risks: {
      nl: ['Veel aanbod met dezelfde tools, dus prijsdruk.', 'Platforms kunnen AI-content minder bereik geven.', 'Kwaliteit valt op als je niets aanpast.'],
      en: ['Lots of supply with the same tools, so price pressure.', 'Platforms may reduce reach for AI content.', 'Quality shows if you do not add your own touch.'],
    },
  },

  'tiktok-shop-europa': {
    score: 86,
    growth: '+76%',
    phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    cat: 'E-commerce',
    exclusive: true,
    momentum: {
      nl: 'Nieuwe markt, versnelt nog steeds.',
      en: 'New market, still accelerating.',
    },
    name: { nl: 'TikTok Shop verkopen', en: 'Selling on TikTok Shop' },
    hook: { nl: 'Commissie van 9 tot 18 procent', en: 'Commission of 9 to 18 percent' },
    summary: {
      nl: 'TikTok Shop is in juni 2026 geopend in Nederland, Polen, Belgie en Oostenrijk. De omzet in deze nieuwe markten groeide met 76 procent in een maand.',
      en: 'TikTok Shop opened in the Netherlands, Poland, Belgium and Austria in June 2026. Revenue in these new markets grew 76 percent in a month.',
    },
    why: {
      nl: ['Zes nieuwe Europese markten samen goed voor 33,3 miljoen euro in 30 dagen.', 'Nederland is met 8,0 miljoen euro de tweede markt, met 89 procent groei.', 'Bijna 70 procent van de verkopen loopt via affiliate-creators.'],
      en: ['Six new European markets together good for EUR 33.3 million in 30 days.', 'The Netherlands is the second market at EUR 8.0 million, growing 89 percent.', 'Almost 70 percent of sales run through affiliate creators.'],
    },
    audience: {
      nl: 'Kleine webshops, creators met een publiek, en merken die een nieuw kanaal zoeken.',
      en: 'Small webshops, creators with an audience, and brands looking for a new channel.',
    },
    moneyNote: {
      nl: 'Affiliate-commissies lopen van 1 tot 80 procent, met een mediaan van 9 procent. Op een product van 30 euro is dat ongeveer 2,70 euro per verkoop.',
      en: 'Affiliate commissions run from 1 to 80 percent, with a median of 9 percent. On a EUR 30 product that is about EUR 2.70 per sale.',
    },
    money: {
      nl: [
        {
          model: 'Affiliate-verkoper voor bestaande merken',
          difficulty: 'Easy',
          time: 'Enkele weken',
          cost: 'EUR 0',
          stages: [
            { label: 'Maand 1', value: 'EUR 100 - 500' },
            { label: 'Na 6 maanden', value: 'EUR 1.000 - 3.000' },
            { label: 'Bovengrens', value: 'EUR 10.000+' },
          ],
          potential: 'Commissie 9 tot 18 procent per verkoop.',
          tools: ['TikTok Shop', 'CapCut'],
          steps: [
            'Kies een categorie waar je zelf verstand van hebt.',
            'Vraag samples aan bij merken met hoge commissie.',
            'Publiceer dagelijks een video van 15 tot 30 seconden.',
            'Meet welke videos verkopen en maak daar meer van.',
          ],
          source: 'medialabs_2026',
        },
      ],
      en: [
        {
          model: 'Affiliate seller for existing brands',
          difficulty: 'Easy',
          time: 'A few weeks',
          cost: 'EUR 0',
          stages: [
            { label: 'Month 1', value: 'EUR 100 - 500' },
            { label: 'After 6 months', value: 'EUR 1,000 - 3,000' },
            { label: 'Upper range', value: 'EUR 10,000+' },
          ],
          potential: 'Commission 9 to 18 percent per sale.',
          tools: ['TikTok Shop', 'CapCut'],
          steps: [
            'Pick a category you know something about.',
            'Request samples from brands with high commission.',
            'Publish a 15 to 30 second video daily.',
            'Measure which videos sell and make more of those.',
          ],
          source: 'medialabs_2026',
        },
      ],
    },
    risks: {
      nl: ['Commissies kunnen per maand veranderen.', 'Retouren gaan van je commissie af.', 'Vergunningen en btw-regels per land verschillen.'],
      en: ['Commission rates can change each month.', 'Returns are deducted from your commission.', 'Permits and VAT rules differ per country.'],
    },
  },

  'tweedehands-mode': {
    score: 84,
    growth: '+18%',
    phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' },
    cat: 'Duurzaamheid',
    exclusive: true,
    momentum: {
      nl: 'Groot en stabiel, groeit langzaam maar zeker.',
      en: 'Large and stable, growing slowly but surely.',
    },
    name: { nl: 'Tweedehands mode', en: 'Pre-owned fashion' },
    hook: { nl: 'EUR 2.380 netto per maand', en: 'EUR 2,380 net per month' },
    summary: {
      nl: 'Tweedehands mode groeit sneller dan nieuwe kleding. De Europese markt is 17,3 miljard euro en groeit met 8,5 procent per jaar.',
      en: 'Pre-owned fashion is growing faster than new clothing. The European market is EUR 17.3 billion and grows 8.5 percent a year.',
    },
    why: {
      nl: ['De Europese markt groeit naar 26 miljard euro in 2030.', 'Jonge kopers zitten het sterkst in tweedehands, tot 91 procent in Frankrijk.', 'Online groeit het hardst en pakt aandeel van offline.'],
      en: ['The European market grows to EUR 26 billion by 2030.', 'Young buyers are strongest in second-hand, up to 91 percent in France.', 'Online grows fastest and takes share from offline.'],
    },
    audience: {
      nl: 'Kopers onder 34 jaar, en verkopers die hun kast willen opruimen.',
      en: 'Buyers under 34, and sellers who want to clear out their wardrobe.',
    },
    moneyNote: {
      nl: 'Een Britse verkoper met 400 items en 25 procent maandelijkse doorverkoop haalt ongeveer 2.380 euro netto per maand. De sprong zit in de overstap naar groothandelinkoop.',
      en: 'A UK reseller with 400 items and 25 percent monthly sell-through takes about EUR 2,380 net per month. The jump comes from moving to wholesale sourcing.',
    },
    money: {
      nl: [
        {
          model: 'Inkopen bij groothandel en online verkopen',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 200 - 500',
          stages: [
            { label: 'Maand 1', value: 'EUR 200 - 600' },
            { label: 'Na 6 maanden', value: 'EUR 1.000 - 2.500' },
            { label: 'Bovengrens', value: 'EUR 4.500+' },
          ],
          potential: 'Marge op tweedehands is hoog: inkoop is vaak een derde van de verkoopprijs.',
          tools: ['Vinted', 'Depop', 'eBay'],
          steps: [
            'Kies een merk of stijl die snel verkoopt.',
            'Koop per partij in bij een groothandel of kringloop.',
            'Maak duidelijke fotos en meet elk kledingstuk.',
            'Verkoop op twee platforms tegelijk voor meer bereik.',
          ],
          source: 'messina_2026',
        },
      ],
      en: [
        {
          model: 'Wholesale sourcing and selling online',
          difficulty: 'Medium',
          time: 'A few weeks',
          cost: 'EUR 200 - 500',
          stages: [
            { label: 'Month 1', value: 'EUR 200 - 600' },
            { label: 'After 6 months', value: 'EUR 1,000 - 2,500' },
            { label: 'Upper range', value: 'EUR 4,500+' },
          ],
          potential: 'Margins on second-hand are high: sourcing is often a third of the sale price.',
          tools: ['Vinted', 'Depop', 'eBay'],
          steps: [
            'Pick a brand or style that sells fast.',
            'Buy in batches from a wholesaler or charity shop.',
            'Take clear photos and measure every garment.',
            'Sell on two platforms at once for more reach.',
          ],
          source: 'messina_2026',
        },
      ],
    },
    risks: {
      nl: ['Onverkochte voorraad kost geld en ruimte.', 'Fotos en verzending kosten veel tijd.', 'Kleding kan beschadigd aankomen.'],
      en: ['Unsold stock costs money and space.', 'Photos and shipping take a lot of time.', 'Items may arrive damaged.'],
    },
  },

  'hervulbare-schoonmaak': {
    score: 81,
    growth: '+10,4%',
    phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' },
    cat: 'Duurzaamheid',
    exclusive: false,
    momentum: {
      nl: 'Regelmatige groei, gedreven door strengere verpakkingsregels.',
      en: 'Steady growth, driven by tighter packaging rules.',
    },
    name: { nl: 'Hervulbare schoonmaak', en: 'Refillable cleaning' },
    hook: { nl: 'Duitsland groeit 14,5 procent per jaar', en: 'Germany grows 14.5 percent a year' },
    summary: {
      nl: 'Hervulbare en waterloze schoonmaakproducten groeien hard, omdat Europese regels rond verpakking vanaf augustus 2026 strenger worden.',
      en: 'Refillable and waterless cleaning products are growing fast, as European packaging rules tighten from August 2026.',
    },
    why: {
      nl: ['De markt groeit van 5,62 miljard dollar in 2025 naar 6,21 miljard in 2026.', 'Europese verpakkingsregels stimuleren hervulbare verpakkingen.', 'Duitsland groeit 14,5 procent per jaar.'],
      en: ['The market grows from USD 5.62 billion in 2025 to 6.21 billion in 2026.', 'European packaging rules push refillable packaging.', 'Germany grows 14.5 percent a year.'],
    },
    audience: {
      nl: 'Huishoudens die op verpakking willen besparen, en bedrijven met schoonmaakpersoneel.',
      en: 'Households looking to cut packaging, and businesses with cleaning staff.',
    },
    moneyNote: {
      nl: 'Dit is een markt met vaste herhaalaankopen, dus de omzet per klant is lager maar terugkerend. Reken op 20 tot 30 euro per klant per maand.',
      en: 'This is a market with repeat purchases, so revenue per customer is lower but recurring. Expect EUR 20 to 30 per customer per month.',
    },
    money: {
      nl: [
        {
          model: 'Eigen merk voor hervulbare schoonmaakmiddelen',
          difficulty: 'Hard',
          time: 'Enkele maanden',
          cost: 'EUR 1.000 - 3.000',
          stages: [
            { label: 'Maand 1', value: 'EUR 500 - 1.500' },
            { label: 'Na 6 maanden', value: 'EUR 3.000 - 8.000' },
            { label: 'Bovengrens', value: 'EUR 20.000+' },
          ],
          potential: 'Bij herhaalaankopen bouw je omzet op per klant.',
          tools: ['Shopify', 'Groothandel'],
          steps: [
            'Kies een klein assortiment van drie tot vijf producten.',
            'Zoek een producent voor tabletten of concentraten.',
            'Verkoop in een startpakket met een herbruikbare fles.',
            'Zet daarna een navulabonnement op.',
          ],
          source: 'tbrc_2026',
        },
      ],
      en: [
        {
          model: 'Your own refillable cleaning brand',
          difficulty: 'Hard',
          time: 'A few months',
          cost: 'EUR 1,000 - 3,000',
          stages: [
            { label: 'Month 1', value: 'EUR 500 - 1,500' },
            { label: 'After 6 months', value: 'EUR 3,000 - 8,000' },
            { label: 'Upper range', value: 'EUR 20,000+' },
          ],
          potential: 'Repeat purchases build revenue per customer.',
          tools: ['Shopify', 'Wholesale'],
          steps: [
            'Pick a small range of three to five products.',
            'Find a producer for tablets or concentrates.',
            'Sell a starter kit with a reusable bottle.',
            'Then set up a refill subscription.',
          ],
          source: 'tbrc_2026',
        },
      ],
    },
    risks: {
      nl: ['Vergunningen en regels rond chemische producten.', 'Opstartkosten zijn hoger dan bij diensten.', 'Grote merken zitten al in deze markt.'],
      en: ['Permits and rules around chemical products.', 'Startup costs are higher than for services.', 'Large brands are already in this market.'],
    },
  },

  'refurbished-inkopen': {
    score: 79,
    growth: '+42%',
    phaseKey: 'saturated',
    phase: { nl: 'Verzadigd', en: 'Saturated' },
    cat: 'E-commerce',
    exclusive: false,
    momentum: {
      nl: 'Groeit nog, maar steeds langzamer.',
      en: 'Still growing, but slower each month.',
    },
    name: { nl: 'Refurbished doorverkopen', en: 'Reselling refurbished' },
    hook: { nl: 'Brutomarge rond 38 procent', en: 'Gross margin around 38 percent' },
    summary: {
      nl: 'Gecertificeerde marktplaatsen voor refurbished elektronica groeien, omdat kopers premium kwaliteit willen tegen een lagere prijs.',
      en: 'Certified refurbished electronics marketplaces are growing, as buyers want premium quality at a lower price.',
    },
    why: {
      nl: ['Prijzen van nieuwe toestellen blijven hoog.', 'Duurzaamheid wordt een aankoopargument.', 'Garantie en keuring maken tweedehands betrouwbaar.'],
      en: ['Prices of new devices stay high.', 'Sustainability becomes a buying argument.', 'Warranty and grading make second-hand reliable.'],
    },
    audience: {
      nl: 'Prijsbewuste kopers, studenten, en bedrijven die apparatuur inkopen.',
      en: 'Price-conscious buyers, students, and businesses buying equipment.',
    },
    moneyNote: {
      nl: 'De verkoop van refurbished smartphones steeg 38 procent in 2025 en nog eens 39,4 procent in het eerste kwartaal van 2026. De gemiddelde inruilprijs in Europa is 189 euro.',
      en: 'Refurbished smartphone sales rose 38 percent in 2025 and another 39.4 percent in the first quarter of 2026. The average trade-in price in Europe is EUR 189.',
    },
    money: {
      nl: [
        {
          model: 'Inkopen en doorverkopen per categorie',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 200 - 500',
          stages: [
            { label: 'Maand 1', value: 'EUR 100 - 400' },
            { label: 'Na 6 maanden', value: 'EUR 800 - 2.500' },
            { label: 'Bovengrens', value: 'EUR 10.000+' },
          ],
          potential: 'Brutomarge ligt rond 38,8 procent.',
          tools: ['Marktplaats', 'Back Market', 'eBay'],
          steps: [
            'Kies een categorie, bijvoorbeeld laptops of telefoons.',
            'Koop in met garantie en test elk toestel.',
            'Maak duidelijke fotos en een eerlijke staatomschrijving.',
            'Verkoop met eigen garantie van drie maanden.',
          ],
          source: 'inside_retail_2026',
        },
      ],
      en: [
        {
          model: 'Buy and resell within one category',
          difficulty: 'Medium',
          time: 'A few weeks',
          cost: 'EUR 200 - 500',
          stages: [
            { label: 'Month 1', value: 'EUR 100 - 400' },
            { label: 'After 6 months', value: 'EUR 800 - 2,500' },
            { label: 'Upper range', value: 'EUR 10,000+' },
          ],
          potential: 'Gross margin sits around 38.8%.',
          tools: ['Marktplaats', 'Back Market', 'eBay'],
          steps: [
            'Pick one category, such as laptops or phones.',
            'Source with warranty and test every device.',
            'Take clear photos and describe condition honestly.',
            'Sell with your own three-month warranty.',
          ],
          source: 'inside_retail_2026',
        },
      ],
    },
    risks: {
      nl: ['Defecte toestellen zorgen voor kosten en klachten.', 'Concurrentie van grote platforms met lagere prijzen.', 'Regels rond garantie vragen administratie.'],
      en: ['Faulty devices create costs and complaints.', 'Competition from large platforms with lower prices.', 'Warranty rules require administration.'],
    },
  },

  'somatische-wellness': {
    score: 76,
    growth: '+64%',
    phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    cat: 'Wellness',
    exclusive: false,
    momentum: {
      nl: 'Vroeg en snel stijgend, nog weinig aanbod.',
      en: 'Early and rising fast, still little supply.',
    },
    name: { nl: 'Somatische wellness', en: 'Somatic wellness' },
    hook: { nl: 'EUR 60 tot 120 per sessie', en: 'EUR 60 to 120 per session' },
    summary: {
      nl: 'Consumenten keren zich af van biohacking en zoeken somatische en traditionele praktijken. Tegelijk zetten ze menselijke content op nummer een.',
      en: 'Consumers are turning away from biohacking towards somatic and traditional practices. At the same time they rank human content first.',
    },
    why: {
      nl: ['Somatische praktijken vervangen biohacking op sociale media.', 'Consumenten noemen menselijke content de belangrijkste prioriteit.', '61 procent ziet vaak AI-reclame en wantrouwt die.'],
      en: ['Somatic practices are replacing biohacking on social media.', 'Consumers call human content the top priority.', '61 percent often see AI ads and distrust them.'],
    },
    audience: {
      nl: 'Mensen tussen 25 en 45 die aan lichaamsbewustzijn werken, en therapeuten die online willen werken.',
      en: 'People aged 25 to 45 working on body awareness, and therapists wanting to work online.',
    },
    moneyNote: {
      nl: 'Menselijkheid maakt hier het verschil. Wie zelf op camera staat verslaat geautomatiseerde content, en dat maakt hogere prijzen mogelijk.',
      en: 'Humanity is the difference here. Someone who appears on camera beats automated content, which makes higher prices possible.',
    },
    money: {
      nl: [
        {
          model: 'Online begeleiding of cursus',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 50 - 200',
          stages: [
            { label: 'Maand 1', value: 'EUR 200 - 800' },
            { label: 'Na 6 maanden', value: 'EUR 1.500 - 4.000' },
            { label: 'Bovengrens', value: 'EUR 8.000+' },
          ],
          potential: 'Een sessie levert 60 tot 120 euro op. Een groepscursus met tien deelnemers is 500 euro per ronde.',
          tools: ['Zoom', 'Eigen website', 'Instagram'],
          steps: [
            'Kies een specifiek probleem dat je oplost.',
            'Maak tien korte videos waarin je uitlegt hoe je werkt.',
            'Verkoop eerst losse sessies, daarna een traject.',
            'Start pas met een groepscursus als je een wachtlijst hebt.',
          ],
          source: 'sprout_2026',
        },
      ],
      en: [
        {
          model: 'Online guidance or a course',
          difficulty: 'Medium',
          time: 'A few weeks',
          cost: 'EUR 50 - 200',
          stages: [
            { label: 'Month 1', value: 'EUR 200 - 800' },
            { label: 'After 6 months', value: 'EUR 1,500 - 4,000' },
            { label: 'Upper range', value: 'EUR 8,000+' },
          ],
          potential: 'A session brings EUR 60 to 120. A group course with ten participants is EUR 500 per round.',
          tools: ['Zoom', 'Own website', 'Instagram'],
          steps: [
            'Pick a specific problem you solve.',
            'Make ten short videos explaining how you work.',
            'Sell single sessions first, then a programme.',
            'Only start a group course once you have a waiting list.',
          ],
          source: 'sprout_2026',
        },
      ],
    },
    risks: {
      nl: ['Gezondheidsclaims zijn aan regels gebonden.', 'Je moet zelf zichtbaar durven zijn.', 'De markt is vol met niet-opgeleide aanbieders.'],
      en: ['Health claims are bound by rules.', 'You have to be visible yourself.', 'The market is full of untrained providers.'],
    },
  },
};

const ui = {
  nl: {
    back: 'Terug naar trends',
    score: 'Tasis Opportunity Score',
    growth: 'Groei',
    periode: 'in acht weken',
    phase: 'Fase',
    cost: 'Startkosten',
    time: 'Tijd tot eerste euro',
    why: 'Waarom deze kans nu werkt',
    audience: 'Voor wie',
    money: 'Hoe je hiermee geld verdient',
    moneyNote: 'Waar het geld vandaan komt',
    stages: 'Verdienpotentieel in de tijd',
    difficulty: 'Moeilijkheid',
    potential: 'Toelichting opbrengst',
    tools: 'Tools',
    steps: 'Stappenplan',
    source: 'Bron',
    risks: 'Risicos',
    cta: 'Bekijk abonnementen',
    ctaText: 'Dit is een premium kans. Met Pro zie je alle kansen zonder limiet.',
    estimate: 'Alle bedragen zijn schattingen in euro, geen garantie.',
    demo: 'Alle cijfers op deze pagina zijn demodata.',
  },
  en: {
    back: 'Back to trends',
    score: 'Tasis Opportunity Score',
    growth: 'Growth',
    periode: 'over eight weeks',
    phase: 'Phase',
    cost: 'Startup cost',
    time: 'Time to first euro',
    why: 'Why this opportunity works now',
    audience: 'Who it is for',
    money: 'How to make money with this',
    moneyNote: 'Where the money comes from',
    stages: 'Earning potential over time',
    difficulty: 'Difficulty',
    potential: 'What the payout means',
    tools: 'Tools',
    steps: 'Playbook',
    source: 'Source',
    risks: 'Risks',
    cta: 'View plans',
    ctaText: 'This is a premium opportunity. With Pro you see every opportunity without a limit.',
    estimate: 'All amounts are estimates in euro, not a guarantee.',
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
        <Link href="/trends" className="text-emerald-600 underline dark:text-emerald-400">
          {lang === 'nl' ? 'Terug naar trends' : 'Back to trends'}
        </Link>
        <p className="mt-6">
          {lang === 'nl' ? 'Deze kans bestaat niet.' : 'This opportunity does not exist.'}
        </p>
      </main>
    );
  }

  const t = ui[lang];
  const card =
    'rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none';
  const muted = 'text-slate-500 dark:text-slate-400';
  const label = 'text-xs font-semibold uppercase tracking-wide ' + muted;
  const badgeGold =
    'rounded border border-amber-500/50 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';
  const catClass =
    catLabel[trend.cat] || 'bg-slate-500/10 text-slate-700 dark:text-slate-300';
  const money = trend.money[lang][0];

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/trends"
          className="text-sm text-emerald-600 underline dark:text-emerald-400"
        >
          &larr; {t.back}
        </Link>
        <SaveButton
          nl={lang === 'nl'}
          trend={{
            slug,
            name: trend.name,
            hook: trend.hook,
            cat: trend.cat,
            score: trend.score,
            growth: trend.growth,
            exclusive: trend.exclusive,
          }}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span
          className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${catClass}`}
        >
          {trend.cat}
        </span>
        {trend.exclusive ? (
          <span className={badgeGold}>Pro</span>
        ) : (
          <span className={badgeGreen}>Free</span>
        )}
      </div>

      <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
        {trend.name[lang]}
      </h1>

      <p className="mt-3 text-lg font-semibold text-emerald-700 dark:text-emerald-400">
        {trend.hook[lang]}
      </p>

      <p className={`mt-4 ${muted}`}>{trend.summary[lang]}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-4">
        <div className={card}>
          <p className={label}>{t.score}</p>
          <p className={`mt-1 text-2xl font-bold ${scoreColor(trend.score)}`}>
            {trend.score}
            <span className={`ml-1 text-sm font-normal ${muted}`}>/100</span>
          </p>
        </div>
        <div className={card}>
          <p className={label}>{t.growth}</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {trend.growth}
          </p>
        </div>
        <div className={card}>
          <p className={label}>{t.cost}</p>
          <p className="mt-1 text-2xl font-bold">{money.cost}</p>
        </div>
        <div className={card}>
          <p className={label}>{t.time}</p>
          <p className="mt-1 text-2xl font-bold">{money.time}</p>
        </div>
      </div>

      <div className={card + ' mt-6'}>
        <PhaseBar
          phase={trend.phaseKey}
          momentum={trend.momentum[lang]}
          nl={lang === 'nl'}
        />
      </div>

      {trend.exclusive && (
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-500/60 bg-amber-500/10 p-5">
          <span className="text-amber-700 dark:text-amber-300">&#128274;</span>
          <p className="flex-1 text-sm">{t.ctaText}</p>
          <Link
            href="/pricing"
            className="rounded-lg border border-amber-500/60 px-4 py-2 text-sm font-semibold text-amber-700 dark:border-amber-400/60 dark:text-amber-300"
          >
            {t.cta}
          </Link>
        </div>
      )}

      <section className="mt-12">
        <h2 className="text-xl font-bold">{t.money}</h2>
        <p className={`mt-2 text-sm ${muted}`}>{t.estimate}</p>

        <div className="mt-5 rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-5">
          <p className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-300">
            {t.moneyNote}
          </p>
          <p className="mt-2 text-sm">{trend.moneyNote[lang]}</p>
        </div>

        <div className="mt-6">
          <p className={label}>{t.stages}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {money.stages.map((s: any, i: number) => (
              <div key={s.label} className={card}>
                <p className={label}>{s.label}</p>
                <p className="mt-1 font-bold">{s.value}</p>
                {i < money.stages.length - 1 && (
                  <span className={`mt-2 block text-xs ${muted}`}>&rarr;</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold">{money.model}</h3>

          <p className={`mt-4 ${label}`}>{t.potential}</p>
          <p className="mt-1 text-sm">{money.potential}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <p className={label}>{t.difficulty}</p>
              <p className="mt-1 font-medium">{money.difficulty}</p>
            </div>
            <div>
              <p className={label}>{t.time}</p>
              <p className="mt-1 font-medium">{money.time}</p>
            </div>
            <div>
              <p className={label}>{t.tools}</p>
              <p className="mt-1 font-medium">{money.tools.join(', ')}</p>
            </div>
          </div>

          <p className={`mt-8 ${label}`}>{t.steps}</p>
          <ol className="mt-4">
            {money.steps.map((s: string, i: number) => (
              <li key={s} className="relative flex gap-4 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  {i < money.steps.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-slate-300 dark:bg-slate-700" />
                  )}
                </div>
                <p className="pt-1 text-sm">{s}</p>
              </li>
            ))}
          </ol>

          {sources[money.source] && (
            <p className={`mt-6 text-xs ${muted}`}>
              {t.source}:{' '}
              <a
                className="text-emerald-600 underline dark:text-emerald-400"
                href={sources[money.source].url}
                target="_blank"
                rel="noreferrer"
              >
                {sources[money.source].label}
              </a>
            </p>
          )}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold">{t.why}</h2>
        <ul className="mt-4 space-y-3">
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
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-6">
          <div className="flex items-center gap-2">
            <span className="text-amber-600 dark:text-amber-400">&#9888;</span>
            <h2 className="text-lg font-bold">{t.risks}</h2>
          </div>
          <ul className="mt-4 space-y-3">
            {trend.risks[lang].map((r: string) => (
              <li key={r} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-amber-500" />
                <span className="text-sm">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className={`mt-12 text-sm ${muted}`}>{t.demo}</p>
    </main>
  );
}
