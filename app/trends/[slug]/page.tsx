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

const catLabel: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:text-violet-300',
  Duurzaamheid: 'bg-teal-500/10 text-teal-700 dark:text-teal-300',
  Wellness: 'bg-rose-500/10 text-rose-700 dark:text-rose-300',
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
  lengow_2026: {
    label: 'Lengow / Kalodata: TikTok Shop Europa (nov 2026)',
    url: 'https://blog.lengow.com/how-tiktok-shop-is-performing-in-poland-the-netherlands-and-europe-s-other-newer-markets',
  },
  medialabs_2026: {
    label: 'MediaLabs: TikTok Shop affiliate-commissies (dec 2026)',
    url: 'https://medialabs-co.com/blog/tiktok-shop-affiliate-commission-rates',
  },
  decision_pattern_2026: {
    label: 'The Decision Pattern: Europese tweedehands mode (2026)',
    url: 'https://thedecisionpattern.com/market/second-hand-fashion-europe',
  },
  messina_2026: {
    label: 'Messina Wholesale: inkomsten Britse verkoper (2026)',
    url: 'https://messinawholesale.com/blogs/news/vintage-reselling-business-real-income-expectations-2026',
  },
  tbrc_2026: {
    label: 'The Business Research Company: hervulbare schoonmaak (2026)',
    url: 'https://www.thebusinessresearchcompany.com/report/refillable-cleaning-products-market-report',
  },
  fmi_2026: {
    label: 'Future Market Insights: hervulbare huishoudreinigers (2026)',
    url: 'https://www.futuremarketinsights.com/reports/refillable-household-cleaners-market',
  },
  sprout_2026: {
    label: 'Sprout Social: sociale trends 2027 (dec 2026)',
    url: 'https://sproutsocial.com/insights/social-media-trends/',
  },
  vogue_2026: {
    label: 'Vogue: TikTok-trends van 2026 (dec 2026)',
    url: 'https://www.vogue.com/article/from-optimization-to-slopaganda-the-tiktok-trends-that-defined-2026',
  },
};

