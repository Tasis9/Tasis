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
  yt_short_workflow_2026: {
    label: 'ShortStack: workflow voor korte video (okt 2026)',
    url: 'https://shortstack.tools/guides/short-form-video-workflow',
  },
  yt_monetization_2026: {
    label: 'YouTube Help: voorwaarden voor uitbetaling (dec 2026)',
    url: 'https://support.google.com/youtube/answer/72851',
  },
  yt_sponsor_2026: {
    label: 'Sponsorbloom: sponsortarieven per kanaalgrootte (nov 2026)',
    url: 'https://sponsorbloom.com/guides/youtube-sponsorship-rates',
  },
  spain_ai_2026: {
    label: 'SpainAI prijsmonitor, 30 bureaus (dec 2026)',
    url: 'https://www.spainai.studio/observatorio-precios-video-ia',
  },
  hokai_stack_2026: {
    label: 'Hokai: AI-video gereedschapslijst (2026)',
    url: 'https://hokai.io/guides/how-to-create-ai-video-and-visual-content-without-a-production-team',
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
  fluf_tools_2026: {
    label: 'FLUF: gereedschap van tweedehands verkopers (nov 2026)',
    url: 'https://fluf.io/guides/reseller-apps',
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
    barrier: {
      nl: 'YouTube betaalt pas uit vanaf duizend abonnees en tien miljoen Shorts-views in negentig dagen, of vierduizend kijkuren in een jaar. Dat duurt bij dagelijkse Shorts vaak maanden. Sponsoring en eigen producten kunnen eerder geld opleveren.',
      en: 'YouTube only pays out from a thousand subscribers and ten million Shorts views in ninety days, or four thousand watch hours in a year. With daily Shorts that often takes months. Sponsorship and your own products can pay sooner.',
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
      nl: 'Shorts zelf betalen weinig: ongeveer 0,04 tot 0,06 euro per 1.000 views in Europa. Het geld komt uit sponsoring, eigen producten en langere videos. Een kanaal met 10.000 tot 50.000 abonnees vraagt voor een sponsorbijdrage ongeveer 80 tot 160 euro; boven 100.000 abonnees loopt dat op tot 400 tot 800 euro.',
      en: 'Shorts themselves pay little: about EUR 0.04 to 0.06 per 1,000 views in Europe. The money comes from sponsorship, your own products and longer videos. A channel with 10,000 to 50,000 subscribers charges about EUR 80 to 160 for a sponsor segment; above 100,000 subscribers that rises to EUR 400 to 800.',
    },
    tools: {
      nl: [
        { job: 'Filmen', name: 'Camera van je telefoon of Blackmagic Camera', price: 'gratis' },
        { job: 'Montage', name: 'CapCut, Edits of YouTube Create', price: 'gratis tot EUR 20 per maand' },
        { job: 'Ondertitels', name: 'CapCut automatisch of Submagic', price: 'gratis tot EUR 19 per maand' },
        { job: 'Geluid en trending audio', name: 'TikTok Creative Center en CapCut', price: 'gratis' },
        { job: 'Onderzoek', name: 'vidIQ voor zoekwoorden en concurrentie', price: 'vanaf EUR 15 per maand' },
        { job: 'Omslagbeeld', name: 'Canva', price: 'gratis tot EUR 12 per maand' },
      ],
      en: [
        { job: 'Filming', name: 'Your phone camera or Blackmagic Camera', price: 'free' },
        { job: 'Editing', name: 'CapCut, Edits or YouTube Create', price: 'free to EUR 20 per month' },
        { job: 'Captions', name: 'CapCut auto captions or Submagic', price: 'free to EUR 19 per month' },
        { job: 'Sound and trending audio', name: 'TikTok Creative Center and CapCut', price: 'free' },
        { job: 'Research', name: 'vidIQ for keywords and competition', price: 'from EUR 15 per month' },
        { job: 'Thumbnail', name: 'Canva', price: 'free to EUR 12 per month' },
      ],
    },
    money: {
      nl: [
        {
          model: 'YouTube Shorts-kanaal',
          difficulty: 'Easy',
          time: 'Maanden tot uitbetaling, sponsoring kan eerder',
          cost: 'EUR 0 tot 20 per maand',
          stages: [
            { label: 'Maand 1 - 3', value: 'EUR 0', note: 'opbouwen, nog geen inkomsten' },
            { label: 'Maand 4 - 9', value: 'EUR 80 - 800', note: 'eerste sponsorbijdragen' },
            { label: 'Na een jaar', value: 'EUR 500 - 2.500', note: 'kanaal en deals lopen' },
          ],
          potential:
            'Advertenties alleen: EUR 40 tot 60 per miljoen views. Sponsoring bij 10K tot 50K abonnees: EUR 80 tot 160 per bijdrage. Bij 100K tot 500K: EUR 400 tot 800.',
          steps: [
            'Kies één vaste vorm: 30 seconden gameplay met de sterkste seconde vooraan, geen begroeting.',
            'Zoek elke maandag vijf trending geluiden in TikTok Creative Center en plan ze voor de week.',
            'Monteer met CapCut, zet ondertitels aan en houd tekst binnen het veilige gebied van 820 bij 1260 pixels.',
            'Publiceer dagelijks twee Shorts, minimaal drie maanden, ook als het traag gaat.',
            'Zet vanaf duizend abonnees een mediakaart met je mailadres in je kanaal en benader zelf game-merken.',
          ],
          source: 'yt_short_workflow_2026',
          source2: 'yt_monetization_2026',
          source3: 'yt_sponsor_2026',
        },
      ],
      en: [
        {
          model: 'YouTube Shorts channel',
          difficulty: 'Easy',
          time: 'Months before payout, sponsorship can come sooner',
          cost: 'EUR 0 to 20 per month',
          stages: [
            { label: 'Month 1 - 3', value: 'EUR 0', note: 'building, no income yet' },
            { label: 'Month 4 - 9', value: 'EUR 80 - 800', note: 'first sponsor deals' },
            { label: 'After a year', value: 'EUR 500 - 2,500', note: 'channel and deals running' },
          ],
          potential:
            'Ads alone: EUR 40 to 60 per million views. Sponsorship at 10K to 50K subscribers: EUR 80 to 160 per segment. At 100K to 500K: EUR 400 to 800.',
          steps: [
            'Pick one fixed format: 30 seconds of gameplay with the strongest second first, no greeting.',
            'Every Monday, find five trending sounds in TikTok Creative Center and plan them for the week.',
            'Edit in CapCut, turn on captions and keep text inside the 820 by 1260 pixel safe zone.',
            'Publish two Shorts daily for at least three months, even when it is slow.',
            'Add a media card with your email once you pass a thousand subscribers, and approach game brands yourself.',
          ],
          source: 'yt_short_workflow_2026',
          source2: 'yt_monetization_2026',
          source3: 'yt_sponsor_2026',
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
    barrier: {
      nl: 'Je eerste klant betaalt pas als je hem laat zien dat je het kunt. Reken op twee tot vier weken tot je eerste betaalde video, en dat alleen als je actief bedrijven benadert.',
      en: 'Your first client only pays once you show them you can do it. Expect two to four weeks to your first paid video, and only if you actively approach businesses.',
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
      nl: 'Bedrijven betalen per video, niet per maand. Een studio vraagt 200 tot 400 euro per video en 250 tot 1.190 euro per maand voor een contentpakket. Grotere bureaus rekenen 4.000 tot 21.500 euro per maand.',
      en: 'Businesses pay per video, not per month. A studio charges EUR 200 to 400 per video and EUR 250 to 1,190 per month for a content pack. Larger agencies charge EUR 4,000 to 21,500 per month.',
    },
    tools: {
      nl: [
        { job: 'Script en haak', name: 'Claude of ChatGPT', price: 'gratis tot EUR 20 per maand' },
        { job: 'Avatar of presentator', name: 'HeyGen of Synthesia', price: 'vanaf EUR 29 per maand' },
        { job: 'Stem', name: 'ElevenLabs', price: 'vanaf EUR 6 per maand' },
        { job: 'Beeld genereren', name: 'Runway of Kling', price: 'vanaf EUR 12 per maand' },
        { job: 'Montage en ondertitels', name: 'CapCut of Submagic', price: 'gratis tot EUR 19 per maand' },
        { job: 'Opmaak en omslag', name: 'Canva', price: 'gratis tot EUR 12 per maand' },
      ],
      en: [
        { job: 'Script and hook', name: 'Claude or ChatGPT', price: 'free to EUR 20 per month' },
        { job: 'Avatar or presenter', name: 'HeyGen or Synthesia', price: 'from EUR 29 per month' },
        { job: 'Voice', name: 'ElevenLabs', price: 'from EUR 6 per month' },
        { job: 'Generating footage', name: 'Runway or Kling', price: 'from EUR 12 per month' },
        { job: 'Editing and captions', name: 'CapCut or Submagic', price: 'free to EUR 19 per month' },
        { job: 'Layout and thumbnail', name: 'Canva', price: 'free to EUR 12 per month' },
      ],
    },
    money: {
      nl: [
        {
          model: 'AI-video als dienst voor lokale bedrijven',
          difficulty: 'Medium',
          time: 'Twee tot vier weken tot eerste betaling',
          cost: 'EUR 60 tot 100 per maand aan tools',
          stages: [
            { label: 'Maand 1', value: 'EUR 200 - 800', note: 'eerste losse klanten' },
            { label: 'Maand 2 - 6', value: 'EUR 800 - 2.500', note: 'terugkerende klanten' },
            { label: 'Na een jaar', value: 'EUR 5.000 - 10.000', note: 'vaste pakketten' },
          ],
          potential: 'Per video EUR 200 - 400. Maandretainer EUR 250 - 1.190. Grotere bureaus: EUR 4.000 - 21.500.',
          steps: [
            'Kies één branche en maak voor drie bedrijven daarin een voorbeeldvideo, onbetaald.',
            'Schrijf per video vijf haken van maximaal acht woorden en test welke het beste werkt.',
            'Lever de eerste opdracht binnen een week en vraag om een korte review.',
            'Bied de tevreden klant een maandpakket van twaalf videos aan in plaats van losse opdrachten.',
            'Reken 200 tot 400 euro per video en houd je gereedschapskosten onder de honderd euro per maand.',
          ],
          source: 'spain_ai_2026',
          source2: 'hokai_stack_2026',
        },
      ],
      en: [
        {
          model: 'AI video as a service for local businesses',
          difficulty: 'Medium',
          time: 'Two to four weeks to first payment',
          cost: 'EUR 60 to 100 per month in tools',
          stages: [
            { label: 'Month 1', value: 'EUR 200 - 800', note: 'first single clients' },
            { label: 'Month 2 - 6', value: 'EUR 800 - 2,500', note: 'returning clients' },
            { label: 'After a year', value: 'EUR 5,000 - 10,000', note: 'fixed packages' },
          ],
          potential: 'Per video EUR 200 - 400. Monthly retainer EUR 250 - 1,190. Larger agencies: EUR 4,000 - 21,500.',
          steps: [
            'Pick one sector and make a sample video for three businesses in it, unpaid.',
            'Write five hooks of at most eight words per video and test which works best.',
            'Deliver the first job within a week and ask for a short review.',
            'Offer the happy client a monthly pack of twelve videos instead of single jobs.',
            'Charge EUR 200 to 400 per video and keep your tool costs under a hundred a month.',
          ],
          source: 'spain_ai_2026',
          source2: 'hokai_stack_2026',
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
    barrier: {
      nl: 'Commissie wordt pas uitbetaald als de bestelling is geleverd en de retourtermijn voorbij is. Je hebt ook een minimale volgersbasis nodig voor het affiliate-programma, dus je eerste geld komt niet meteen.',
      en: 'Commission is only paid once the order is delivered and the return window has passed. You also need a minimum follower base for the affiliate programme, so your first money does not arrive immediately.',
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
      nl: 'Affiliate-commissies lopen van 1 tot 80 procent, met een mediaan van 9 procent. Op een product van 30 euro is dat ongeveer 2,70 euro per verkoop. Je hebt dus veel verkopen nodig voor een serieus bedrag, en retouren gaan van je commissie af.',
      en: 'Affiliate commissions run from 1 to 80 percent, with a median of 9 percent. On a EUR 30 product that is about EUR 2.70 per sale. You need many sales for a serious amount, and returns are deducted from your commission.',
    },
    tools: {
      nl: [
        { job: 'Verkopen', name: 'TikTok Shop Seller Center', price: 'gratis' },
        { job: 'Video maken', name: 'CapCut of de ingebouwde editor', price: 'gratis tot EUR 20 per maand' },
        { job: 'Trends en geluid vinden', name: 'TikTok Creative Center', price: 'gratis' },
        { job: 'Productfotos', name: 'Photoroom of Snapseed', price: 'gratis tot EUR 13 per maand' },
        { job: 'Voorraad en cijfers', name: 'Spreadsheet of Kalodata voor marktdata', price: 'gratis tot EUR 30 per maand' },
      ],
      en: [
        { job: 'Selling', name: 'TikTok Shop Seller Center', price: 'free' },
        { job: 'Making videos', name: 'CapCut or the built-in editor', price: 'free to EUR 20 per month' },
        { job: 'Finding trends and sounds', name: 'TikTok Creative Center', price: 'free' },
        { job: 'Product photos', name: 'Photoroom or Snapseed', price: 'free to EUR 13 per month' },
        { job: 'Stock and numbers', name: 'A spreadsheet, or Kalodata for market data', price: 'free to EUR 30 per month' },
      ],
    },
    money: {
      nl: [
        {
          model: 'Affiliate-verkoper voor bestaande merken',
          difficulty: 'Easy',
          time: 'Vier tot acht weken tot eerste uitbetaling',
          cost: 'EUR 0 tot 20 per maand',
          stages: [
            { label: 'Maand 1 - 2', value: 'EUR 0 - 200', note: 'opbouwen en eerste verkopen' },
            { label: 'Maand 3 - 6', value: 'EUR 300 - 1.500', note: 'videos die blijven verkopen' },
            { label: 'Na een jaar', value: 'EUR 2.000 - 10.000', note: 'meerdere producten' },
          ],
          potential: 'Commissie 9 tot 18 procent per verkoop. Op een product van 30 euro ongeveer 2,70 euro.',
          steps: [
            'Kies één categorie waarin je zelf iets kunt uitleggen, bijvoorbeeld keuken of verzorging.',
            'Zoek in TikTok Shop Seller Center producten met een commissie boven de tien procent.',
            'Vraag samples aan en publiceer dagelijks een video van 15 tot 30 seconden.',
            'Begin elke video met de prijs of de deal in beeld, dat verkoopt aantoonbaar beter.',
            'Kijk na twee weken welke videos verkopen en maak daar vijf varianten van.',
          ],
          source: 'medialabs_2026',
          source2: 'lengow_2026',
        },
      ],
      en: [
        {
          model: 'Affiliate seller for existing brands',
          difficulty: 'Easy',
          time: 'Four to eight weeks to first payout',
          cost: 'EUR 0 to 20 per month',
          stages: [
            { label: 'Month 1 - 2', value: 'EUR 0 - 200', note: 'building and first sales' },
            { label: 'Month 3 - 6', value: 'EUR 300 - 1,500', note: 'videos that keep selling' },
            { label: 'After a year', value: 'EUR 2,000 - 10,000', note: 'several products' },
          ],
          potential: 'Commission 9 to 18 percent per sale. On a EUR 30 product about EUR 2.70.',
          steps: [
            'Pick one category you can explain yourself, such as kitchen or personal care.',
            'Find products with commission above ten percent in TikTok Shop Seller Center.',
            'Request samples and publish a 15 to 30 second video daily.',
            'Open every video with the price or the deal on screen, which measurably sells better.',
            'After two weeks, see which videos sell and make five variations of those.',
          ],
          source: 'medialabs_2026',
          source2: 'lengow_2026',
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
    barrier: {
      nl: 'De eerste weken gaan op aan inkopen, fotograferen en online zetten. Je eerste verkoop kan binnen een week komen, maar pas bij voldoende voorraad wordt het een vast bedrag per maand.',
      en: 'The first weeks go into sourcing, photographing and listing. Your first sale can come within a week, but only with enough stock does it become a steady monthly amount.',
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
      nl: 'Een Britse verkoper met 400 items en 25 procent maandelijkse doorverkoop haalt ongeveer 2.380 euro netto per maand. De sprong zit in de overstap naar groothandelinkoop. Op Vinted betaalt de koper de kosten, op Depop gaat er ongeveer 3,3 procent plus een vast bedrag af.',
      en: 'A UK reseller with 400 items and 25 percent monthly sell-through takes about EUR 2,380 net per month. The jump comes from moving to wholesale sourcing. On Vinted the buyer pays the fees; on Depop about 3.3 percent plus a fixed amount comes off.',
    },
    tools: {
      nl: [
        { job: 'Verkopen', name: 'Vinted, Depop, eBay', price: 'gratis tot een paar procent per verkoop' },
        { job: 'Fotos maken', name: 'Snapseed of Photoroom', price: 'gratis tot EUR 13 per maand' },
        { job: 'Advertenties op meerdere platforms', name: 'Vendoo of Snabblista', price: 'EUR 9 tot 15 per maand' },
        { job: 'Voorraad en marge bijhouden', name: 'Spreadsheet of Margeo', price: 'gratis tot EUR 8 per maand' },
        { job: 'Verzendetiketten', name: 'Etiketten van het platform zelf', price: 'gratis, je betaalt verzending' },
      ],
      en: [
        { job: 'Selling', name: 'Vinted, Depop, eBay', price: 'free to a few percent per sale' },
        { job: 'Taking photos', name: 'Snapseed or Photoroom', price: 'free to EUR 13 per month' },
        { job: 'Listing on several platforms', name: 'Vendoo or Snabblista', price: 'EUR 9 to 15 per month' },
        { job: 'Tracking stock and margin', name: 'A spreadsheet or Margeo', price: 'free to EUR 8 per month' },
        { job: 'Shipping labels', name: 'The platform labels themselves', price: 'free, you pay postage' },
      ],
    },
    money: {
      nl: [
        {
          model: 'Inkopen bij groothandel en online verkopen',
          difficulty: 'Medium',
          time: 'Eerste verkoop binnen weken, vast inkomen na maanden',
          cost: 'EUR 200 tot 500 inkoop plus EUR 10 tot 30 aan tools',
          stages: [
            { label: 'Maand 1', value: 'EUR 100 - 400', note: 'weinig items, eerste verkopen' },
            { label: 'Maand 3 - 6', value: 'EUR 500 - 1.500', note: 'voorraad groeit' },
            { label: 'Na een jaar', value: 'EUR 2.000 - 4.500', note: 'honderden items online' },
          ],
          potential: 'Marge op tweedehands is hoog: inkoop is vaak een derde van de verkoopprijs.',
          steps: [
            'Kies één categorie, bijvoorbeeld denim, workwear of kinderkleding.',
            'Koop per partij in bij een groothandel, geen losse kringloopstukken.',
            'Fotografeer in dezelfde stijl met Snapseed, meet elk kledingstuk en vermeld de staat eerlijk.',
            'Zet dezelfde items met een advertentieprogramma op Vinted en Depop tegelijk.',
            'Houd per item inkoop, verkoop en kosten bij, en herinvesteer de eerste twee maanden volledig.',
          ],
          source: 'messina_2026',
          source2: 'fluf_tools_2026',
        },
      ],
      en: [
        {
          model: 'Wholesale sourcing and selling online',
          difficulty: 'Medium',
          time: 'First sale in weeks, steady income after months',
          cost: 'EUR 200 to 500 in sourcing plus EUR 10 to 30 in tools',
          stages: [
            { label: 'Month 1', value: 'EUR 100 - 400', note: 'few items, first sales' },
            { label: 'Month 3 - 6', value: 'EUR 500 - 1,500', note: 'stock growing' },
            { label: 'After a year', value: 'EUR 2,000 - 4,500', note: 'hundreds of items listed' },
          ],
          potential: 'Margins on second-hand are high: sourcing is often a third of the sale price.',
          steps: [
            'Pick one category, such as denim, workwear or kids clothing.',
            'Buy in batches from a wholesaler, not single charity shop finds.',
            'Photograph in the same style with Snapseed, measure every garment and state the condition honestly.',
            'List the same items on Vinted and Depop at once with a listing app.',
            'Track sourcing, sale and costs per item, and reinvest everything for the first two months.',
          ],
          source: 'messina_2026',
          source2: 'fluf_tools_2026',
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
    barrier: {
      nl: 'Je koopt eerst in en moet een producent vinden voordat je iets kunt verkopen. Reken op een paar maanden voordat de eerste klanten komen, en op een investering voordat er iets binnenkomt.',
      en: 'You buy stock and find a producer before you can sell anything. Expect a few months before the first customers arrive, and money going out before any comes in.',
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
      nl: 'Dit is een markt met vaste herhaalaankopen, dus de omzet per klant is lager maar terugkerend. Reken op 20 tot 30 euro per klant per maand. Kao in Japan haalt 80 procent van zijn omzet uit navullingen en herbruikbare flessen.',
      en: 'This is a market with repeat purchases, so revenue per customer is lower but recurring. Expect EUR 20 to 30 per customer per month. Kao in Japan takes 80 percent of its revenue from refills and reusable bottles.',
    },
    tools: {
      nl: [
        { job: 'Webshop', name: 'Shopify of een eenvoudige eigen site', price: 'EUR 0 tot 30 per maand' },
        { job: 'Productfotos en etiketten', name: 'Canva en Photoroom', price: 'gratis tot EUR 13 per maand' },
        { job: 'Navulabonnement', name: 'Abonnementsfunctie van Shopify of Mollie Recurring', price: 'per transactie' },
        { job: 'Verzending', name: 'Een vervoerder met vaste tarieven', price: 'per pakket' },
        { job: 'Voorraad', name: 'Spreadsheet of de voorraadfunctie van je webshop', price: 'gratis' },
      ],
      en: [
        { job: 'Webshop', name: 'Shopify or a simple own site', price: 'EUR 0 to 30 per month' },
        { job: 'Product photos and labels', name: 'Canva and Photoroom', price: 'free to EUR 13 per month' },
        { job: 'Refill subscription', name: 'Shopify subscriptions or Mollie Recurring', price: 'per transaction' },
        { job: 'Shipping', name: 'A carrier with flat rates', price: 'per parcel' },
        { job: 'Stock', name: 'A spreadsheet or your webshop inventory', price: 'free' },
      ],
    },
    money: {
      nl: [
        {
          model: 'Eigen merk voor hervulbare schoonmaakmiddelen',
          difficulty: 'Hard',
          time: 'Maanden, door inkoop en productie',
          cost: 'EUR 1.000 tot 3.000 plus EUR 30 aan tools',
          stages: [
            { label: 'Maand 1 - 3', value: 'EUR 0', note: 'product ontwikkelen' },
            { label: 'Maand 4 - 9', value: 'EUR 500 - 2.000', note: 'eerste klanten' },
            { label: 'Na een jaar', value: 'EUR 3.000 - 8.000', note: 'abonnementen lopen' },
          ],
          potential: 'Bij herhaalaankopen bouw je omzet op per klant. Reken op 20 tot 30 euro per klant per maand.',
          steps: [
            'Begin met drie producten, bijvoorbeeld allesreiniger, glasreiniger en een navulling.',
            'Zoek een producent die tabletten of concentraten levert, dat scheelt verzendkosten.',
            'Verkoop een startpakket met een herbruikbare fles en een eerste navulling.',
            'Zet daarna een navulabonnement op, want daar zit je terugkerende omzet.',
            'Benader sportscholen en kantoren voor een zakelijk pakket van twintig liter.',
          ],
          source: 'tbrc_2026',
        },
      ],
      en: [
        {
          model: 'Your own refillable cleaning brand',
          difficulty: 'Hard',
          time: 'Months, due to sourcing and production',
          cost: 'EUR 1,000 to 3,000 plus EUR 30 in tools',
          stages: [
            { label: 'Month 1 - 3', value: 'EUR 0', note: 'developing the product' },
            { label: 'Month 4 - 9', value: 'EUR 500 - 2,000', note: 'first customers' },
            { label: 'After a year', value: 'EUR 3,000 - 8,000', note: 'subscriptions running' },
          ],
          potential: 'Repeat purchases build revenue per customer. Expect EUR 20 to 30 per customer per month.',
          steps: [
            'Start with three products, such as all-purpose, glass cleaner and one refill.',
            'Find a producer of tablets or concentrates, which saves on shipping.',
            'Sell a starter kit with a reusable bottle and a first refill.',
            'Then set up a refill subscription, since that is your recurring revenue.',
            'Approach gyms and offices for a business pack of twenty litres.',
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
    barrier: {
      nl: 'Je koopt eerst toestellen in voordat je iets verkoopt, en defecte toestellen kosten je geld. Reken op een maand of twee voordat je weet of je marge klopt.',
      en: 'You buy devices before you sell anything, and faulty devices cost you money. Expect a month or two before you know whether your margin holds.',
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
      nl: 'De verkoop van refurbished smartphones steeg 38 procent in 2025 en nog eens 39,4 procent in het eerste kwartaal van 2026. De gemiddelde inruilprijs in Europa is 189 euro, en 54 procent van de verkopen zit tussen 200 en 400 euro.',
      en: 'Refurbished smartphone sales rose 38 percent in 2025 and another 39.4 percent in the first quarter of 2026. The average trade-in price in Europe is EUR 189, and 54 percent of sales sit between EUR 200 and 400.',
    },
    tools: {
      nl: [
        { job: 'Verkopen', name: 'Marktplaats, Back Market, eBay', price: 'gratis tot een paar procent per verkoop' },
        { job: 'Testen van toestellen', name: 'Testsoftware van de fabrikant', price: 'gratis' },
        { job: 'Fotos van de staat', name: 'Snapseed', price: 'gratis' },
        { job: 'Klantadministratie en garantie', name: 'Spreadsheet', price: 'gratis' },
        { job: 'Verzending', name: 'Een vervoerder met verzekering', price: 'per pakket' },
      ],
      en: [
        { job: 'Selling', name: 'Marktplaats, Back Market, eBay', price: 'free to a few percent per sale' },
        { job: 'Testing devices', name: 'The manufacturer test software', price: 'free' },
        { job: 'Photos of the condition', name: 'Snapseed', price: 'free' },
        { job: 'Customer records and warranty', name: 'A spreadsheet', price: 'free' },
        { job: 'Shipping', name: 'A carrier with insurance', price: 'per parcel' },
      ],
    },
    money: {
      nl: [
        {
          model: 'Inkopen en doorverkopen per categorie',
          difficulty: 'Medium',
          time: 'Een tot twee maanden tot je marge klopt',
          cost: 'EUR 200 tot 500 inkoop',
          stages: [
            { label: 'Maand 1', value: 'EUR 100 - 400', note: 'eerste toestellen' },
            { label: 'Maand 3 - 6', value: 'EUR 500 - 1.500', note: 'vaste aanvoer' },
            { label: 'Na een jaar', value: 'EUR 2.000 - 6.000', note: 'eigen voorraad en garantie' },
          ],
          potential: 'Brutomarge ligt rond 38,8 procent. Gereviseerde telefoons halen meer dan twee keer de marge van nieuwe.',
          steps: [
            'Kies één categorie, bijvoorbeeld laptops van een bepaald merk.',
            'Koop alleen met garantie en test elk toestel meteen bij binnenkomst met de testsoftware.',
            'Beschrijf de staat eerlijk en maak fotos van krassen, dat scheelt klachten.',
            'Geef drie maanden eigen garantie, dat maakt je duurder maar betrouwbaarder.',
            'Zet je winst de eerste maanden opzij voor defecte toestellen.',
          ],
          source: 'inside_retail_2026',
        },
      ],
      en: [
        {
          model: 'Buy and resell within one category',
          difficulty: 'Medium',
          time: 'One to two months before your margin holds',
          cost: 'EUR 200 to 500 in sourcing',
          stages: [
            { label: 'Month 1', value: 'EUR 100 - 400', note: 'first devices' },
            { label: 'Month 3 - 6', value: 'EUR 500 - 1,500', note: 'steady supply' },
            { label: 'After a year', value: 'EUR 2,000 - 6,000', note: 'own stock and warranty' },
          ],
          potential: 'Gross margin sits around 38.8%. Refurbished phones earn more than twice the margin of new ones.',
          steps: [
            'Pick one category, such as laptops of a single brand.',
            'Only buy with warranty and test every device the moment it arrives.',
            'Describe the condition honestly and photograph scratches, which cuts complaints.',
            'Give three months of your own warranty, which lets you charge more.',
            'Set aside your profit in the first months for faulty devices.',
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
    barrier: {
      nl: 'Je eerste betalende klant komt pas als mensen je vertrouwen, en dat kost tijd. Reken op vier tot acht weken van eerste video tot eerste betaalde sessie.',
      en: 'Your first paying client only comes once people trust you, and that takes time. Expect four to eight weeks from first video to first paid session.',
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
    tools: {
      nl: [
        { job: 'Sessies geven', name: 'Zoom of Google Meet', price: 'gratis tot EUR 15 per maand' },
        { job: 'Boeken en betalen', name: 'Calendly en Mollie of Stripe', price: 'per transactie' },
        { job: 'Video maken', name: 'Camera van je telefoon en CapCut', price: 'gratis' },
        { job: 'Geluid', name: 'Adobe Podcast voor schoner stemgeluid', price: 'gratis' },
        { job: 'Eigen pagina', name: 'Een eenvoudige eigen site of Canva-pagina', price: 'gratis tot EUR 12 per maand' },
      ],
      en: [
        { job: 'Running sessions', name: 'Zoom or Google Meet', price: 'free to EUR 15 per month' },
        { job: 'Booking and payment', name: 'Calendly and Mollie or Stripe', price: 'per transaction' },
        { job: 'Making video', name: 'Your phone camera and CapCut', price: 'free' },
        { job: 'Audio', name: 'Adobe Podcast to clean up your voice', price: 'free' },
        { job: 'Your own page', name: 'A simple own site or a Canva page', price: 'free to EUR 12 per month' },
      ],
    },
    money: {
      nl: [
        {
          model: 'Online begeleiding of cursus',
          difficulty: 'Medium',
          time: 'Vier tot acht weken tot eerste betaling',
          cost: 'EUR 50 tot 200',
          stages: [
            { label: 'Maand 1', value: 'EUR 100 - 500', note: 'eerste losse sessies' },
            { label: 'Maand 2 - 6', value: 'EUR 500 - 2.000', note: 'vaste clienten' },
            { label: 'Na een jaar', value: 'EUR 2.000 - 8.000', note: 'trajecten en groepen' },
          ],
          potential: 'Een sessie levert 60 tot 120 euro op. Een groepscursus met tien deelnemers is 500 euro per ronde.',
          steps: [
            'Kies één concreet probleem dat je oplost, niet alles tegelijk.',
            'Maak tien korte videos waarin je laat zien hoe je werkt, met jezelf in beeld.',
            'Bied de eerste drie sessies tegen een lagere prijs aan in ruil voor een review.',
            'Verkoop daarna een traject van vier sessies in plaats van losse afspraken.',
            'Start pas met een groepscursus als je een wachtlijst hebt.',
          ],
          source: 'sprout_2026',
        },
      ],
      en: [
        {
          model: 'Online guidance or a course',
          difficulty: 'Medium',
          time: 'Four to eight weeks to first payment',
          cost: 'EUR 50 to 200',
          stages: [
            { label: 'Month 1', value: 'EUR 100 - 500', note: 'first single sessions' },
            { label: 'Month 2 - 6', value: 'EUR 500 - 2,000', note: 'regular clients' },
            { label: 'After a year', value: 'EUR 2,000 - 8,000', note: 'programmes and groups' },
          ],
          potential: 'A session brings EUR 60 to 120. A group course with ten participants is EUR 500 per round.',
          steps: [
            'Pick one concrete problem you solve, not everything at once.',
            'Make ten short videos showing how you work, with yourself on camera.',
            'Offer the first three sessions at a lower price in return for a review.',
            'Then sell a programme of four sessions instead of single appointments.',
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
    phase: 'Fase',
    cost: 'Startkosten',
    time: 'Realistische termijn',
    why: 'Waarom deze kans nu werkt',
    audience: 'Voor wie',
    money: 'Hoe je hiermee geld verdient',
    moneyNote: 'Waar het geld vandaan komt',
    barrier: 'Wat je tegenhoudt in het begin',
    tools: 'Wat je nodig hebt',
    stages: 'Verdienpotentieel in de tijd',
    difficulty: 'Moeilijkheid',
    potential: 'Toelichting opbrengst',
    steps: 'Stappenplan',
    source: 'Bron',
    sources: 'Bronnen',
    risks: 'Risicos',
    cta: 'Bekijk abonnementen',
    ctaText: 'Dit is een premium kans. Met Pro zie je alle kansen zonder limiet.',
    estimate: 'Alle bedragen zijn schattingen in euro, geen garantie. Wat jij haalt hangt af van je inzet.',
    demo: 'Alle cijfers op deze pagina zijn demodata.',
  },
  en: {
    back: 'Back to trends',
    score: 'Tasis Opportunity Score',
    growth: 'Growth',
    phase: 'Phase',
    cost: 'Startup cost',
    time: 'Realistic timeline',
    why: 'Why this opportunity works now',
    audience: 'Who it is for',
    money: 'How to make money with this',
    moneyNote: 'Where the money comes from',
    barrier: 'What holds you back at the start',
    tools: 'What you need',
    stages: 'Earning potential over time',
    difficulty: 'Difficulty',
    potential: 'What the payout means',
    steps: 'Playbook',
    source: 'Source',
    sources: 'Sources',
    risks: 'Risks',
    cta: 'View plans',
    ctaText: 'This is a premium opportunity. With Pro you see every opportunity without a limit.',
    estimate: 'All amounts are estimates in euro, not a guarantee. What you achieve depends on your effort.',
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
  const sourceKeys = [money.source, money.source2, money.source3].filter(Boolean);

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

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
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
          <p className="mt-1 text-lg font-bold">{money.cost}</p>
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

        <div className="mt-5 rounded-2xl border border-amber-500/40 bg-amber-500/5 p-5">
          <p className="text-xs font-semibold uppercase text-amber-700 dark:text-amber-300">
            {t.barrier}
          </p>
          <p className="mt-2 text-sm">{trend.barrier[lang]}</p>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className={label}>{t.stages}</p>
            <p className={`text-xs ${muted}`}>
              {t.time}: <span className="font-semibold">{money.time}</span>
            </p>
          </div>
          <div className="mt-3 grid gap-3">
            {money.stages.map((s: any, i: number) => (
              <div key={s.label} className={card + ' flex items-start gap-4'}>
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {i + 1}
                </span>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-wide ${muted}`}>
                    {s.label}
                  </p>
                  <p className="mt-1 text-lg font-bold">{s.value}</p>
                  {s.note && <p className={`mt-1 text-xs ${muted}`}>{s.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-semibold">{money.model}</h3>

          <p className={`mt-4 ${label}`}>{t.potential}</p>
          <p className="mt-1 text-sm">{money.potential}</p>

          <p className={`mt-6 ${label}`}>{t.difficulty}</p>
          <p className="mt-1 text-sm">{money.difficulty}</p>
        </div>

        <div className="mt-8">
          <p className={label}>{t.tools}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {trend.tools[lang].map((tool: any) => (
              <div key={tool.job} className={card}>
                <p className={`text-xs font-semibold uppercase tracking-wide ${muted}`}>
                  {tool.job}
                </p>
                <p className="mt-1 font-semibold">{tool.name}</p>
                <p className={`mt-1 text-xs ${muted}`}>{tool.price}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <p className={label}>{t.steps}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {money.steps.map((s: string, i: number) => (
              <div key={s} className={card}>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {i + 1}
                </span>
                <p className="mt-3 text-sm">{s}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <p className={label}>{sourceKeys.length > 1 ? t.sources : t.source}</p>
          <ul className="mt-3 space-y-2">
            {sourceKeys.map((key: string) =>
              sources[key] ? (
                <li key={key} className="text-xs">
                  <a
                    className="text-emerald-600 underline dark:text-emerald-400"
                    href={sources[key].url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {sources[key].label}
                  </a>
                </li>
              ) : null
            )}
          </ul>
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