const trendData: Record<string, any> = {
  'gta-6-shorts': {
    score: 92,
    growth: '+148%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    cat: 'Creators',
    exclusive: true,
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
      nl: 'Shorts zelf betalen weinig: ongeveer 0,08 dollar per 1.000 views, en in gaming zelfs 0,02 tot 0,06 dollar. Het geld komt uit sponsoring, eigen producten en langere videos.',
      en: 'Shorts themselves pay little: about $0.08 per 1,000 views, and in gaming just $0.02 to $0.06. The money comes from sponsorship, your own products and longer videos.',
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
            'Advertenties alleen: EUR 120 - 860 per maand bij 100K tot 1M abonnees. Sponsoring verdient het meest.',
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
          levels:
            'EUR 0 - 200 in month 1 | EUR 500 - 2,500 after 6 months | EUR 10,000+ with multiple channels',
          potential:
            'Ads alone: EUR 120 - 860 per month at 100K to 1M subscribers. Sponsorship earns the most.',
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
    exclusive: true,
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
      nl: 'Bedrijven betalen per video, niet per maand, en de productiekosten met AI zijn laag. Een studio vraagt 200 tot 400 euro per video en 250 tot 1.190 euro per maand voor een contentpakket. Grotere bureaus rekenen 4.000 tot 21.500 euro per maand.',
      en: 'Businesses pay per video, not per month, and AI keeps production costs low. A studio charges EUR 200 to 400 per video and EUR 250 to 1,190 per month for a content pack. Larger agencies charge EUR 4,000 to 21,500 per month.',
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
            'Per video EUR 200 - 400. Maandretainer EUR 250 - 1.190. Grotere bureaus: EUR 4.000 - 21.500.',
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
          levels:
            'EUR 200 - 800 in month 1 | EUR 2,000 - 5,000 after 6 months | EUR 10,000+ with five regular clients',
          potential:
            'Per video EUR 200 - 400. Monthly retainer EUR 250 - 1,190. Larger agencies: EUR 4,000 - 21,500.',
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
  'tiktok-shop-europa': {
    score: 86,
    growth: '+76%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    cat: 'E-commerce',
    exclusive: true,
    name: {
      nl: 'Verkopen via TikTok Shop in Europa',
      en: 'Selling through TikTok Shop in Europe',
    },
    hook: {
      nl: 'Commissie van 9 tot 18 procent per verkoop',
      en: 'Commission of 9 to 18 percent per sale',
    },
    summary: {
      nl: 'TikTok Shop is in juni 2026 geopend in Nederland, Polen, Belgie en Oostenrijk. De omzet in deze nieuwe markten groeide met 76 procent in een maand, en affiliate-verkopers pakken een groot deel daarvan.',
      en: 'TikTok Shop opened in the Netherlands, Poland, Belgium and Austria in June 2026. Revenue in these new markets grew 76 percent in a month, and affiliate sellers take a large share of it.',
    },
    why: {
      nl: [
        'Zes nieuwe Europese markten samen goed voor 33,3 miljoen euro in 30 dagen.',
        'Nederland is met 8,0 miljoen euro de tweede markt, met 89 procent groei.',
        'Bijna 70 procent van de verkopen loopt via affiliate-creators.',
      ],
      en: [
        'Six new European markets together good for EUR 33.3 million in 30 days.',
        'The Netherlands is the second market at EUR 8.0 million, growing 89 percent.',
        'Almost 70 percent of sales run through affiliate creators.',
      ],
    },
    audience: {
      nl: 'Kleine webshops, creators met een publiek, en merken die een nieuw kanaal zoeken.',
      en: 'Small webshops, creators with an audience, and brands looking for a new channel.',
    },
    moneyNote: {
      nl: 'Affiliate-commissies lopen van 1 tot 80 procent, met een mediaan van 9 procent en driekwart van de omzet tussen 5 en 15 procent. Gezondheid zit het hoogst met 18 procent, huishoudelijke apparaten het laagst met 5 procent. Op een product van 30 euro is dat ongeveer 2,70 euro per verkoop.',
      en: 'Affiliate commissions run from 1 to 80 percent, with a median of 9 percent and three quarters of revenue between 5 and 15 percent. Health is highest at 18 percent, household appliances lowest at 5 percent. On a EUR 30 product that is about EUR 2.70 per sale.',
    },
    money: {
      nl: [
        {
          model: 'Affiliate-verkoper voor bestaande merken',
          difficulty: 'Easy',
          time: 'Enkele weken',
          cost: 'EUR 0',
          levels:
            'EUR 100 - 500 in maand 1 | EUR 1.000 - 3.000 na 6 maanden | EUR 10.000+ met meerdere producten',
          potential:
            'Commissie 9 tot 18 procent per verkoop. Bij 500 verkopen van 30 euro is dat ongeveer 1.350 euro.',
          tools: ['TikTok Shop', 'CapCut'],
          steps: [
            'Kies een categorie waar je zelf verstand van hebt.',
            'Vraag samples aan bij merken met hoge commissie.',
            'Publiceer dagelijks een video van 15 tot 30 seconden.',
            'Meet welke videos verkopen en maak daar meer van.',
          ],
          source: 'medialabs_2026',
        },
        {
          model: 'Eigen catalogus koppelen',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 100 - 500',
          levels:
            'EUR 300 - 1.000 in maand 1 | EUR 2.000 - 6.000 na 6 maanden | EUR 15.000+ met eigen voorraad',
          potential:
            'Je verkoopt zelf, dus je pakt de volle marge in plaats van alleen commissie.',
          tools: ['TikTok Shop', 'Shopify'],
          steps: [
            'Kies tien producten met een marge boven 40 procent.',
            'Koppel je catalogus aan TikTok Shop.',
            'Maak per product drie videos met een prijs- of dealhaak.',
            'Houd voorraad bij en herhaal wat verkoopt.',
          ],
          source: 'lengow_2026',
        },
      ],
      en: [
        {
          model: 'Affiliate seller for existing brands',
          difficulty: 'Easy',
          time: 'A few weeks',
          cost: 'EUR 0',
          levels:
            'EUR 100 - 500 in month 1 | EUR 1,000 - 3,000 after 6 months | EUR 10,000+ with several products',
          potential:
            'Commission 9 to 18 percent per sale. At 500 sales of EUR 30 that is about EUR 1,350.',
          tools: ['TikTok Shop', 'CapCut'],
          steps: [
            'Pick a category you know something about.',
            'Request samples from brands with high commission.',
            'Publish a 15 to 30 second video daily.',
            'Measure which videos sell and make more of those.',
          ],
          source: 'medialabs_2026',
        },
        {
          model: 'Connecting your own catalogue',
          difficulty: 'Medium',
          time: 'A few weeks',
          cost: 'EUR 100 - 500',
          levels:
            'EUR 300 - 1,000 in month 1 | EUR 2,000 - 6,000 after 6 months | EUR 15,000+ with own stock',
          potential:
            'You sell directly, so you take the full margin instead of only a commission.',
          tools: ['TikTok Shop', 'Shopify'],
          steps: [
            'Pick ten products with a margin above 40 percent.',
            'Connect your catalogue to TikTok Shop.',
            'Make three videos per product with a price or deal hook.',
            'Track stock and repeat what sells.',
          ],
          source: 'lengow_2026',
        },
      ],
    },
    risks: {
      nl: [
        'Commissies kunnen per maand veranderen.',
        'Retouren gaan van je commissie af.',
        'Vergunningen en btw-regels per land verschillen.',
      ],
      en: [
        'Commission rates can change each month.',
        'Returns are deducted from your commission.',
        'Permits and VAT rules differ per country.',
      ],
    },
  },
  'tweedehands-mode': {
    score: 84,
    growth: '+18%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    cat: 'Duurzaamheid',
    exclusive: true,
    name: {
      nl: 'Tweedehands mode inkopen en verkopen',
      en: 'Buying and selling pre-owned fashion',
    },
    hook: {
      nl: 'Britse verkoper: EUR 2.380 netto per maand',
      en: 'UK reseller: EUR 2,380 net per month',
    },
    summary: {
      nl: 'Tweedehands mode groeit sneller dan nieuwe kleding. De Europese markt is 17,3 miljard euro en groeit met 8,5 procent per jaar. Kopers combineren nieuwe en tweedehands kleding in hetzelfde aankoopproces.',
      en: 'Pre-owned fashion is growing faster than new clothing. The European market is EUR 17.3 billion and grows 8.5 percent a year. Buyers combine new and second-hand clothing in the same purchase journey.',
    },
    why: {
      nl: [
        'De Europese markt groeit naar 26 miljard euro in 2030.',
        'Jonge kopers zitten het sterkst in tweedehands, tot 91 procent in Frankrijk.',
        'Online groeit het hardst en pakt aandeel van offline.',
      ],
      en: [
        'The European market grows to EUR 26 billion by 2030.',
        'Young buyers are strongest in second-hand, up to 91 percent in France.',
        'Online grows fastest and takes share from offline.',
      ],
    },
    audience: {
      nl: 'Kopers onder 34 jaar, en verkopers die hun kast willen opruimen.',
      en: 'Buyers under 34, and sellers who want to clear out their wardrobe.',
    },
    moneyNote: {
      nl: 'Een Britse verkoper met 400 items, een gemiddelde prijs van 45 euro en 25 procent maandelijkse doorverkoop haalt ongeveer 4.500 euro omzet en 2.380 euro netto per maand. Een beginnende verkoper met 60 items verdient rond 490 euro netto, dus ongeveer 15 euro per uur. De sprong zit in de overstap naar groothandelinkoop.',
      en: 'A UK reseller with 400 items, an average price of EUR 45 and 25 percent monthly sell-through takes about EUR 4,500 in revenue and EUR 2,380 net per month. A starter with 60 items earns around EUR 490 net, about EUR 15 per hour. The jump comes from moving to wholesale sourcing.',
    },
    money: {
      nl: [
        {
          model: 'Inkopen bij groothandel en online verkopen',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 200 - 500',
          levels:
            'EUR 200 - 600 in maand 1 | EUR 1.000 - 2.500 na 6 maanden | EUR 4.500+ met 400 items online',
          potential:
            'Marge op tweedehands is hoog: inkoop is vaak een derde van de verkoopprijs. Platformkosten liggen rond 7 procent.',
          tools: ['Vinted', 'Depop', 'eBay'],
          steps: [
            'Kies een merk of stijl die snel verkoopt.',
            'Koop per partij in bij een groothandel of kringloop.',
            'Maak duidelijke fotos en meet elk kledingstuk.',
            'Verkoop op twee platforms tegelijk voor meer bereik.',
          ],
          source: 'messina_2026',
        },
        {
          model: 'Vintage webshop op eigen site',
          difficulty: 'Medium',
          time: 'Een maand of twee',
          cost: 'EUR 300 - 800',
          levels:
            'EUR 300 - 800 in maand 1 | EUR 1.500 - 4.000 na 6 maanden | EUR 6.000+ met eigen merk en vaste aanvoer',
          potential:
            'Op je eigen site betaal je geen platformcommissie, maar wel advertentiekosten om kopers te vinden.',
          tools: ['Shopify', 'Instagram'],
          steps: [
            'Kies een duidelijk thema, bijvoorbeeld workwear of denim.',
            'Fotografeer alles in dezelfde stijl.',
            'Bouw een volgersbasis op Instagram op.',
            'Verkoop via je eigen site en houd voorraad bij.',
          ],
          source: 'decision_pattern_2026',
        },
      ],
      en: [
        {
          model: 'Wholesale sourcing and selling online',
          difficulty: 'Medium',
          time: 'A few weeks',
          cost: 'EUR 200 - 500',
          levels:
            'EUR 200 - 600 in month 1 | EUR 1,000 - 2,500 after 6 months | EUR 4,500+ with 400 items listed',
          potential:
            'Margins on second-hand are high: sourcing is often a third of the sale price. Platform fees sit around 7 percent.',
          tools: ['Vinted', 'Depop', 'eBay'],
          steps: [
            'Pick a brand or style that sells fast.',
            'Buy in batches from a wholesaler or charity shop.',
            'Take clear photos and measure every garment.',
            'Sell on two platforms at once for more reach.',
          ],
          source: 'messina_2026',
        },
        {
          model: 'Vintage webshop on your own site',
          difficulty: 'Medium',
          time: 'A month or two',
          cost: 'EUR 300 - 800',
          levels:
            'EUR 300 - 800 in month 1 | EUR 1,500 - 4,000 after 6 months | EUR 6,000+ with own brand and steady supply',
          potential:
            'On your own site you pay no platform commission, but you pay for ads to find buyers.',
          tools: ['Shopify', 'Instagram'],
          steps: [
            'Pick a clear theme, such as workwear or denim.',
            'Photograph everything in the same style.',
            'Build a following on Instagram.',
            'Sell through your own site and track stock.',
          ],
          source: 'decision_pattern_2026',
        },
      ],
    },
    risks: {
      nl: [
        'Onverkochte voorraad kost geld en ruimte.',
        'Fotos en verzending kosten veel tijd.',
        'Kleding kan beschadigd aankomen, dus controleer bij inkoop.',
      ],
      en: [
        'Unsold stock costs money and space.',
        'Photos and shipping take a lot of time.',
        'Items may arrive damaged, so check when sourcing.',
      ],
    },
  },
  'hervulbare-schoonmaak': {
    score: 81,
    growth: '+10,4%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    cat: 'Duurzaamheid',
    exclusive: false,
    name: {
      nl: 'Hervulbare schoonmaakproducten verkopen',
      en: 'Selling refillable cleaning products',
    },
    hook: {
      nl: 'Duitsland groeit 14,5 procent per jaar',
      en: 'Germany growing 14.5 percent a year',
    },
    summary: {
      nl: 'Hervulbare en waterloze schoonmaakproducten groeien hard, omdat Europese regels rond verpakking vanaf augustus 2026 strenger worden. Online is met 41 procent het grootste verkoopkanaal.',
      en: 'Refillable and waterless cleaning products are growing fast, as European packaging rules tighten from August 2026. Online is the largest sales channel at 41 percent.',
    },
    why: {
      nl: [
        'De markt groeit van 5,62 miljard dollar in 2025 naar 6,21 miljard in 2026.',
        'Europese verpakkingsregels vanaf augustus 2026 stimuleren hervulbare verpakkingen.',
        'Duitsland is met 10 procent de grootste Europese markt en groeit 14,5 procent per jaar.',
      ],
      en: [
        'The market grows from USD 5.62 billion in 2025 to 6.21 billion in 2026.',
        'European packaging rules from August 2026 push refillable packaging.',
        'Germany is the largest European market at 10 percent and grows 14.5 percent a year.',
      ],
    },
    audience: {
      nl: 'Huishoudens die op verpakking willen besparen, en bedrijven met schoonmaakpersoneel.',
      en: 'Households looking to cut packaging, and businesses with cleaning staff.',
    },
    moneyNote: {
      nl: 'Dit is een markt met vaste herhaalaankopen, dus de omzet per klant is lager maar terugkerend. Kao in Japan haalt 80 procent van zijn omzet uit navullingen en herbruikbare flessen. De marge op waterloze tabletten is hoger dan op vloeibare navullingen, omdat er geen water wordt vervoerd.',
      en: 'This is a market with repeat purchases, so revenue per customer is lower but recurring. Kao in Japan takes 80 percent of its revenue from refills and reusable bottles. Margins on waterless tablets are higher than on liquid refills, because no water is shipped.',
    },
    money: {
      nl: [
        {
          model: 'Eigen merk voor hervulbare schoonmaakmiddelen',
          difficulty: 'Hard',
          time: 'Enkele maanden',
          cost: 'EUR 1.000 - 3.000',
          levels:
            'EUR 500 - 1.500 in maand 1 | EUR 3.000 - 8.000 na 6 maanden | EUR 20.000+ met abonnementen',
          potential:
            'Bij herhaalaankopen bouw je omzet op per klant. Reken op 20 tot 30 euro per klant per maand.',
          tools: ['Shopify', 'Sterk merk', 'Groothandel'],
          steps: [
            'Kies een klein assortiment van drie tot vijf producten.',
            'Zoek een producent voor tabletten of concentraten.',
            'Verkoop in een startpakket met een herbruikbare fles.',
            'Zet daarna een navulabonnement op.',
          ],
          source: 'tbrc_2026',
        },
        {
          model: 'Hervulstation of navulservice in je eigen omgeving',
          difficulty: 'Hard',
          time: 'Enkele maanden',
          cost: 'EUR 2.000 - 5.000',
          levels:
            'EUR 500 - 1.500 in maand 1 | EUR 2.500 - 6.000 na 6 maanden | EUR 15.000+ met meerdere locaties',
          potential:
            'Lokale dienstverlening met vaste klanten, dus minder advertentiekosten dan online.',
          tools: ['Lokale samenwerking', 'Voorraad navulling'],
          steps: [
            'Zoek een locatie met veel voetverkeer, of werk samen met een winkel.',
            'Zet een navulstation neer met een paar geuren.',
            'Laat klanten hun eigen fles meenemen.',
            'Verkoop ook een startpakket aan nieuwe klanten.',
          ],
          source: 'fmi_2026',
        },
      ],
      en: [
        {
          model: 'Your own refillable cleaning brand',
          difficulty: 'Hard',
          time: 'A few months',
          cost: 'EUR 1,000 - 3,000',
          levels:
            'EUR 500 - 1,500 in month 1 | EUR 3,000 - 8,000 after 6 months | EUR 20,000+ with subscriptions',
          potential:
            'Repeat purchases build revenue per customer. Expect EUR 20 to 30 per customer per month.',
          tools: ['Shopify', 'Strong brand', 'Wholesale'],
          steps: [
            'Pick a small range of three to five products.',
            'Find a producer for tablets or concentrates.',
            'Sell a starter kit with a reusable bottle.',
            'Then set up a refill subscription.',
          ],
          source: 'tbrc_2026',
        },
        {
          model: 'Refill station or refill service locally',
          difficulty: 'Hard',
          time: 'A few months',
          cost: 'EUR 2,000 - 5,000',
          levels:
            'EUR 500 - 1,500 in month 1 | EUR 2,500 - 6,000 after 6 months | EUR 15,000+ with several locations',
          potential:
            'Local service with regular customers, so lower ad costs than online.',
          tools: ['Local partnership', 'Refill stock'],
          steps: [
            'Find a location with foot traffic, or partner with a shop.',
            'Set up a refill station with a few scents.',
            'Let customers bring their own bottle.',
            'Also sell a starter kit to new customers.',
          ],
          source: 'fmi_2026',
        },
      ],
    },
    risks: {
      nl: [
        'Vergunningen en regels rond chemische producten.',
        'Opstartkosten zijn hoger dan bij diensten.',
        'Grote merken zoals Unilever en Henkel zitten al in deze markt.',
      ],
      en: [
        'Permits and rules around chemical products.',
        'Startup costs are higher than for services.',
        'Large brands such as Unilever and Henkel are already in this market.',
      ],
    },
  },
  'refurbished-inkopen': {
    score: 79,
    growth: '+42%',
    phase: { nl: 'Bekend', en: 'Known' },
    cat: 'E-commerce',
    exclusive: false,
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
      nl: 'De verkoop van refurbished smartphones steeg 38 procent in 2025 en nog eens 39,4 procent in het eerste kwartaal van 2026. De gemiddelde inruilprijs van een smartphone in Europa is 189 euro, en 54 procent van de verkopen zit tussen 200 en 400 euro.',
      en: 'Refurbished smartphone sales rose 38 percent in 2025 and another 39.4 percent in the first quarter of 2026. The average trade-in price of a smartphone in Europe is EUR 189, and 54 percent of sales sit between EUR 200 and 400.',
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
  },
  'somatische-wellness': {
    score: 76,
    growth: '+64%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    cat: 'Wellness',
    exclusive: false,
    name: {
      nl: 'Somatische en traditionele wellness verkopen',
      en: 'Selling somatic and traditional wellness',
    },
    hook: {
      nl: 'Menselijke content verslaat AI-content',
      en: 'Human content beats AI content',
    },
    summary: {
      nl: 'Consumenten keren zich af van biohacking en zoeken somatische en traditionele praktijken. Tegelijk zetten ze menselijke content op nummer een, en ziet 61 procent vaak AI-reclame die ze wantrouwen.',
      en: 'Consumers are turning away from biohacking towards somatic and traditional practices. At the same time they rank human content first, and 61 percent often see AI ads they distrust.',
    },
    why: {
      nl: [
        'Somatische en traditionele praktijken vervangen biohacking op sociale media.',
        'Consumenten noemen menselijke content de belangrijkste prioriteit voor merken.',
        '61 procent ziet vaak AI-reclame en wantrouwt die.',
      ],
      en: [
        'Somatic and traditional practices are replacing biohacking on social media.',
        'Consumers call human content the top priority for brands.',
        '61 percent often see AI ads and distrust them.',
      ],
    },
    audience: {
      nl: 'Mensen tussen 25 en 45 die aan lichaamsbewustzijn werken, en therapeuten die online willen werken.',
      en: 'People aged 25 to 45 working on body awareness, and therapists wanting to work online.',
    },
    moneyNote: {
      nl: 'De trend is hier dat menselijkheid het verschil maakt. Wie zelf op camera staat en een echte praktijk laat zien, verslaat geautomatiseerde content. Dat betekent minder volume en meer persoonlijkheid, en dat is precies waar hogere prijzen mogelijk zijn.',
      en: 'The trend here is that humanity is the difference. Someone who appears on camera themselves and shows real practice beats automated content. That means less volume and more personality, which is exactly where higher prices become possible.',
    },
    money: {
      nl: [
        {
          model: 'Online begeleiding of cursus',
          difficulty: 'Medium',
          time: 'Enkele weken',
          cost: 'EUR 50 - 200',
          levels:
            'EUR 200 - 800 in maand 1 | EUR 1.500 - 4.000 na 6 maanden | EUR 8.000+ met groepssessies',
          potential:
            'Een individuele sessie levert 60 tot 120 euro op. Een groepscursus met tien deelnemers van 50 euro is 500 euro per ronde.',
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
          levels:
            'EUR 200 - 800 in month 1 | EUR 1,500 - 4,000 after 6 months | EUR 8,000+ with group sessions',
          potential:
            'A single session brings EUR 60 to 120. A group course with ten participants at EUR 50 is EUR 500 per round.',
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
      nl: [
        'Gezondheidsclaims zijn aan regels gebonden.',
        'Je moet zelf zichtbaar durven zijn, dat is niet voor iedereen weggelegd.',
        'De markt is vol met niet-opgeleide aanbieders.',
      ],
      en: [
        'Health claims are bound by rules.',
        'You have to be visible yourself, which is not for everyone.',
        'The market is full of untrained providers.',
      ],
    },
  },
};

const ui = {
  nl: {
    back: 'Terug naar trends',
    score: 'Trendscore',
    growth: 'Groei',
    periode: 'in acht weken',
    phase: 'Fase',
    why: 'Waarom deze kans nu werkt',
    audience: 'Voor wie',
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
    cta: 'Bekijk abonnementen',
    ctaText: 'Dit is een premium kans. Met Pro zie je alle kansen zonder limiet.',
    estimate: 'Alle bedragen zijn schattingen, geen garantie.',
    demo: 'Alle cijfers op deze pagina zijn demodata.',
  },
  en: {
    back: 'Back to trends',
    score: 'Trend score',
    growth: 'Growth',
    periode: 'over eight weeks',
    phase: 'Phase',
    why: 'Why this opportunity works now',
    audience: 'Who it is for',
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
    cta: 'View plans',
    ctaText: 'This is a premium opportunity. With Pro you see every opportunity without a limit.',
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
        <Link
          href="/trends"
          className="text-emerald-600 underline dark:text-emerald-400"
        >
          {lang === 'nl' ? 'Terug naar trends' : 'Back to trends'}
        </Link>
        <p className="mt-6">
          {lang === 'nl'
            ? 'Deze kans bestaat niet.'
            : 'This opportunity does not exist.'}
        </p>
      </main>
    );
  }

  const t = ui[lang];
  const card =
    'rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';
  const muted = 'text-slate-500 dark:text-slate-400';
  const label = 'text-xs font-semibold uppercase tracking-wide ' + muted;
  const badgeGold =
    'rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';
  const catClass =
    catLabel[trend.cat] || 'bg-slate-500/10 text-slate-700 dark:text-slate-300';

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/trends"
        className="text-sm text-emerald-600 underline dark:text-emerald-400"
      >
        &larr; {t.back}
      </Link>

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

      <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
        {trend.name[lang]}
      </h1>

      <p className="mt-3 text-lg font-semibold text-emerald-700 dark:text-emerald-400">
        {trend.hook[lang]}
      </p>

      <p className={`mt-4 ${muted}`}>{trend.summary[lang]}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className={card}>
          <p className={label}>{t.score}</p>
          <p className={`mt-1 text-3xl font-bold ${scoreColor(trend.score)}`}>
            {trend.score}
            <span className={`ml-1 text-base font-normal ${muted}`}>/100</span>
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className={`h-1.5 rounded-full ${scoreBar(trend.score)}`}
              style={{ width: `${trend.score}%` }}
            />
          </div>
        </div>

        <div className={card}>
          <p className={label}>{t.growth}</p>
          <p className="mt-1 text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            {trend.growth}
          </p>
          <p className={`mt-3 text-xs ${muted}`}>{t.periode}</p>
        </div>

        <div className={card}>
          <p className={label}>{t.phase}</p>
          <p className={`mt-1 text-xl font-bold ${phaseColor(trend.phase.en)}`}>
            {trend.phase[lang]}
          </p>
        </div>
      </div>

      {trend.exclusive && (
        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-amber-500/60 bg-amber-500/10 p-5">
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
        <h2 className="text-xl font-bold">{t.money}</h2>
        <p className={`mt-2 text-sm ${muted}`}>{t.estimate}</p>

        <div className="mt-5 rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-5">
          <p className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-300">
            {t.moneyNote}
          </p>
          <p className="mt-2 text-sm">{trend.moneyNote[lang]}</p>
        </div>

        <div className="mt-6 space-y-6">
          {trend.money[lang].map((m: any) => (
            <div key={m.model} className={card}>
              <h3 className="text-lg font-semibold">{m.model}</h3>

              <div className="mt-5 rounded-lg bg-slate-100 p-4 dark:bg-slate-800">
                <p className={label}>{t.levels}</p>
                <p className="mt-2 font-medium">{m.levels}</p>
              </div>

              <p className={`mt-5 ${label}`}>{t.potential}</p>
              <p className="mt-1 text-sm">{m.potential}</p>

              <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                <div>
                  <dt className={label}>{t.difficulty}</dt>
                  <dd className="mt-1 font-medium">{m.difficulty}</dd>
                </div>
                <div>
                  <dt className={label}>{t.time}</dt>
                  <dd className="mt-1 font-medium">{m.time}</dd>
                </div>
                <div>
                  <dt className={label}>{t.cost}</dt>
                  <dd className="mt-1 font-medium">{m.cost}</dd>
                </div>
              </dl>

              <p className={`mt-5 ${label}`}>{t.tools}</p>
              <p className="mt-1 text-sm">{m.tools.join(', ')}</p>

              <p className={`mt-5 ${label}`}>{t.steps}</p>
              <ol className="mt-3 space-y-3">
                {m.steps.map((s: string, i: number) => (
                  <li key={s} className="flex gap-3">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      {i + 1}
                    </span>
                    <span className="text-sm">{s}</span>
                  </li>
                ))}
              </ol>

              {sources[m.source] && (
                <p className={`mt-5 text-xs ${muted}`}>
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
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/5 p-6">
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
