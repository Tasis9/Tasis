'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import PhaseBar from '../../components/PhaseBar';
import SaveButton from '../../components/SaveButton';
import ToolList from '../../components/ToolList';
import { useLang } from '../../components/LanguageProvider';
import { planFor, planLabel, planNote, planClass } from '../../theme';

type Lang = 'nl' | 'en';

function scoreColor(score: number) {
  if (score >= 75) return 'text-emerald-600 dark:text-emerald-400';
  if (score >= 50) return 'text-amber-600 dark:text-amber-400';
  return 'text-slate-500 dark:text-slate-400';
}

function phaseColor(key: string) {
  if (key === 'emerging') return 'text-sky-600 dark:text-sky-400';
  if (key === 'early') return 'text-emerald-600 dark:text-emerald-400';
  if (key === 'growing') return 'text-amber-600 dark:text-amber-400';
  return 'text-slate-500 dark:text-slate-400';
}

function phaseLabel(key: string, nl: boolean) {
  const nlLabels: Record<string, string> = {
    emerging: 'Koploper',
    early: 'Nu instappen',
    growing: 'Volop kans',
    saturated: 'Te laat voor instap',
  };
  const enLabels: Record<string, string> = {
    emerging: 'Front runner',
    early: 'Enter now',
    growing: 'Wide open',
    saturated: 'Too late to enter',
  };
  return nl ? nlLabels[key] || '' : enLabels[key] || '';
}

const catLabel: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  Duurzaamheid: 'bg-teal-500/10 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300',
  Wellness: 'bg-rose-500/10 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  Automatisering: 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300',
};

const sources: Record<string, { label: string; url: string }> = {
  ai_services_2026: { label: 'Bet on AI: tarieven van 54 uitvoerders (2026)', url: 'https://betonai.net/ai-automation-rate-card-2026-what-to-charge-for-n8n-make-and-zapier-builds-real-rates-from-54-operators' },
  ai_agency_salary_2026: { label: 'Rushilo: realistische inkomsten beginnende AI-bureaus (nov 2026)', url: 'https://rushilo.com/blog/ai-automation-agency-salary-realistic' },
  ai_consult_2026: { label: 'Socket Solutions: wat AI-advies kost (okt 2026)', url: 'https://socket.solutions/data/ai-consulting-market' },
  kids_market_2026: { label: 'Droppery: groeiende retailcategorieen (2026)', url: 'https://droppery.io/fastest-growing-retail-categories-in-2026-why-kids-home-and-fashion-are-where-the-opportunity-is' },
  newletter_2026: { label: 'beehiiv: state of paid newsletters (jun 2026)', url: 'https://www.beehiiv.com/blog/the-state-of-paid-newsletters-2026' },
  newsletter_earn_2026: { label: 'The Builder Media: nieuwsbrief-omzet per niche (2026)', url: 'https://thebuildermedia.com/newsletter-monetization-2026-the-real-numbers' },
  community_2026: { label: 'Podia: inkomsten uit communities en cursussen (nov 2026)', url: 'https://www.podia.com/articles/state-of-human-creators-report' },
  air_media_shorts_2026: { label: 'AIR Media-Tech, 274 kanalen (2026)', url: 'https://milx.app/en/cases/how-much-do-youtube-shorts-pay-to-successful-creators' },
  yt_monetization_2026: { label: 'YouTube Help: voorwaarden voor uitbetaling', url: 'https://support.google.com/youtube/answer/72851' },
  treblo_2026: { label: 'Treblo: gratis AI-muziekgenerator en tarieven (2026)', url: 'https://treblo.com/pro' },
  soundme_2026: { label: 'Sound.me: kosten per duizend views bij muziekpromotie (dec 2026)', url: 'https://sound.me/tiktok-music-promotion-cost-per-1000-views' },
  musicpromo_2026: { label: 'Music Promo Clippers: wat duizend dollar aan besteding oplevert (dec 2026)', url: 'https://musicpromoclippers.com/blog/how-to-promote-music-on-tiktok' },
  spotify_persona_2026: { label: 'Spotify: AI Persona-badges en uitsluiting van aanbevelingen (aug 2026)', url: 'https://newsroom.spotify.com/2026-08-11/ai-persona-badges-transparency/' },
  yt_sponsor_2026: { label: 'Sponsorbloom: sponsortarieven per kanaalgrootte (nov 2026)', url: 'https://sponsorbloom.com/guides/youtube-sponsorship-rates' },
  spain_ai_2026: { label: 'SpainAI prijsmonitor, 30 bureaus (dec 2026)', url: 'https://www.spainai.studio/observatorio-precios-video-ia' },
  inside_retail_2026: { label: 'Inside Retail: Harris Technology, 38,8% marge (2026)', url: 'https://insideretail.com.au/business/financial/harris-technology-continues-re-commerce-revolution-202609' },
  lengow_2026: { label: 'Lengow / Kalodata: TikTok Shop Europa (nov 2026)', url: 'https://blog.lengow.com/how-tiktok-shop-is-performing-in-poland-the-netherlands-and-europe-s-other-newer-markets' },
  medialabs_2026: { label: 'MediaLabs: TikTok Shop affiliate-commissies (dec 2026)', url: 'https://medialabs-co.com/blog/tiktok-shop-affiliate-commission-rates' },
  messina_2026: { label: 'Messina Wholesale: inkomsten Britse verkoper (2026)', url: 'https://messinawholesale.com/blogs/news/vintage-reselling-business-real-income-expectations-2026' },
  tbrc_2026: { label: 'The Business Research Company: hervulbare schoonmaak (2026)', url: 'https://www.thebusinessresearchcompany.com/report/refillable-cleaning-products-market-report' },
  sprout_2026: { label: 'Sprout Social: sociale trends 2027 (dec 2026)', url: 'https://sproutsocial.com/insights/social-media-trends/' },
};

const toolSets: Record<string, any> = {
  'ai-automatisering': {
    nl: [
      { job: 'Automatiseringen bouwen', name: 'n8n of Make', free: 'Beide hebben een gratis plan om te leren en kleine workflows te bouwen.', paid: 'Betaald plan zodra je meer runs of self-hosting wilt.', detail: 'n8n en Make zijn de standaard tools voor het koppelen van systemen. Een beginner rekent 45 tot 75 dollar per uur, een gevorderde 95 tot 155.', source: { label: 'n8n.io/pricing', url: 'https://n8n.io/pricing/' } },
      { job: 'Eenvoudige koppelingen', name: 'Zapier', free: 'Gratis plan met beperkte taken per maand.', paid: 'Betaald plan voor meer taken en complexere flows.', detail: 'Voor simpele koppelingen tussen twee apps is Zapier sneller, maar je betaalt per taak.', source: { label: 'zapier.com/pricing', url: 'https://zapier.com/pricing' } },
      { job: 'AI in de workflow', name: 'OpenAI of Claude API', free: 'Beperkte gratis tegoeden om te testen.', paid: 'Per gebruik, meestal enkele euro per klant per maand.', detail: 'Je bouwt AI in bestaande processen, zoals het samenvatten van inkomende mail.', source: { label: 'openai.com/api/pricing', url: 'https://openai.com/api/pricing/' } },
      { job: 'Klantafspraken', name: 'Calendly', free: 'Gratis voor een paar afspraaktypes.', paid: 'Betaald voor meer types en teams.', detail: 'Laat klanten zelf een kennismaking inplannen.', source: { label: 'calendly.com/pricing', url: 'https://calendly.com/pricing' } },
      { job: 'Administratie', name: 'Spreadsheet of Moneybird', free: 'Een spreadsheet is gratis.', paid: 'Boekhoudsoftware vanaf ongeveer tien euro per maand.', detail: 'Houd per klant bij wat je hebt gebouwd en wat het onderhoud kost.', source: { label: 'moneybird.com', url: 'https://www.moneybird.com/' } },
    ],
    en: [
      { job: 'Building automations', name: 'n8n or Make', free: 'Both have a free plan to learn and build small workflows.', paid: 'Paid plan once you need more runs or self-hosting.', detail: 'n8n and Make are the standard tools for connecting systems.', source: { label: 'n8n.io/pricing', url: 'https://n8n.io/pricing/' } },
      { job: 'Simple connections', name: 'Zapier', free: 'Free plan with limited tasks per month.', paid: 'Paid plan for more tasks and complex flows.', detail: 'For simple links between two apps Zapier is faster.', source: { label: 'zapier.com/pricing', url: 'https://zapier.com/pricing' } },
      { job: 'AI in the workflow', name: 'OpenAI or Claude API', free: 'Limited free credits to test.', paid: 'Per usage, usually a few euro per client per month.', detail: 'You build AI into existing processes.', source: { label: 'openai.com/api/pricing', url: 'https://openai.com/api/pricing/' } },
      { job: 'Client calls', name: 'Calendly', free: 'Free for a few appointment types.', paid: 'Paid for more types and teams.', detail: 'Let clients book an intro call themselves.', source: { label: 'calendly.com/pricing', url: 'https://calendly.com/pricing' } },
      { job: 'Admin', name: 'A spreadsheet or Moneybird', free: 'A spreadsheet is free.', paid: 'Accounting software from about ten euro a month.', detail: 'Track per client what you built and what maintenance costs.', source: { label: 'moneybird.com', url: 'https://www.moneybird.com/' } },
    ],
  },
  'kinderspeelgoed': {
    nl: [
      { job: 'Verkopen zonder voorraad', name: 'Een Europese leverancierslijst', free: 'Lijsten met groothandelaren zijn gratis te bekijken.', paid: 'Sommige platforms vragen een abonnement.', detail: 'Je test een product zonder het eerst in te kopen. Vraag altijd testrapporten: CE-markering en EN 71 zijn verplicht.', source: { label: 'droppery.io', url: 'https://droppery.io/' } },
      { job: 'Webshop', name: 'Bolt of Shopify', free: 'Bolt is gratis te bouwen en te publiceren.', paid: 'Shopify vraagt een maandbedrag; Bolt vraagt alleen een domein.', detail: 'Begin gratis en stap pas over als je omzet hebt.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
      { job: 'Productfotos', name: 'Snapseed en Canva', free: 'Allebei gratis.', paid: 'Canva betaald voor meer functies.', detail: 'Fotografeer in daglicht op een rustige achtergrond.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing' } },
      { job: 'Productteksten', name: 'Claude of ChatGPT', free: 'Gratis plan is genoeg.', paid: 'Betaald plan voor langere gesprekken.', detail: 'Laat claims over leeftijd en materiaal kloppen met het testrapport.', source: { label: 'claude.ai', url: 'https://claude.ai/' } },
      { job: 'Voorraad', name: 'Spreadsheet', free: 'Gratis.', paid: 'Niet nodig in het begin.', detail: 'Houd bij wat je inkoopt, verkoopt en retour krijgt.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
    en: [
      { job: 'Selling without stock', name: 'A European supplier list', free: 'Supplier lists are free to browse.', paid: 'Some platforms charge a subscription.', detail: 'Test a product without buying it first. Always ask for test reports.', source: { label: 'droppery.io', url: 'https://droppery.io/' } },
      { job: 'Webshop', name: 'Bolt or Shopify', free: 'Bolt is free to build and publish.', paid: 'Shopify charges monthly; Bolt only needs a domain.', detail: 'Start free and only switch once you have revenue.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
      { job: 'Product photos', name: 'Snapseed and Canva', free: 'Both free.', paid: 'Canva paid for more features.', detail: 'Shoot in daylight on a calm background.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing' } },
      { job: 'Product copy', name: 'Claude or ChatGPT', free: 'Free plan is enough.', paid: 'Paid plan for longer conversations.', detail: 'Align age and material claims with the test report.', source: { label: 'claude.ai', url: 'https://claude.ai/' } },
      { job: 'Stock', name: 'A spreadsheet', free: 'Free.', paid: 'Not needed at the start.', detail: 'Track what you buy, sell and how much comes back.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
  },
  'betaalde-nieuwsbrief': {
    nl: [
      { job: 'Nieuwsbrief versturen', name: 'beehiiv of Substack', free: 'Beide zijn gratis te starten; Substack rekent tien procent.', paid: 'beehiiv betaald voor meer functies en eigen domein.', detail: 'De mediaan prijs is al sinds 2024 tien dollar per maand.', source: { label: 'beehiiv.com/pricing', url: 'https://www.beehiiv.com/pricing' } },
      { job: 'Betaald abonnement', name: 'Stripe of Mollie', free: 'Geen maandprijs, wel kosten per transactie.', paid: 'Per transactie, ongeveer een paar procent.', detail: 'Zet pas een betaald niveau aan bij een paar honderd lezers.', source: { label: 'stripe.com/nl/pricing', url: 'https://stripe.com/nl/pricing' } },
      { job: 'Onderwerpen vinden', name: 'TikTok Creative Center en Google Trends', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Een zakelijke nieuwsbrief brengt vijf tot tien keer meer op dan een hobbyonderwerp.', source: { label: 'trends.google.nl', url: 'https://trends.google.nl/' } },
      { job: 'Eigen archief', name: 'Bolt', free: 'Gratis bouwen en publiceren.', paid: 'Eigen domein ongeveer tien euro per jaar.', detail: 'Een pagina met je archief en een inschrijfformulier is genoeg.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
    ],
    en: [
      { job: 'Sending the newsletter', name: 'beehiiv or Substack', free: 'Both free to start; Substack takes ten percent.', paid: 'beehiiv paid for more features and a custom domain.', detail: 'The median price has been ten dollars a month since 2024.', source: { label: 'beehiiv.com/pricing', url: 'https://www.beehiiv.com/pricing' } },
      { job: 'Paid subscription', name: 'Stripe or Mollie', free: 'No monthly fee, but a cost per transaction.', paid: 'Per transaction, a few percent.', detail: 'Only turn on a paid tier once you have a few hundred readers.', source: { label: 'stripe.com/pricing', url: 'https://stripe.com/pricing' } },
      { job: 'Finding topics', name: 'TikTok Creative Center and Google Trends', free: 'Free.', paid: 'Not needed.', detail: 'A business newsletter earns five to ten times more than a hobby topic.', source: { label: 'trends.google.com', url: 'https://trends.google.com/' } },
      { job: 'Your own archive', name: 'Bolt', free: 'Free to build and publish.', paid: 'A custom domain about ten euro a year.', detail: 'A page with your archive and a signup form is enough.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
    ],
  },
  'gta-6-shorts': {
    nl: [
      { job: 'Filmen', name: 'Camera van je telefoon', free: 'De camera die je al hebt is genoeg.', paid: 'Niet nodig om te beginnen.', detail: 'Kies 9:16 en blijf daarbij.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Montage', name: 'CapCut', free: 'Monteren, knippen en ondertitels kunnen gratis.', paid: 'Pro geeft extra sjablonen en opslag.', detail: 'Knip elke stilte eruit en zet je sterkste seconde vooraan.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Gratis alternatief', name: 'Edits en YouTube Create', free: 'Allebei gratis zonder watermerk.', paid: 'Niet nodig.', detail: 'Edits is van Instagram; YouTube Create publiceert direct naar Shorts.', source: { label: 'youtube.com/create', url: 'https://www.youtube.com/create' } },
      { job: 'Ondertitels', name: 'CapCut of Submagic', free: 'CapCut doet automatische ondertitels gratis.', paid: 'Submagic vanaf ongeveer vijftien euro per maand.', detail: 'Houd tekst binnen het veilige gebied van 820 bij 1260 pixels.', source: { label: 'submagic.co', url: 'https://www.submagic.co/' } },
      { job: 'Trending geluid', name: 'TikTok Creative Center', free: 'Gratis, geen account nodig.', paid: 'Niet nodig.', detail: 'Zoek elke maandag vijf stijgende geluiden en plan ze.', source: { label: 'creativecenter.tiktok.com', url: 'https://ads.tiktok.com/business/creativecenter/' } },
      { job: 'Onderzoek', name: 'vidIQ', free: 'Gratis plan met beperkte credits.', paid: 'Betaald plan voor meer credits.', detail: 'Zie welke zoekwoorden opkomen in jouw onderwerp.', source: { label: 'vidiq.com', url: 'https://vidiq.com/' } },
      { job: 'Omslagbeeld', name: 'Canva', free: 'Gratis plan is genoeg voor eenvoudige omslagen.', paid: 'Betaald plan voor meer functies.', detail: 'Maak een vast sjabloon met je eigen naam en kleur.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing/' } },
    ],
    en: [
      { job: 'Filming', name: 'Your phone camera', free: 'The camera you already have is enough.', paid: 'Not needed to start.', detail: 'Pick 9:16 and stick to it.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Editing', name: 'CapCut', free: 'Cutting and auto captions are free.', paid: 'Pro adds templates and storage.', detail: 'Cut every silence and put your strongest second first.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Free alternative', name: 'Edits and YouTube Create', free: 'Both free, no watermark.', paid: 'Not needed.', detail: 'Edits comes from Instagram; YouTube Create publishes to Shorts.', source: { label: 'youtube.com/create', url: 'https://www.youtube.com/create' } },
      { job: 'Captions', name: 'CapCut or Submagic', free: 'CapCut does free auto captions.', paid: 'Submagic from about fifteen euro a month.', detail: 'Keep text inside the safe zone.', source: { label: 'submagic.co', url: 'https://www.submagic.co/' } },
      { job: 'Trending sound', name: 'TikTok Creative Center', free: 'Free, no account needed.', paid: 'Not needed.', detail: 'Every Monday, find five rising sounds.', source: { label: 'creativecenter.tiktok.com', url: 'https://ads.tiktok.com/business/creativecenter/' } },
      { job: 'Research', name: 'vidIQ', free: 'Free plan with limited credits.', paid: 'Paid plan for more credits.', detail: 'See which keywords are rising.', source: { label: 'vidiq.com', url: 'https://vidiq.com/' } },
      { job: 'Thumbnail', name: 'Canva', free: 'Free plan is enough.', paid: 'Paid plan for more features.', detail: 'Build one template with your own name and colour.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing/' } },
    ],
  },
  'ai-video-verkopen': {
    nl: [
      { job: 'Script en haak', name: 'Claude of ChatGPT', free: 'Gratis plan is genoeg voor scripts en hooks.', paid: 'Betaald plan voor langere gesprekken.', detail: 'Vraag om vijf hooks van maximaal acht woorden.', source: { label: 'claude.ai', url: 'https://claude.ai/' } },
      { job: 'Avatar', name: 'HeyGen', free: 'Gratis proef met watermerk.', paid: 'Betaald vanaf ongeveer dertig euro per maand.', detail: 'Voor lokale klanten werkt zelf filmen vaak beter.', source: { label: 'heygen.com/pricing', url: 'https://www.heygen.com/pricing' } },
      { job: 'Stem', name: 'ElevenLabs', free: 'Gratis tegoed, zonder commerciele licentie.', paid: 'Betaald vanaf ongeveer zes euro per maand.', detail: 'Voor werk dat je doorverkoopt heb je een betaald plan nodig.', source: { label: 'elevenlabs.io/pricing', url: 'https://elevenlabs.io/pricing' } },
      { job: 'Beeld genereren', name: 'Runway of Kling', free: 'Beperkte gratis credits.', paid: 'Betaald vanaf ongeveer twaalf euro per maand.', detail: 'Gebruik het voor sfeerbeelden, niet voor het hele filmpje.', source: { label: 'runwayml.com', url: 'https://runwayml.com/' } },
      { job: 'Montage', name: 'CapCut', free: 'Gratis voor knippen en ondertitels.', paid: 'Betaald plan voor sjablonen en opslag.', detail: 'Zet alle varianten in hetzelfde project.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
    ],
    en: [
      { job: 'Script and hook', name: 'Claude or ChatGPT', free: 'Free plan is enough.', paid: 'Paid plan for longer conversations.', detail: 'Ask for five hooks of at most eight words.', source: { label: 'claude.ai', url: 'https://claude.ai/' } },
      { job: 'Avatar', name: 'HeyGen', free: 'Free trial with watermark.', paid: 'Paid from about thirty euro a month.', detail: 'For local clients filming yourself often works better.', source: { label: 'heygen.com/pricing', url: 'https://www.heygen.com/pricing' } },
      { job: 'Voice', name: 'ElevenLabs', free: 'Free credits, no commercial licence.', paid: 'Paid from about six euro a month.', detail: 'For work you resell you need a paid plan.', source: { label: 'elevenlabs.io/pricing', url: 'https://elevenlabs.io/pricing' } },
      { job: 'Generating footage', name: 'Runway or Kling', free: 'Limited free credits.', paid: 'Paid from about twelve euro a month.', detail: 'Use it for mood shots, not the whole clip.', source: { label: 'runwayml.com', url: 'https://runwayml.com/' } },
      { job: 'Editing', name: 'CapCut', free: 'Free for cutting and captions.', paid: 'Paid plan for templates and storage.', detail: 'Keep all variants in one project.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
    ],
  },
  'tiktok-shop-europa': {
    nl: [
      { job: 'Verkopen', name: 'TikTok Shop Seller Center', free: 'Gratis account, je betaalt commissie per verkoop.', paid: 'Geen maandprijs, wel commissie en advertentiekosten.', detail: 'Houd per product bij welke video verkoopt.', source: { label: 'seller-nl.tiktok.com', url: 'https://seller-nl.tiktok.com/' } },
      { job: 'Video maken', name: 'CapCut', free: 'Gratis voor knippen en ondertitels.', paid: 'Betaald plan voor sjablonen.', detail: 'Begin elke video met de prijs of de deal in beeld.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Trends en geluid', name: 'TikTok Creative Center', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Kijk wekelijks welke producten en geluiden stijgen.', source: { label: 'creativecenter.tiktok.com', url: 'https://ads.tiktok.com/business/creativecenter/' } },
      { job: 'Productfotos', name: 'Photoroom of Snapseed', free: 'Snapseed is gratis.', paid: 'Photoroom betaald voor onbeperkt achtergronden verwijderen.', detail: 'Een product op een rustige achtergrond in daglicht verkoopt het beste.', source: { label: 'photoroom.com/pricing', url: 'https://www.photoroom.com/pricing' } },
      { job: 'Cijfers', name: 'Spreadsheet', free: 'Gratis.', paid: 'Alleen als je groter wordt.', detail: 'Houd per dag bij welke video hoeveel verkopen bracht.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
    en: [
      { job: 'Selling', name: 'TikTok Shop Seller Center', free: 'Free account, you pay commission per sale.', paid: 'No monthly fee, but commission and ad costs.', detail: 'Track which video sells which product.', source: { label: 'seller-nl.tiktok.com', url: 'https://seller-nl.tiktok.com/' } },
      { job: 'Making videos', name: 'CapCut', free: 'Free for cutting and captions.', paid: 'Paid plan for templates.', detail: 'Open every video with the price on screen.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Trends and sound', name: 'TikTok Creative Center', free: 'Free.', paid: 'Not needed.', detail: 'Check weekly which products and sounds rise.', source: { label: 'creativecenter.tiktok.com', url: 'https://ads.tiktok.com/business/creativecenter/' } },
      { job: 'Product photos', name: 'Photoroom or Snapseed', free: 'Snapseed is free.', paid: 'Photoroom paid for unlimited background removal.', detail: 'A product on a calm background in daylight sells best.', source: { label: 'photoroom.com/pricing', url: 'https://www.photoroom.com/pricing' } },
      { job: 'Numbers', name: 'A spreadsheet', free: 'Free.', paid: 'Only if you scale.', detail: 'Track per day which video produced how many sales.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
  },
  'tweedehands-mode': {
    nl: [
      { job: 'Verkopen', name: 'Vinted, Depop, eBay', free: 'Op Vinted betaalt de koper de kosten.', paid: 'Depop rekent een klein percentage per verkoop.', detail: 'Begin waar je snel verkoopt en zet daarna op een tweede platform.', source: { label: 'vinted.nl', url: 'https://www.vinted.nl/' } },
      { job: 'Eigen site', name: 'Bolt', free: 'Gratis bouwen en publiceren.', paid: 'Een domein kost ongeveer tien euro per jaar.', detail: 'Een eigen site is pas nodig als je vaste klanten krijgt.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
      { job: 'Fotos maken', name: 'Snapseed', free: 'Volledig gratis.', paid: 'Niet nodig.', detail: 'Fotografeer in daglicht, dezelfde hoek en achtergrond.', source: { label: 'snapseed.online', url: 'https://snapseed.online/' } },
      { job: 'Op meerdere platforms', name: 'Een crosslisting-tool', free: 'Meestal alleen een proefperiode.', paid: 'Ongeveer negen tot vijftien euro per maand.', detail: 'Zet dezelfde advertentie op Vinted en Depop in een keer.', source: { label: 'vendoo.co', url: 'https://vendoo.co/' } },
      { job: 'Voorraad en marge', name: 'Spreadsheet', free: 'Gratis.', paid: 'Betaalde apps zijn nu niet nodig.', detail: 'Noteer per item inkoop, verkoop, verzending en kosten.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
    en: [
      { job: 'Selling', name: 'Vinted, Depop, eBay', free: 'On Vinted the buyer pays the fees.', paid: 'Depop takes a small percentage per sale.', detail: 'Start where you sell quickly, then add a second platform.', source: { label: 'vinted.nl', url: 'https://www.vinted.nl/' } },
      { job: 'Your own site', name: 'Bolt', free: 'Free to build and publish.', paid: 'A domain costs about ten euro a year.', detail: 'Your own site is only needed with regular customers.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
      { job: 'Taking photos', name: 'Snapseed', free: 'Fully free.', paid: 'Not needed.', detail: 'Shoot in daylight, same angle and background.', source: { label: 'snapseed.online', url: 'https://snapseed.online/' } },
      { job: 'Listing on several platforms', name: 'A crosslisting tool', free: 'Usually only a short trial.', paid: 'About nine to fifteen euro a month.', detail: 'List on Vinted and Depop at once.', source: { label: 'vendoo.co', url: 'https://vendoo.co/' } },
      { job: 'Stock and margin', name: 'A spreadsheet', free: 'Free.', paid: 'Paid apps are not needed yet.', detail: 'Note sourcing, sale, shipping and fees per item.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
  },
  'hervulbare-schoonmaak': {
    nl: [
      { job: 'Webshop', name: 'Bolt of Shopify', free: 'Bolt is gratis te bouwen en te publiceren.', paid: 'Shopify rekent maandelijks.', detail: 'Begin gratis om te testen of mensen bestellen.', source: { label: 'shopify.com/pricing', url: 'https://www.shopify.com/pricing' } },
      { job: 'Accounts', name: 'Supabase', free: 'Gratis voor een klein project.', paid: 'Betaald plan zodra je groter wordt.', detail: 'Hiermee laat je klanten inloggen en bestellingen terugzien.', source: { label: 'supabase.com/pricing', url: 'https://supabase.com/pricing' } },
      { job: 'Etiketten en fotos', name: 'Canva', free: 'Gratis plan is genoeg voor etiketten.', paid: 'Betaald plan voor meer functies.', detail: 'Maak een etiket met naam, inhoud en dosering.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing' } },
      { job: 'Navulabonnement', name: 'Betaalfunctie van je webshop', free: 'Niet gratis, je betaalt per transactie.', paid: 'Per transactie, geen maandprijs.', detail: 'De omzet zit in herhaalaankopen.', source: { label: 'mollie.com/nl/pricing', url: 'https://www.mollie.com/nl/pricing' } },
      { job: 'Voorraad', name: 'Spreadsheet', free: 'Gratis.', paid: 'Niet nodig in het begin.', detail: 'Houd bij wat je inkoopt en verkoopt.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
    en: [
      { job: 'Webshop', name: 'Bolt or Shopify', free: 'Bolt is free to build and publish.', paid: 'Shopify charges monthly.', detail: 'Start free to test whether people order.', source: { label: 'shopify.com/pricing', url: 'https://www.shopify.com/pricing' } },
      { job: 'Accounts', name: 'Supabase', free: 'Free for a small project.', paid: 'Paid plan once you grow.', detail: 'This lets customers log in and see their orders.', source: { label: 'supabase.com/pricing', url: 'https://supabase.com/pricing' } },
      { job: 'Labels and photos', name: 'Canva', free: 'The free plan is enough for labels.', paid: 'Paid plan for more features.', detail: 'Make a label with name, contents and dosage.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing' } },
      { job: 'Refill subscription', name: 'Your webshop payment', free: 'Not free, you pay per transaction.', paid: 'Per transaction, no monthly fee.', detail: 'Revenue comes from repeat purchases.', source: { label: 'mollie.com/en/pricing', url: 'https://www.mollie.com/en/pricing' } },
      { job: 'Stock', name: 'A spreadsheet', free: 'Free.', paid: 'Not needed at the start.', detail: 'Track what you buy and sell.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
  },
  'refurbished-inkopen': {
    nl: [
      { job: 'Verkopen', name: 'Marktplaats, Back Market, eBay', free: 'Adverteren kan gratis.', paid: 'Sommige platforms rekenen een percentage per verkoop.', detail: 'Begin waar kopers al zoeken naar jouw categorie.', source: { label: 'marktplaats.nl', url: 'https://www.marktplaats.nl/' } },
      { job: 'Testen', name: 'Testsoftware van de fabrikant', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Test accu, scherm, camera en verbinding meteen bij binnenkomst.', source: { label: 'support.apple.com', url: 'https://support.apple.com/' } },
      { job: 'Fotos van de staat', name: 'Snapseed', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Fotografeer krassen en deuken eerlijk.', source: { label: 'snapseed.online', url: 'https://snapseed.online/' } },
      { job: 'Garantie', name: 'Spreadsheet', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Noteer per toestel de inkoopdatum, het serienummer en de garantie.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
      { job: 'Verzending', name: 'Een vervoerder met verzekering', free: 'Niet gratis, je betaalt per pakket.', paid: 'Verzekering kost iets extra.', detail: 'Verstuur met track en trace en leg de waarde vast.', source: { label: 'postnl.nl', url: 'https://www.postnl.nl/' } },
    ],
    en: [
      { job: 'Selling', name: 'Marktplaats, Back Market, eBay', free: 'Listing can be free.', paid: 'Some platforms charge a percentage per sale.', detail: 'Start where buyers search your category.', source: { label: 'marktplaats.nl', url: 'https://www.marktplaats.nl/' } },
      { job: 'Testing', name: 'The manufacturer test software', free: 'Free.', paid: 'Not needed.', detail: 'Test battery, screen, camera and connectivity on arrival.', source: { label: 'support.apple.com', url: 'https://support.apple.com/' } },
      { job: 'Photos of the condition', name: 'Snapseed', free: 'Free.', paid: 'Not needed.', detail: 'Photograph scratches and dents honestly.', source: { label: 'snapseed.online', url: 'https://snapseed.online/' } },
      { job: 'Warranty', name: 'A spreadsheet', free: 'Free.', paid: 'Not needed.', detail: 'Note purchase date, serial number and warranty period.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
      { job: 'Shipping', name: 'A carrier with insurance', free: 'Not free, you pay per parcel.', paid: 'Insurance costs a little more.', detail: 'Ship with tracking and record the value.', source: { label: 'postnl.nl', url: 'https://www.postnl.nl/' } },
    ],
  },
  'somatische-wellness': {
    nl: [
      { job: 'Sessies geven', name: 'Zoom of Google Meet', free: 'Gratis voor gesprekken tot een bepaalde lengte.', paid: 'Betaald voor langere sessies en opnemen.', detail: 'Test je geluid voor de eerste sessie.', source: { label: 'zoom.us/pricing', url: 'https://zoom.us/pricing' } },
      { job: 'Boeken en betalen', name: 'Calendly en Mollie of Stripe', free: 'Calendly heeft een gratis plan.', paid: 'Per transactie.', detail: 'Laat klanten zelf kiezen en meteen betalen.', source: { label: 'calendly.com/pricing', url: 'https://calendly.com/pricing' } },
      { job: 'Video maken', name: 'Camera en CapCut', free: 'Beide gratis.', paid: 'Betaald plan alleen voor sjablonen.', detail: 'Jezelf in beeld werkt hier beter dan een AI-presentator.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Geluid', name: 'Adobe Podcast', free: 'Gratis om spraak schoner te maken.', paid: 'Niet nodig.', detail: 'Haal ruis en galm eruit.', source: { label: 'podcast.adobe.com', url: 'https://podcast.adobe.com/' } },
      { job: 'Eigen pagina', name: 'Bolt', free: 'Gratis bouwen en publiceren.', paid: 'Domein ongeveer tien euro per jaar.', detail: 'Een pagina met je aanbod, prijs en boekingsknop is genoeg.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
    ],
    en: [
      { job: 'Running sessions', name: 'Zoom or Google Meet', free: 'Free for calls up to a certain length.', paid: 'Paid for longer sessions and recording.', detail: 'Test your audio before the first session.', source: { label: 'zoom.us/pricing', url: 'https://zoom.us/pricing' } },
      { job: 'Booking and payment', name: 'Calendly and Mollie or Stripe', free: 'Calendly has a free plan.', paid: 'Per transaction.', detail: 'Let clients pick a time and pay immediately.', source: { label: 'calendly.com/pricing', url: 'https://calendly.com/pricing' } },
      { job: 'Making video', name: 'Camera and CapCut', free: 'Both free.', paid: 'Paid plan only for templates.', detail: 'You on camera works better here than an AI presenter.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Audio', name: 'Adobe Podcast', free: 'Free to clean up speech.', paid: 'Not needed.', detail: 'Remove noise and echo.', source: { label: 'podcast.adobe.com', url: 'https://podcast.adobe.com/' } },
      { job: 'Your own page', name: 'Bolt', free: 'Free to build and publish.', paid: 'A domain about ten euro a year.', detail: 'A page with your offer, price and a booking button is enough.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
    ],
  },
  'muziek-ai-persona': {
    nl: [
      { job: 'Muziek maken', name: 'Treblo', free: 'Gratis en onbeperkt liedjes op het nieuwste model, en je krijgt de rechten op wat je maakt.', paid: 'Pro kost 6,67 euro per maand bij jaarafrekening, 9,99 maandelijks. Voorrang in de wachtrij en geen advertenties.', detail: 'Dit is de hoofdtool. De gratis laag is de enige die commercieel gebruik toestaat zonder abonnement.', source: { label: 'treblo.com', url: 'https://treblo.com/' } },
      { job: 'Betere geluidskwaliteit', name: 'Suno', free: '50 credits per dag, maar zeven downloads voor de hele levensduur van je account en geen commercieel recht.', paid: 'Pro 10 dollar per maand, 8 bij jaarafrekening, met 20 downloads en volledig commercieel recht.', detail: 'Gebruik dit pas als de kwaliteit van Treblo tekortschiet voor een release.', source: { label: 'suno.com/pricing', url: 'https://suno.com/pricing' } },
      { job: 'Stem van de persona', name: 'ElevenLabs', free: 'Gratis laag is alleen voor persoonlijk gebruik, zonder downloads.', paid: 'Starter 6 dollar per maand voor commercieel gebruik in video, Creator 22 voor release op Spotify.', detail: 'Alleen nodig als je een eigen stem wilt die Treblo niet maakt.', source: { label: 'elevenlabs.io/music-rights', url: 'https://elevenlabs.io/music-rights' } },
      { job: 'Release op Spotify', name: 'DistroKid of Amuse', free: 'Amuse heeft een gratis laag met beperkte releases per jaar.', paid: 'DistroKid rekent ongeveer 23 dollar per jaar voor onbeperkte releases.', detail: 'Zonder distributeur komt je nummer niet op Spotify, Apple Music of Deezer.', source: { label: 'distrokid.com', url: 'https://distrokid.com/' } },
      { job: 'Video maken', name: 'CapCut', free: 'Gratis, met sjablonen die goed werken voor muziekclips.', paid: 'Pro voor extra effecten.', detail: 'Je hebt per nummer tien tot twintig korte videos nodig om te testen welke blijft hangen.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Betaald bereik', name: 'Sound.me of Content Rewards', free: 'Geen gratis laag.', paid: 'Campagnes vanaf 250 dollar, ongeveer 1 tot 1,50 dollar per duizend views.', detail: 'Hiermee gebruiken honderden creators jouw nummer, wat beter werkt dan een advertentie die mensen wegklikken.', source: { label: 'sound.me', url: 'https://sound.me/' } },
    ],
    en: [
      { job: 'Making music', name: 'Treblo', free: 'Free and unlimited songs on the latest model, and you keep the rights to what you make.', paid: 'Pro is EUR 6.67 a month billed yearly, EUR 9.99 monthly. Queue priority and no ads.', detail: 'This is the main tool. Its free tier is the only one allowing commercial use without a subscription.', source: { label: 'treblo.com', url: 'https://treblo.com/' } },
      { job: 'Better sound quality', name: 'Suno', free: '50 credits a day, but seven downloads for the lifetime of the account and no commercial rights.', paid: 'Pro USD 10 a month, USD 8 billed yearly, with 20 downloads and full commercial rights.', detail: 'Only use this once Treblo falls short for a release.', source: { label: 'suno.com/pricing', url: 'https://suno.com/pricing' } },
      { job: 'Persona voice', name: 'ElevenLabs', free: 'Free tier is personal use only, no downloads.', paid: 'Starter USD 6 a month for commercial use in video, Creator USD 22 for Spotify release.', detail: 'Only needed if you want your own voice that Treblo does not make.', source: { label: 'elevenlabs.io/music-rights', url: 'https://elevenlabs.io/music-rights' } },
      { job: 'Release to Spotify', name: 'DistroKid or Amuse', free: 'Amuse has a free tier with limited releases per year.', paid: 'DistroKid charges about USD 23 a year for unlimited releases.', detail: 'Without a distributor your track never reaches Spotify, Apple Music or Deezer.', source: { label: 'distrokid.com', url: 'https://distrokid.com/' } },
      { job: 'Making video', name: 'CapCut', free: 'Free, with templates that work well for music clips.', paid: 'Pro for extra effects.', detail: 'You need ten to twenty short videos per track to test which one sticks.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Paid reach', name: 'Sound.me or Content Rewards', free: 'No free tier.', paid: 'Campaigns from USD 250, about USD 1 to 1.50 per thousand views.', detail: 'This gets hundreds of creators using your track, which works better than an ad people skip.', source: { label: 'sound.me', url: 'https://sound.me/' } },
    ],
  },
};

const trendData: Record<string, any> = {
  'ai-automatisering': {
    score: 93, sources: 3, growth: '+187%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'Automatisering', exclusive: true,
    cost: 'EUR 0 - 80 per maand',
    momentum: { nl: 'De vraag groeit sneller dan het aanbod van mensen die het kunnen bouwen.', en: 'Demand is growing faster than the supply of people who can build it.' },
    barrier: { nl: 'Je eerste klant betaalt pas als hij resultaat ziet. Reken op nul tot achthonderd euro in de eerste drie maanden.', en: 'Your first client only pays once they see results. Expect zero to eight hundred euro in the first three months.' },
    name: { nl: 'AI-automatisering voor bedrijven', en: 'AI automation for businesses' },
    hook: { nl: 'EUR 1.800 tot 4.500 per opdracht', en: 'EUR 1,800 to 4,500 per project' },
    summary: { nl: 'Bedrijven willen hun administratie, leadopvolging en rapportage automatiseren, maar hebben niemand die het bouwt. Een solo-uitvoerder rekent 95 tot 235 euro per uur.', en: 'Businesses want to automate admin, lead follow-up and reporting, but have nobody to build it. A solo operator charges EUR 95 to 235 an hour.' },
    why: { nl: ['Een complete klantautomatisering kost 1.800 tot 4.500 euro als vast bedrag.', 'Maandelijkse onderhoudscontracten lopen van 1.200 tot 3.800 euro.', 'Begin 2026 groeide de vraag naar AI-agent-koppelingen het hardst.'], en: ['A complete client automation costs EUR 1,800 to 4,500 as a flat fee.', 'Monthly maintenance retainers run from EUR 1,200 to 3,800.', 'Early 2026 saw the fastest growth in AI agent integrations.'] },
    audience: { nl: 'Kleine en middelgrote bedrijven met terugkerend handwerk.', en: 'Small and medium businesses with recurring manual work.' },
    moneyNote: { nl: 'Je verkoopt een besparing in uren in plaats van een product. Reken op nul tot achthonderd euro in de eerste drie maanden, daarna 1.500 tot 4.000 euro per maand zodra je vier tot acht vaste klanten hebt.', en: 'You sell saved hours rather than a product. Expect zero to eight hundred euro in the first three months, then EUR 1,500 to 4,000 a month once you have four to eight regular clients.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '20 tot 30 uur', note: 'Je leert n8n of Make zelf en bouwt je eerste workflows zonder hulp.' },
        { route: 'Betaald, met tools', hours: '8 tot 15 uur', note: 'Met een betaald account en AI-templates bouw je sneller. Je betaalt dertig tot tachtig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '20 to 30 hours', note: 'You teach yourself n8n or Make and build your first workflows.' },
        { route: 'Paid, with tools', hours: '8 to 15 hours', note: 'A paid account and AI templates let you build faster. You pay thirty to eighty euro a month.' },
      ],
    },
   money: {
      nl: [{ model: 'Automatiseringen bouwen en onderhouden', difficulty: 'Medium', time: 'Eerste betaling na twee tot zes weken', cost: 'EUR 0 - 80 per maand', stages: [{ label: 'Maand 1', value: 'EUR 0 - 800', note: 'eerste opdrachten, veel leren' }, { label: 'Maand 3 - 6', value: 'EUR 1.000 - 2.500', note: 'eerste vaste klanten' }, { label: 'Na een jaar', value: 'EUR 2.000 - 6.000', note: 'vier tot acht contracten' }], potential: 'Vast bedrag per workflow: EUR 1.800 tot 4.500. Onderhoud: EUR 150 tot 400 per klant per maand, dus EUR 1.200 tot 3.800 bij vier tot acht klanten.', steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Kies één proces dat elk bedrijf heeft, zoals leadopvolging of factuurverwerking. Je verkoopt geen techniek maar bespaarde uren.', list: ['Eén proces kiezen dat terugkomt in elke branche', 'Kiezen waarmee je bouwt: n8n, Make of Zapier', 'Een vaste prijs bepalen per workflow in plaats van een uurtarief', 'Bedrijven in je omgeving uitzoeken die dit handwerk nog met de hand doen'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Bouw het gratis na voor één bedrijf en laat het resultaat zien. Je eerste klant betaalt pas als hij het effect ziet.', list: ['Het proces gratis nabouwen voor één bedrijf uit je netwerk', 'Het resultaat meten: uren, fouten en doorlooptijd voor en na', 'Twee tot drie vergelijkbare bedrijven benaderen met dat voorbeeld', 'Vijf afspraken plannen en dezelfde uitleg gebruiken', 'Rekenen op nul tot achthonderd euro in deze maanden'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Kijk per klant wat blijft lopen en waar het misgaat. Alleen wat werkt herhaal je.', list: ['Welke workflow leverde de meeste doorverwijzingen op?', 'Bij welke klant liep het proces vast en waarom?', 'Welke uitleg overtuigde het snelst bij een nieuwe klant?', 'Wat kostte je meer uren dan je had ingeschat?', 'Je prijs bijstellen op basis van de echte bouwtijd'] },
  { n: '4', title: 'Groei', time: 'Maand 3 - 6', text: 'Ga van losse opdrachten naar vaste klanten met een onderhoudscontract.', list: ['Bij elke tevreden klant één doorverwijzing vragen', 'Een tweede proces per klant aanbieden', 'Onderhoudscontracten opzetten van 150 tot 400 euro per maand', 'Een vaste prijslijst maken zodat je niet elke keer hoeft te rekenen', 'Rekenen op tweeduizend tot zesduizend euro per maand bij vier tot acht contracten'] },
  { n: '5', title: 'Opschalen', time: 'Maand 6 - 12', text: 'Maak van je aanpak een product dat je zonder jouw uren kunt leveren.', list: ['Eigen sjablonen bouwen zodat een nieuwe klant sneller live staat', 'Samenwerken met boekhouders en IT-partijen die klanten aanbrengen', 'Een abonnement op onderhoud als hoofdinkomen nemen', 'Uitleggen wat er technisch gebeurt, zodat klanten je vertrouwen', 'Rekenen op concurrentie: AI-tools maken het bouwen makkelijker, dus onderscheid je op uitleg en resultaat'] },
],
      source: 'ai_services_2026', source2: 'ai_agency_salary_2026', source3: 'ai_consult_2026' }],
          en: [{ model: 'Building and maintaining automations', difficulty: 'Medium', time: 'First payment after two to six weeks', cost: 'EUR 0 - 80 per month', stages: [{ label: 'Month 1', value: 'EUR 0 - 800', note: 'first projects, lots of learning' }, { label: 'Month 3 - 6', value: 'EUR 1,000 - 2,500', note: 'first regular clients' }, { label: 'After a year', value: 'EUR 2,000 - 6,000', note: 'four to eight contracts' }], potential: 'Flat fee per workflow: EUR 1,800 to 4,500. Maintenance: EUR 150 to 400 per client per month, so EUR 1,200 to 3,800 with four to eight clients.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Pick one process every business has, such as lead follow-up or invoice handling. You sell saved hours, not technology.', list: ['Choose one process that returns in every sector', 'Decide what you build with: n8n, Make or Zapier', 'Set a flat price per workflow instead of an hourly rate', 'Find businesses near you still doing this by hand'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'Rebuild it free for one business and show the result. Your first client only pays once they see the effect.', list: ['Rebuild the process free for one business in your network', 'Measure the result: hours, errors and lead time before and after', 'Approach two or three similar businesses with that example', 'Book five meetings and use the same explanation', 'Expect zero to eight hundred euro in these months'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'Look per client at what keeps running and where it breaks. Repeat only what works.', list: ['Which workflow brought the most referrals?', 'At which client did the process stall, and why?', 'Which explanation convinced a new client fastest?', 'What took you more hours than you estimated?', 'Adjust your price based on the real build time'] },
  { n: '4', title: 'Grow', time: 'Month 3 - 6', text: 'Move from single projects to regular clients with a maintenance contract.', list: ['Ask every happy client for one referral', 'Offer a second process to each client', 'Set up maintenance contracts of EUR 150 to 400 a month', 'Build a fixed price list so you do not recalculate each time', 'Expect two to six thousand euro a month with four to eight contracts'] },
  { n: '5', title: 'Scale', time: 'Month 6 - 12', text: 'Turn your approach into something you can deliver without your own hours.', list: ['Build your own templates so a new client goes live faster', 'Work with accountants and IT partners who bring in clients', 'Make maintenance subscriptions your main income', 'Explain what happens technically so clients trust you', 'Expect competition: AI tools make building easier, so differentiate on explanation and results'] },
],
    source: 'ai_services_2026', source2: 'ai_agency_salary_2026', source3: 'ai_consult_2026' }],
    },
    risks: { nl: ['Klanten verwachten soms meer dan een automatisch proces kan.', 'Je moet zelf kunnen uitleggen wat er technisch gebeurt.', 'Prijsdruk zodra AI-tools het bouwen makkelijker maken.'], en: ['Clients sometimes expect more than an automated process can do.', 'You must be able to explain what happens technically.', 'Price pressure once AI tools make building easier.'] },
  },
  'kinderspeelgoed': {
    score: 83, sources: 1, growth: '+231%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'E-commerce', exclusive: true,
    cost: 'EUR 0 om te starten',
    momentum: { nl: 'De vraag naar educatief en duurzaam speelgoed groeit harder dan het aanbod in kleine niches.', en: 'Demand for educational and sustainable toys is growing faster than supply in small niches.' },
    barrier: { nl: 'Speelgoed dat je in de EU verkoopt moet de CE-markering hebben en getest zijn volgens EN 71.', en: 'Toys sold in the EU need CE marking and EN 71 testing.' },
    name: { nl: 'Educatief kinderspeelgoed', en: 'Educational kids toys' },
    hook: { nl: 'Tien tot twintig euro winst per bestelling', en: 'Ten to twenty euro profit per order' },
    summary: { nl: 'De online markt voor kinder- en babyproducten groeit met 7 tot 14 procent per jaar. Educatief en duurzaam speelgoed groeit het hardst.', en: 'The online market for kids and baby products grows 7 to 14 percent a year. Educational and sustainable toys grow fastest.' },
    why: { nl: ['Creatief speelgoed en cadeaus groeiden met 231 procent bij Europese kopers.', 'Nichesegmenten zoals Montessori-speelgoed zijn nog niet verzadigd.', 'Ouders betalen meer voor veilige en duurzame materialen.'], en: ['Creative toys and gifts grew 231 percent among European buyers.', 'Niche segments such as Montessori toys are not yet saturated.', 'Parents pay more for safe and sustainable materials.'] },
    audience: { nl: 'Ouders van kinderen tot acht jaar, en grootouders die iets persoonlijks willen geven.', en: 'Parents of children up to eight, and grandparents looking for something personal.' },
    moneyNote: { nl: 'Speelgoed heeft een hoge marge, maar je moet testen en etiketteren volgens de regels. Reken op tien tot twintig euro winst per bestelling.', en: 'Toys carry a high margin, but you must test and label according to the rules. Expect ten to twenty euro profit per order.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '15 tot 25 uur', note: 'Je fotografeert zelf, schrijft zelf teksten en verstuurt zelf.' },
        { route: 'Betaald, met tools', hours: '6 tot 12 uur', note: 'Met AI-teksten, professionele fotos en een leverancier die direct verzendt houd je alleen controle en service over.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '15 to 25 hours', note: 'You shoot photos, write copy and ship yourself.' },
        { route: 'Paid, with tools', hours: '6 to 12 hours', note: 'With AI copy, professional photos and a supplier that ships directly you keep only control and service.' },
      ],
    },
    money: {
      nl: [{ model: 'Educatief speelgoed in één niche verkopen', difficulty: 'Medium', time: 'Eerste verkoop binnen weken, marge klopt na maanden', cost: 'EUR 0 om te starten', stages: [{ label: 'Maand 1 - 2', value: 'EUR 0 - 300', note: 'testen zonder voorraad' }, { label: 'Maand 3 - 6', value: 'EUR 300 - 1.200', note: 'vaste producten' }, { label: 'Na een jaar', value: 'EUR 1.500 - 5.000', note: 'eigen voorraad en assortiment' }], potential: 'Tien tot twintig euro winst per bestelling.', steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Kies één niche, bijvoorbeeld Montessori-speelgoed, houten speelgoed of gepersonaliseerde cadeaus. Hoe smaller je begint, hoe lager je voorraadrisico.', list: ['Eén niche kiezen waarin je zelf iets herkent', 'Bij elke leverancier het CE-document en het EN 71-testrapport opvragen', 'Rekenen op 300 tot 800 euro aan de eerste voorraad', 'Vijf producten uitzoeken om mee te testen'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Test met vijf producten zonder voorraad. Zo weet je wat verkoopt voordat je geld uitgeeft.', list: ['Vijf producten testen zonder zelf in te kopen', 'Kinderen laten spelen en dat fotograferen, want dat verkoopt beter dan een productfoto', 'Productteksten schrijven die kloppen met het testrapport', 'Verkopen via je eigen site met veiligheid als hoofdargument', 'Rekenen op nul tot driehonderd euro in deze weken'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Kijk welk product blijft lopen en waarom. Alleen dat bouw je uit.', list: ['Welk product verkocht het snelst?', 'Bij welk product kwamen de meeste vragen over veiligheid?', 'Welke foto’s leverden de meeste verkopen op?', 'Welk product bleef liggen, en kwam dat door de prijs of de uitleg?', 'De producten laten vallen die niets doen'] },
  { n: '4', title: 'Groei', time: 'Maand 3 - 6', text: 'Ga van testen naar een klein assortiment dat je zelf op voorraad hebt.', list: ['Voorraad inkopen van de producten die bewezen werken', 'Levertijden kort houden, want ouders bestellen vaak last-minute', 'Terugkerende klanten een seintje geven bij nieuwe producten', 'Een tweede niche toevoegen met dezelfde aanpak', 'Rekenen op driehonderd tot twaalfhonderd euro per maand'] },
  { n: '5', title: 'Opschalen', time: 'Maand 6 - 12', text: 'Bij speelgoed bepaalt de wet hoeveel je mag verkopen, niet je marketing. Blijf daarom streng op documenten.', list: ['Alleen leveranciers met geldige testrapporten houden', 'Assortiment per leeftijd groeperen zodat ouders sneller kiezen', 'Retouren en defecten inprijzen in je marge', 'Zakelijke afnemers benaderen, zoals crèches en winkels', 'Rekenen op vijftienhonderd tot vijfduizend euro per maand met eigen voorraad'] },
],
    source: 'kids_market_2026' }],
      en: [{ model: 'Selling educational toys in one niche', difficulty: 'Medium', time: 'First sale in weeks, margin holds after months', cost: 'EUR 0 to start', stages: [{ label: 'Month 1 - 2', value: 'EUR 0 - 300', note: 'testing without stock' }, { label: 'Month 3 - 6', value: 'EUR 300 - 1,200', note: 'regular products' }, { label: 'After a year', value: 'EUR 1,500 - 5,000', note: 'own stock and range' }], potential: 'Ten to twenty euro profit per order.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Pick one niche, for example Montessori toys, wooden toys or personalised gifts. The narrower you start, the lower your stock risk.', list: ['Choose one niche you recognise yourself', 'Ask every supplier for the CE document and the EN 71 test report', 'Expect 300 to 800 euro for the first stock', 'Pick five products to test with'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'Test with five products without holding stock. That way you know what sells before you spend money.', list: ['Test five products without buying stock yourself', 'Photograph children playing with it, because that sells better than a product photo', 'Write product copy that matches the test report', 'Sell through your own site with safety as the main argument', 'Expect zero to three hundred euro in these weeks'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'See which product keeps selling and why. Build out only that one.', list: ['Which product sold fastest?', 'On which product did the most safety questions come in?', 'Which photos brought the most sales?', 'Which product stayed unsold, and was it the price or the explanation?', 'Drop the products that do nothing'] },
  { n: '4', title: 'Grow', time: 'Month 3 - 6', text: 'Move from testing to a small range you hold in stock yourself.', list: ['Buy stock of the products that proved themselves', 'Keep delivery times short, because parents order last-minute', 'Notify returning customers when new products arrive', 'Add a second niche with the same approach', 'Expect three hundred to twelve hundred euro a month'] },
  { n: '5', title: 'Scale', time: 'Month 6 - 12', text: 'With toys the law decides how much you can sell, not your marketing. So stay strict on documents.', list: ['Keep only suppliers with valid test reports', 'Group the range by age so parents choose faster', 'Price returns and defects into your margin', 'Approach business buyers such as nurseries and shops', 'Expect fifteen hundred to five thousand euro a month with your own stock'] },
],
    source: 'kids_market_2026' }],
    },
    risks: { nl: ['Zonder testrapport mag je het product niet verkopen.', 'Speelgoed met kleine onderdelen kent leeftijdsbeperkingen.', 'Defecten kosten je de volle prijs.'], en: ['Without a test report you may not sell the product.', 'Toys with small parts carry age restrictions.', 'Defects cost you the full price.'] },
  },
  'betaalde-nieuwsbrief': {
    score: 80, sources: 3, growth: '+96%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Creators', exclusive: false,
    cost: 'EUR 0 om te starten',
    momentum: { nl: 'De markt is volwassen geworden: de mediaan prijs is tien dollar per maand, en zakelijke niches verdienen het meest.', en: 'The market has matured: the median price is ten dollars a month, and business niches earn the most.' },
    barrier: { nl: 'Bij de mediaan wordt minder dan één procent van de gratis lezers betaler, dus je hebt duizenden lezers nodig. Reken op maanden schrijven zonder inkomsten.', en: 'At the median fewer than one percent of free readers convert, so you need thousands of readers. Expect months of writing without income.' },
    name: { nl: 'Betaalde nieuwsbrief', en: 'Paid newsletter' },
    hook: { nl: 'EUR 4.500 per maand bij 300 betalers', en: 'EUR 4,500 a month with 300 paying readers' },
    summary: { nl: 'Een nieuwsbrief heeft een marge boven de negentig procent: geen voorraad, geen verzending, geen team.', en: 'A newsletter carries a margin above ninety percent: no stock, no shipping, no team.' },
    why: { nl: ['Driehonderd betalende lezers van vijftien euro is 4.500 euro per maand.', 'De omzet per lezer hangt sterker af van je onderwerp dan van je aantal lezers.', 'Een zakelijk publiek betaalt vijf tot tien keer meer dan een hobbypubliek.'], en: ['Three hundred paying readers at fifteen euro is EUR 4,500 a month.', 'Revenue per reader depends more on your topic than on your list size.', 'A business audience pays five to ten times more than a hobby audience.'] },
    audience: { nl: 'Professionals die elke week een kort overzicht willen van wat er in hun vak gebeurt.', en: 'Professionals who want a short weekly overview of their field.' },
    moneyNote: { nl: 'Bij 5.000 lezers in een creators-niche levert dat ongeveer 300 euro per maand aan abonnementen op, plus sponsoring. Bij 15.000 lezers in een zakelijke niche loopt dat op tot 7.200 euro per maand.', en: 'At 5,000 readers in a creator niche that brings about EUR 300 a month in subscriptions, plus sponsorship. At 15,000 readers in a business niche that rises to EUR 7,200 a month.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '6 tot 12 uur', note: 'Je schrijft zelf en verstuurt via een gratis platform. Weinig kosten, maar je groeit langzaam.' },
        { route: 'Betaald, met tools', hours: '3 tot 6 uur', note: 'Met AI-hulp bij research en een betaald platform houd je meer tijd over voor inhoud.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '6 to 12 hours', note: 'You write and send through a free platform. Little cost, but slow growth.' },
        { route: 'Paid, with tools', hours: '3 to 6 hours', note: 'AI help on research and a paid platform leave you more time for content.' },
      ],
    },
    money: {
      nl: [{ model: 'Een betaalde nieuwsbrief in een zakelijke niche', difficulty: 'Medium', time: 'Maanden schrijven voordat het betaalt', cost: 'EUR 0 om te starten', stages: [{ label: 'Maand 1 - 3', value: 'EUR 0', note: 'lijst opbouwen, gratis afleveringen' }, { label: 'Maand 4 - 12', value: 'EUR 100 - 800', note: 'eerste betalers en sponsoring' }, { label: 'Na een jaar', value: 'EUR 1.000 - 4.500', note: 'honderd tot driehonderd betalers' }], potential: 'Driehonderd betalers van vijftien euro is 4.500 euro per maand.', steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Kies een onderwerp waar mensen geld mee verdienen, zoals prijzen in een branche, tools of aanbestedingen. Lezers betalen alleen als het hen iets oplevert.', list: ['Eén zakelijk onderwerp kiezen dat je zelf volgt', 'Bepalen wie de lezer is en wat die met de informatie doet', 'Een gratis nieuwsbrief opzetten bij beehiiv of Substack', 'Een vast ritme kiezen: elke week op dezelfde dag'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 14', text: 'Publiceer twaalf weken gratis voordat je geld vraagt. In die weken bewijs je dat je lezers iets brengt.', list: ['Twaalf weken gratis afleveringen schrijven', 'Elke editie één concreet feit of cijfer dat de lezer niet had', 'Onderwerpen vinden via TikTok Creative Center en Google Trends', 'Lezers laten antwoorden op elke editie', 'Rekenen op nul euro in deze periode'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 15 - 20', text: 'Kijk welke edities gelezen en doorgestuurd worden. Alleen die aanpak herhaal je.', list: ['Welke editie werd het vaakst geopend en doorgestuurd?', 'Bij welk onderwerp kwamen de meeste antwoorden binnen?', 'Welke dag van de week werkt het best?', 'Welke editie leverde de meeste nieuwe aanmeldingen op?', 'De onderwerpen laten vallen die niemand las'] },
  { n: '4', title: 'Groei', time: 'Maand 5 - 12', text: 'Zet een betaald niveau aan en verkoop sponsoring aan bedrijven die je lezers al kennen.', list: ['Een betaald niveau aanzetten van tien tot vijftien euro per maand', 'Betaling regelen via Stripe of Mollie', 'Sponsoring verkopen aan bedrijven die je lezers al kennen', 'Elke maand meten hoeveel lezers betaler worden', 'Rekenen op honderd tot achthonderd euro per maand'] },
  { n: '5', title: 'Opschalen', time: 'Jaar 1 - 2', text: 'Honderd betalers verdienen meer dan duizend lezers die niets betalen. Ga voor betalende lezers, niet voor aantallen.', list: ['Het betaalde niveau aantrekkelijker maken dan het gratis niveau', 'Een archief opzetten als reden om te betalen', 'Samenwerken met andere nieuwsbrieven in dezelfde branche', 'Sponsortarieven verhogen zodra je lijst groot genoeg is', 'Rekenen op duizend tot vierduizend euro per maand bij driehonderd betalers'] },
],
    source: 'newletter_2026', source2: 'newsletter_earn_2026', source3: 'community_2026' }],
      en: [{ model: 'A paid newsletter in a business niche', difficulty: 'Medium', time: 'Months of writing before it pays', cost: 'EUR 0 to start', stages: [{ label: 'Month 1 - 3', value: 'EUR 0', note: 'building a list, free issues' }, { label: 'Month 4 - 12', value: 'EUR 100 - 800', note: 'first paying readers and sponsorship' }, { label: 'After a year', value: 'EUR 1,000 - 4,500', note: 'a hundred to three hundred paying readers' }], potential: 'Three hundred paying readers at fifteen euro is EUR 4,500 a month.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Pick a topic people make money from, such as prices in a sector, tools or tenders. Readers only pay if it brings them something.', list: ['Choose one business topic you follow yourself', 'Decide who the reader is and what they do with the information', 'Set up a free newsletter with beehiiv or Substack', 'Choose a fixed rhythm: the same day every week'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 14', text: 'Publish for free for twelve weeks before asking for money. In those weeks you prove the newsletter is worth it.', list: ['Write twelve weeks of free issues', 'One concrete fact or figure per issue the reader did not have', 'Find topics through TikTok Creative Center and Google Trends', 'Ask readers to reply to every issue', 'Expect zero euro in this period'] },
  { n: '3', title: 'Optimise', time: 'Week 15 - 20', text: 'See which issues get read and forwarded. Repeat only that approach.', list: ['Which issue was opened and forwarded most?', 'On which topic did the most replies come in?', 'Which day of the week works best?', 'Which issue brought the most new sign-ups?', 'Drop the topics nobody read'] },
  { n: '4', title: 'Grow', time: 'Month 5 - 12', text: 'Turn on a paid tier and sell sponsorship to businesses that already know your readers.', list: ['Turn on a paid tier at ten to fifteen euro a month', 'Set up payment with Stripe or Mollie', 'Sell sponsorship to businesses that already know your readers', 'Measure monthly how many readers convert', 'Expect a hundred to eight hundred euro a month'] },
  { n: '5', title: 'Scale', time: 'Year 1 - 2', text: 'A hundred paying readers earn more than a thousand who pay nothing. Go for paying readers, not numbers.', list: ['Make the paid tier more attractive than the free one', 'Build an archive as a reason to pay', 'Work with other newsletters in the same sector', 'Raise your sponsor rates once your list is big enough', 'Expect one to four thousand euro a month with three hundred paying readers'] },
],
   source: 'newletter_2026', source2: 'newsletter_earn_2026', source3: 'community_2026' }],
    },
    risks: { nl: ['De helft van de nieuwsbrieven verdient niets terug.', 'Je moet wekelijks blijven schrijven.', 'Lezers zeggen op na zes tot twintig maanden.'], en: ['Half of all newsletters earn nothing back.', 'You must keep writing weekly.', 'Subscribers churn after six to twenty months.'] },
  },
  'gta-6-shorts': {
    score: 92, sources: 3, growth: '+148%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'Creators', exclusive: true,
    cost: 'EUR 0 - 40 per maand',
    momentum: { nl: 'Groeit al acht weken op een rij, nog geen teken van afvlakking.', en: 'Growing for eight weeks straight, no sign of levelling off yet.' },
    barrier: { nl: 'YouTube betaalt pas uit vanaf duizend abonnees en tien miljoen Shorts-views in negentig dagen. Dat duurt bij dagelijkse Shorts vaak maanden.', en: 'YouTube only pays out from a thousand subscribers and ten million Shorts views in ninety days. That often takes months.' },
    name: { nl: 'GTA 6 Shortskanaal', en: 'GTA 6 Shorts channel' },
    hook: { nl: 'EUR 500 tot 2.500 per maand na zes maanden', en: 'EUR 500 to 2,500 per month after six months' },
    summary: { nl: 'Korte videos over GTA 6 op YouTube Shorts, TikTok en Instagram Reels trekken massaal kijkers, terwijl het aanbod aan goede kanalen nog klein is.', en: 'Short videos about GTA 6 on YouTube Shorts, TikTok and Instagram Reels attract huge audiences, while the supply of good channels is still small.' },
    why: { nl: ['De game is aangekondigd en de zoekinteresse groeit maanden voor de release.', 'Shorts-algoritmes belonen nieuwe onderwerpen met veel kijkers.', 'Er zijn nog weinig kanalen die zich volledig op dit onderwerp richten.'], en: ['The game is announced and search interest grows months before release.', 'Shorts algorithms reward new topics with high reach.', 'Few channels focus entirely on this topic yet.'] },
    audience: { nl: 'Gamers van 16 tot 34 jaar, en creators die snel willen groeien op korte video.', en: 'Gamers aged 16 to 34, and creators who want fast growth on short video.' },
    moneyNote: { nl: 'Shorts betalen in Europa ongeveer 0,04 tot 0,06 euro per 1.000 views. Het geld komt uit sponsoring, eigen producten en langere videos.', en: 'Shorts pay about EUR 0.04 to 0.06 per 1,000 views in Europe. The money comes from sponsorship, your own products and longer videos.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '15 tot 25 uur', note: 'Elke dag twee tot drie videos maken kost je een uur of drie per dag, zeven dagen per week.' },
        { route: 'Betaald, met tools', hours: '5 tot 10 uur', note: 'Met betaalde sjablonen, een clipper en AI-ondertitels gaat het sneller. Je betaalt twintig tot veertig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '15 to 25 hours', note: 'Two to three videos a day costs about three hours daily, seven days a week.' },
        { route: 'Paid, with tools', hours: '5 to 10 hours', note: 'Paid templates, a clipper and AI captions speed it up. You pay twenty to forty euro a month.' },
      ],
    },
        money: {
      nl: [{ model: 'YouTube Shorts-kanaal', difficulty: 'Easy', time: 'Maanden tot uitbetaling, sponsoring kan eerder', cost: 'EUR 0 - 40 per maand', stages: [{ label: 'Maand 1', value: 'EUR 0', note: 'opbouwen, nog geen inkomsten' }, { label: 'Maand 3 - 6', value: 'EUR 80 - 800', note: 'eerste sponsorbijdragen' }, { label: 'Na een jaar', value: 'EUR 500 - 2.500', note: 'kanaal en deals lopen' }], potential: 'Advertenties alleen: EUR 40 tot 60 per miljoen views. Sponsoring is de snellere route.', steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Bepaal de identiteit van je kanaal. Maak geen algemeen GTA 6-kanaal dat willekeurige gameplay uploadt, maar kies een herkenbare formule: entertainment en discoveries.', list: ['Kanaalnaam, profielfoto en banner bepalen', 'Vijf vaste categorieën vastleggen: funny moments, realisme en NPC-gedrag, facts en discoveries, vergelijkingen met eerdere GTA\'s, en GTA 6 Online-updates', 'Montagetemplate ontwikkelen met vast lettertype en herkenbare kleuren', 'Rechten en monetisatiemogelijkheden controleren'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Elke short moet een reden geven om te blijven kijken. Werk met een vaste opbouw van dertig seconden en test verschillende hooks.', list: ['Opbouw: 0-2 sec sterke hook, 2-7 sec situatie, 7-20 sec de interessantste beelden, 20-27 sec de verrassing, 27-30 sec korte afsluiting of loop', 'Hooks die werken: "99% van de spelers miste dit", "dit had ik niet verwacht", "wacht tot je ziet wat er gebeurt"', 'Twee tot drie shorts per dag, mits je de kwaliteit vasthoudt', 'Verticale 9:16-video, snelle cuts, geen lange intro\'s, ondertiteling', 'Rekenen op 250 euro advertentiebudget per campagne, bovenop je maandelijkse kosten'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Maak van iedere week een testweek. Analyseer elke zondag wat werkt en herhaal alleen dat.', list: ['Welke short haalde de meeste views?', 'Welke had de langste kijktijd?', 'Welke werd het vaakst opnieuw bekeken?', 'Bij welke video swipen mensen het snelst weg?', 'Welke video leverde de meeste abonnees op?', 'Slecht presterende formats aanpassen of laten vallen'] },
  { n: '4', title: 'Groei', time: 'Maand 3 - 6', text: 'Ga van losse video\'s naar series. Wie blijft hangen, komt terug voor hetzelfde onderdeel.', list: ['Consistent publiceren, ook als een week minder gaat', 'Series ontwikkelen, bijvoorbeeld "verborgen details" als vaste rubriek', 'Reacties gebruiken als bron voor nieuwe onderwerpen', 'Meer nadruk op de formats die bewezen werken', 'Rekenen op tachtig tot achthonderd euro per maand uit sponsoring'] },
  { n: '5', title: 'Opschalen', time: 'Maand 6 - 12', text: 'Bouw aan inkomsten, niet alleen aan views. Let op de drempels en op de rechten van het spel.', list: ['Advertentie-inkomsten via Shorts: duizend abonnees plus tien miljoen geldige weergaven in negentig dagen, of vierduizend geldige publieke kijkuren', 'Vanaf 2027 gaan de drempels omhoog naar twintig miljoen shorts-weergaven en achtduizend kijkuren', 'Productieproces verbeteren zodat je meer shorts in dezelfde tijd maakt', 'Community opbouwen en aanvullende inkomsten onderzoeken, zoals sponsoring', 'Rekenen op vijfhonderd tot 2.500 euro per maand na een jaar, met sponsoring als snellere route dan advertenties', 'Copyright-risico: zoek de commerciële gebruiksrechten van Rockstar uit voordat je voor advertentie-inkomsten gaat'] },
],     source: 'air_media_shorts_2026', source2: 'yt_monetization_2026', source3: 'yt_sponsor_2026' }],
            en: [{ model: 'YouTube Shorts channel', difficulty: 'Easy', time: 'Months before payout, sponsorship can come sooner', cost: 'EUR 0 - 40 per month', stages: [{ label: 'Month 1', value: 'EUR 0', note: 'building, no income yet' }, { label: 'Month 3 - 6', value: 'EUR 80 - 800', note: 'first sponsor deals' }, { label: 'After a year', value: 'EUR 500 - 2,500', note: 'channel and deals running' }], potential: 'Ads alone: EUR 40 to 60 per million views. Sponsorship is the faster route.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Decide your channel identity. Not a general GTA 6 channel uploading random gameplay, but a recognisable formula: entertainment and discoveries.', list: ['Pick the channel name, profile picture and banner', 'Lock in five fixed categories: funny moments, realism and NPC behaviour, facts and discoveries, comparisons with earlier GTA games, and GTA 6 Online updates', 'Build an editing template with a fixed font and recognisable colours', 'Check the rights and the monetisation rules'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'Every Short must give a reason to keep watching. Work with a fixed thirty-second structure and test different hooks.', list: ['Structure: 0-2 sec strong hook, 2-7 sec the situation, 7-20 sec the best footage, 20-27 sec the payoff, 27-30 sec a short ending or loop', 'Hooks that work: "99% of players missed this", "I did not expect this", "wait until you see what happens"', 'Two to three Shorts a day, as long as you hold the quality', 'Vertical 9:16 video, fast cuts, no long intros, subtitles', 'Budget EUR 250 per clip campaign on top of your monthly costs'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'Make every week a test week. Analyse every Sunday what works and repeat only that.', list: ['Which Short got the most views?', 'Which had the longest watch time?', 'Which was rewatched most?', 'Which video do people swipe away from fastest?', 'Which video brought the most subscribers?', 'Adjust or drop the formats that underperform'] },
  { n: '4', title: 'Grow', time: 'Month 3 - 6', text: 'Move from single videos to series. People who stay come back for the same segment.', list: ['Publish consistently, even in a weaker week', 'Build series, such as "hidden details" as a fixed segment', 'Use comments as a source for new subjects', 'Put more weight on the formats that proved themselves', 'Expect eighty to eight hundred euro a month from sponsorship'] },
  { n: '5', title: 'Scale', time: 'Month 6 - 12', text: 'Build income, not only views. Watch the thresholds and the rights to the game.', list: ['Shorts ad income: a thousand subscribers plus ten million valid views in ninety days, or four thousand valid public watch hours', 'From 2027 the thresholds rise to twenty million Shorts views and eight thousand watch hours', 'Improve the production process so you make more Shorts in the same time', 'Build a community and look into extra income such as sponsorship', 'Expect five hundred to 2,500 euro a month after a year, with sponsorship as the faster route than ads', 'Copyright risk: check Rockstar\'s commercial usage rights before you aim for ad income'] },
],    source: 'air_media_shorts_2026', source2: 'yt_monetization_2026', source3: 'yt_sponsor_2026' }],
          
    risks: { nl: ['Concurrentie neemt snel toe rond de release.', 'Beelden kunnen auteursrechtelijk beschermd zijn.', 'Het onderwerp kan na de hype snel wegzakken.'], en: ['Competition rises fast around release.', 'Footage may be protected by copyright.', 'Interest may fade quickly after the hype.'] },
  },
  'ai-video-verkopen': {
    score: 88, growth: '+121%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Technologie', exclusive: true,
    cost: 'EUR 0 - 100 per maand',
    momentum: { nl: 'Groeit nog, maar het aanbod neemt sneller toe dan de vraag.', en: 'Still growing, but supply is rising faster than demand.' },
    barrier: { nl: 'Je eerste klant betaalt pas als je laat zien dat je het kunt. Reken op twee tot vier weken tot je eerste betaalde video.', en: 'Your first client only pays once you show them you can do it. Expect two to four weeks to your first paid video.' },
    name: { nl: 'AI-video als dienst', en: 'AI video as a service' },
    hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' },
    summary: { nl: 'Bedrijven willen dagelijks korte videos, maar hebben geen editor. Met AI-tools maak je die in minuten en verkoop je ze per stuk of als maandpakket.', en: 'Businesses want daily short videos but have no editor. With AI tools you make them in minutes.' },
    why: { nl: ['AI-videotools worden snel goedkoper en makkelijker.', 'Platforms belonen dagelijkse, korte content.', 'Het tekort aan betaalbare editors blijft groot.'], en: ['AI video tools are getting cheaper and easier fast.', 'Platforms reward daily, short-form content.', 'The shortage of affordable editors remains large.'] },
    audience: { nl: 'Horeca, kapsalons, sportscholen en webshops zonder videoteam.', en: 'Restaurants, hair salons, gyms and webshops without a video team.' },
    moneyNote: { nl: 'Bedrijven betalen per video, niet per maand. Een studio vraagt 200 tot 400 euro per video en 250 tot 1.190 euro per maand voor een contentpakket.', en: 'Businesses pay per video, not per month. A studio charges EUR 200 to 400 per video and EUR 250 to 1,190 per month.' },
    work: {
      nl: [
        { route: 'Gratis, zelf filmen', hours: '12 tot 20 uur', note: 'Je filmt zelf en monteert zelf. Meer werk, maar vaak geloofwaardiger bij lokale klanten.' },
        { route: 'Betaald, met AI-tools', hours: '4 tot 10 uur', note: 'Met avatar, AI-stem en automatische ondertitels maak je in een uur wat anders een dag kost. Je betaalt zestig tot honderd euro per maand.' },
      ],
      en: [
        { route: 'Free, filming yourself', hours: '12 to 20 hours', note: 'You film and edit yourself. More work, but often more credible with local clients.' },
        { route: 'Paid, with AI tools', hours: '4 to 10 hours', note: 'An avatar, AI voice and auto captions turn a day of work into an hour. You pay sixty to a hundred euro a month.' },
      ],
    },
    money: {
      nl: [{ model: 'AI-video als dienst voor lokale bedrijven', difficulty: 'Medium', time: 'Twee tot vier weken tot eerste betaling', cost: 'EUR 0 - 100 per maand', stages: [{ label: 'Maand 1', value: 'EUR 200 - 800', note: 'eerste losse klanten' }, { label: 'Maand 2 - 6', value: 'EUR 800 - 2.500', note: 'terugkerende klanten' }, { label: 'Na een jaar', value: 'EUR 5.000 - 10.000', note: 'vaste pakketten' }], potential: 'Per video EUR 200 - 400. Maandretainer EUR 250 - 1.190.', steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Kies één branche waarin je de beelden begrijpt, zoals restaurants, makelaars of sportscholen. Je verkoopt een video die klanten oplevert, geen mooie video op zich.', list: ['Eén branche kiezen waar je iets van snapt', 'Bepalen wat de video moet doen: reserveringen, bezichtigingen of leden', 'Je gereedschap opzetten met gratis tools', 'Een voorbeeldvideo maken voor drie bedrijven, onbetaald', 'Een prijs bepalen per video van 200 tot 400 euro'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Laat het resultaat zien in plaats van te vertellen wat je kunt. De eerste opdracht levert binnen een week.', list: ['De voorbeeldvideo persoonlijk laten zien, niet per mail', 'Vijf hooks van maximaal acht woorden per video schrijven', 'Eerste opdracht binnen een week opleveren', 'Na oplevering om een review vragen', 'Rekenen op 200 tot 800 euro in de eerste maand'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Meet wat de video’s van je klanten opleveren en gebruik dat als verkoopargument.', list: ['Welke video leverde de klant de meeste aanvragen op?', 'Welke haak werkte het best in de eerste twee seconden?', 'Bij welk type bedrijf ging de verkoop het snelst?', 'Wat kostte je meer uren dan je had ingeschat?', 'Je prijs bijstellen op basis van de echte montagetijd'] },
  { n: '4', title: 'Groei', time: 'Maand 3 - 6', text: 'Ga van losse video’s naar een maandpakket, zodat je elke maand hetzelfde verdient.', list: ['Een maandpakket van twaalf video’s aanbieden', 'Terugkerende klanten voorrang geven boven nieuwe', 'Eén vaste stijl per klant ontwikkelen', 'Uitbreiden naar een tweede branche met dezelfde aanpak', 'Rekenen op 800 tot 2.500 euro per maand'] },
  { n: '5', title: 'Opschalen', time: 'Maand 6 - 12', text: 'Maak het werk voorspelbaar zodat je meer klanten aankan zonder meer uren te maken.', list: ['Sjablonen bouwen per branche en per videoformaat', 'Je gereedschap pas uitbreiden als je klanten hebt', 'Een tweede partij inschakelen voor montage als het te druk wordt', 'Vaste pakketten met een duidelijke prijslijst op je site zetten', 'Rekenen op 5.000 tot 10.000 euro per maand met vaste pakketten'] },
],
    source: 'spain_ai_2026' }],
      en: [{ model: 'AI video as a service for local businesses', difficulty: 'Medium', time: 'Two to four weeks to first payment', cost: 'EUR 0 - 100 per month', stages: [{ label: 'Month 1', value: 'EUR 200 - 800', note: 'first single clients' }, { label: 'Month 2 - 6', value: 'EUR 800 - 2,500', note: 'returning clients' }, { label: 'After a year', value: 'EUR 5,000 - 10,000', note: 'fixed packages' }], potential: 'Per video EUR 200 - 400. Monthly retainer EUR 250 - 1,190.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Pick one sector whose footage you understand, such as restaurants, estate agents or gyms. You sell a video that brings in customers, not a pretty video.', list: ['Choose one sector you know something about', 'Decide what the video must do: bookings, viewings or members', 'Set up your tools using free programmes', 'Make a sample video for three businesses, unpaid', 'Set a price of EUR 200 to 400 per video'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'Show the result instead of talking about what you can do. The first job is delivered within a week.', list: ['Show the sample video in person, not by email', 'Write five hooks of at most eight words per video', 'Deliver the first job within a week', 'Ask for a review after delivery', 'Expect EUR 200 to 800 in the first month'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'Measure what your videos bring clients and use that as your sales argument.', list: ['Which video brought the client the most enquiries?', 'Which hook worked best in the first two seconds?', 'With which type of business did the sale go fastest?', 'What took you more hours than you estimated?', 'Adjust your price based on the real editing time'] },
  { n: '4', title: 'Grow', time: 'Month 3 - 6', text: 'Move from single videos to a monthly package, so you earn the same every month.', list: ['Offer a monthly package of twelve videos', 'Give returning clients priority over new ones', 'Develop one fixed style per client', 'Expand to a second sector with the same approach', 'Expect EUR 800 to 2,500 a month'] },
  { n: '5', title: 'Scale', time: 'Month 6 - 12', text: 'Make the work predictable so you can take on more clients without more hours.', list: ['Build templates per sector and per video format', 'Only expand your tools once you have clients', 'Bring in a second party for editing when it gets busy', 'Put fixed packages with a clear price list on your site', 'Expect EUR 5,000 to 10,000 a month with fixed packages'] },
],
    source: 'spain_ai_2026' }],
    },
    risks: { nl: ['Veel aanbod met dezelfde tools, dus prijsdruk.', 'Platforms kunnen AI-content minder bereik geven.', 'Kwaliteit valt op als je niets aanpast.'], en: ['Lots of supply with the same tools, so price pressure.', 'Platforms may reduce reach for AI content.', 'Quality shows if you do not add your own touch.'] },
  },
  'tiktok-shop-europa': {
    score: 86, sources: 2, growth: '+76%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'E-commerce', exclusive: true,
    cost: 'EUR 0 - 50 per maand',
    momentum: { nl: 'Nieuwe markt, versnelt nog steeds.', en: 'New market, still accelerating.' },
    barrier: { nl: 'Commissie wordt pas uitbetaald als de bestelling is geleverd en de retourtermijn voorbij is.', en: 'Commission is only paid once the order is delivered and the return window has passed.' },
    name: { nl: 'TikTok Shop verkopen', en: 'Selling on TikTok Shop' },
    hook: { nl: 'Commissie van 9 tot 18 procent', en: 'Commission of 9 to 18 percent' },
    summary: { nl: 'TikTok Shop is in juni 2026 geopend in Nederland, Polen, Belgie en Oostenrijk. De omzet in deze nieuwe markten groeide met 76 procent in een maand.', en: 'TikTok Shop opened in the Netherlands, Poland, Belgium and Austria in June 2026. Revenue in these new markets grew 76 percent in a month.' },
    why: { nl: ['Zes nieuwe Europese markten samen goed voor 33,3 miljoen euro in 30 dagen.', 'Nederland is met 8,0 miljoen euro de tweede markt, met 89 procent groei.', 'Bijna 70 procent van de verkopen loopt via affiliate-creators.'], en: ['Six new European markets together good for EUR 33.3 million in 30 days.', 'The Netherlands is the second market at EUR 8.0 million, growing 89 percent.', 'Almost 70 percent of sales run through affiliate creators.'] },
    audience: { nl: 'Kleine webshops, creators met een publiek, en merken die een nieuw kanaal zoeken.', en: 'Small webshops, creators with an audience, and brands looking for a new channel.' },
    moneyNote: { nl: 'Affiliate-commissies lopen van 1 tot 80 procent, met een mediaan van 9 procent. Op een product van 30 euro is dat ongeveer 2,70 euro.', en: 'Affiliate commissions run from 1 to 80 percent, with a median of 9 percent. On a EUR 30 product that is about EUR 2.70.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '10 tot 18 uur', note: 'Elke dag een video maken en zelf samples regelen is elke dag een uur of twee werk.' },
        { route: 'Betaald, met tools', hours: '4 tot 8 uur', note: 'Met sjablonen, een clipper en betaalde advertenties bereik je sneller meer kopers. Je betaalt twintig tot vijftig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '10 to 18 hours', note: 'Making a video daily and arranging samples yourself is an hour or two every day.' },
        { route: 'Paid, with tools', hours: '4 to 8 hours', note: 'Templates, a clipper and paid ads reach more buyers faster. You pay twenty to fifty euro a month.' },
      ],
    },
    money: {
      nl: [{ model: 'Affiliate-verkoper voor bestaande merken', difficulty: 'Easy', time: 'Vier tot acht weken tot eerste uitbetaling', cost: 'EUR 0 - 50 per maand', stages: [{ label: 'Maand 1 - 2', value: 'EUR 0 - 200', note: 'opbouwen en eerste verkopen' }, { label: 'Maand 3 - 6', value: 'EUR 300 - 1.500', note: 'videos die blijven verkopen' }, { label: 'Na een jaar', value: 'EUR 2.000 - 10.000', note: 'meerdere producten' }], potential: 'Commissie 9 tot 18 procent per verkoop.', steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Kies één categorie waarin je zelf iets kunt uitleggen, zoals keukengerei, huisdieren of sport. Je verkoopt via je uitleg, niet via de prijs.', list: ['Eén categorie kiezen waar je verstand van hebt', 'Producten zoeken met een commissie boven de tien procent', 'Je account koppelen aan TikTok Shop', 'Een vaste vorm kiezen: prijs of deal in de eerste seconde in beeld'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Publiceer dagelijks een korte video van vijftien tot dertig seconden. Meer video’s betekent meer kansen op één die verkoopt.', list: ['Samples aanvragen bij de merken waar je mee wilt werken', 'Dagelijks één video van 15 tot 30 seconden publiceren', 'Elke video openen met de prijs of de deal in beeld', 'Reageren op elke vraag in de comments', 'Rekenen op nul tot tweehonderd euro in deze weken'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Na twee weken zie je welke video’s verkopen. Alleen die aanpak herhaal je, de rest laat je vallen.', list: ['Welke video verkocht het meest?', 'Bij welk product was de commissie het hoogst?', 'Welke eerste seconde zorgde dat mensen bleven kijken?', 'Welk product werd veel bekeken maar niet gekocht?', 'De categorieën laten vallen waar niets uit komt'] },
  { n: '4', title: 'Groei', time: 'Maand 3 - 6', text: 'Ga van losse video’s naar vaste producten waar je bekend om staat.', list: ['Eén product per week uitlichten in plaats van elke dag iets anders', 'Terugkomen op producten die het goed deden', 'Een vaste reeks maken, bijvoorbeeld "budget keukengerei"', 'Commissies vergelijken en alleen de beste merken houden', 'Rekenen op driehonderd tot vijftienhonderd euro per maand'] },
  { n: '5', title: 'Opschalen', time: 'Maand 6 - 12', text: 'Commissies worden pas uitbetaald als de bestelling geleverd is en de retourtermijn voorbij is. Houd daar rekening mee.', list: ['Minder video’s maar met meer opbrengst per video', 'Samenwerken met merken waar je vaker mee verkocht hebt', 'Een tweede categorie toevoegen met dezelfde aanpak', 'Retouren en btw per land bijhouden, want die regels verschillen', 'Rekenen op tweeduizend tot tienduizend euro per maand met meerdere producten'] },
],
    source: 'medialabs_2026', source2: 'lengow_2026' }],
      en: [{ model: 'Affiliate seller for existing brands', difficulty: 'Easy', time: 'Four to eight weeks to first payout', cost: 'EUR 0 - 50 per month', stages: [{ label: 'Month 1 - 2', value: 'EUR 0 - 200', note: 'building and first sales' }, { label: 'Month 3 - 6', value: 'EUR 300 - 1,500', note: 'videos that keep selling' }, { label: 'After a year', value: 'EUR 2,000 - 10,000', note: 'several products' }], potential: 'Commission 9 to 18 percent per sale.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Pick one category you can explain yourself, such as kitchen gear, pets or sport. You sell through your explanation, not through price.', list: ['Choose one category you understand', 'Find products with commission above ten percent', 'Connect your account to TikTok Shop', 'Pick a fixed format: price or deal on screen in the first second'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'Publish a short video of fifteen to thirty seconds daily. More videos means more chances of one that sells.', list: ['Request samples from the brands you want to work with', 'Publish one 15 to 30 second video daily', 'Open every video with the price or the deal on screen', 'Reply to every question in the comments', 'Expect zero to two hundred euro in these weeks'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'After two weeks you see which videos sell. Repeat only that approach and drop the rest.', list: ['Which video sold the most?', 'On which product was the commission highest?', 'Which first second kept people watching?', 'Which product got views but no sales?', 'Drop the categories that bring nothing'] },
  { n: '4', title: 'Grow', time: 'Month 3 - 6', text: 'Move from single videos to fixed products you become known for.', list: ['Highlight one product a week instead of something new daily', 'Return to the products that did well', 'Build a fixed series, such as "budget kitchen gear"', 'Compare commissions and keep only the best brands', 'Expect three hundred to fifteen hundred euro a month'] },
  { n: '5', title: 'Scale', time: 'Month 6 - 12', text: 'Commission is only paid once the order is delivered and the return window has passed. Keep that in mind.', list: ['Fewer videos but more revenue per video', 'Work with the brands you have sold most for', 'Add a second category with the same approach', 'Track returns and VAT per country, as the rules differ', 'Expect two to ten thousand euro a month with several products'] },
],
    source: 'medialabs_2026', source2: 'lengow_2026' }],
    },
    risks: { nl: ['Commissies kunnen per maand veranderen.', 'Retouren gaan van je commissie af.', 'Vergunningen en btw-regels per land verschillen.'], en: ['Commission rates can change each month.', 'Returns are deducted from your commission.', 'Permits and VAT rules differ per country.'] },
  },
  'tweedehands-mode': {
    score: 84, sources: 1, growth: '+18%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Duurzaamheid', exclusive: true,
    cost: 'EUR 200 - 500 eenmalig',
    momentum: { nl: 'Groot en stabiel, groeit langzaam maar zeker.', en: 'Large and stable, growing slowly but surely.' },
    barrier: { nl: 'De eerste weken gaan op aan inkopen, fotograferen en online zetten. Pas bij voldoende voorraad wordt het een vast bedrag per maand.', en: 'The first weeks go into sourcing, photographing and listing. Only with enough stock does it become a steady monthly amount.' },
    name: { nl: 'Tweedehands mode', en: 'Pre-owned fashion' },
    hook: { nl: 'EUR 2.380 netto per maand na een jaar', en: 'EUR 2,380 net per month after a year' },
    summary: { nl: 'Tweedehands mode groeit sneller dan nieuwe kleding. De Europese markt is 17,3 miljard euro en groeit met 8,5 procent per jaar.', en: 'Pre-owned fashion is growing faster than new clothing. The European market is EUR 17.3 billion and grows 8.5 percent a year.' },
    why: { nl: ['De Europese markt groeit naar 26 miljard euro in 2030.', 'Jonge kopers zitten het sterkst in tweedehands, tot 91 procent in Frankrijk.', 'Online groeit het hardst en pakt aandeel van offline.'], en: ['The European market grows to EUR 26 billion by 2030.', 'Young buyers are strongest in second-hand, up to 91 percent in France.', 'Online grows fastest and takes share from offline.'] },
    audience: { nl: 'Kopers onder 34 jaar, en verkopers die hun kast willen opruimen.', en: 'Buyers under 34, and sellers who want to clear out their wardrobe.' },
    moneyNote: { nl: 'Een verkoper met 400 items en 25 procent maandelijkse doorverkoop haalt ongeveer 2.380 euro netto per maand, maar dat is pas na maanden opbouwen.', en: 'A seller with 400 items and 25 percent monthly sell-through takes about EUR 2,380 net per month, but only after months of building.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '20 tot 30 uur', note: 'Inkopen, fotograferen, beschrijven en verzenden doe je allemaal zelf.' },
        { route: 'Betaald, met tools', hours: '10 tot 18 uur', note: 'Met een advertentieprogramma zet je in een keer op Vinted en Depop. Je betaalt tien tot dertig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '20 to 30 hours', note: 'Sourcing, photographing, describing and shipping are all yours.' },
        { route: 'Paid, with tools', hours: '10 to 18 hours', note: 'A listing app puts items on Vinted and Depop at once. You pay ten to thirty euro a month.' },
      ],
    },
    money: {
      nl: [{ model: 'Inkopen bij groothandel en online verkopen', difficulty: 'Medium', time: 'Eerste verkoop binnen weken, vast inkomen na maanden', cost: 'EUR 200 - 500 eenmalig', stages: [{ label: 'Maand 1', value: 'EUR 100 - 400', note: 'weinig items, eerste verkopen' }, { label: 'Maand 3 - 6', value: 'EUR 500 - 1.500', note: 'voorraad groeit' }, { label: 'Na een jaar', value: 'EUR 2.000 - 4.500', note: 'honderden items online' }], potential: 'Marge is hoog: inkoop is vaak een derde van de verkoopprijs.', steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Kies één categorie, bijvoorbeeld denim of kinderkleding. Hoe smaller je begint, hoe sneller je weet wat verkoopt.', list: ['Eén categorie kiezen waarin je zelf iets herkent', 'Een groothandel zoeken die per partij levert', 'Bepalen wat je marge moet zijn: inkoop is vaak een derde van de verkoopprijs', 'Een werkplek inrichten waar je kunt fotograferen'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Begin met een kleine partij en zet dezelfde items op meerdere platforms tegelijk. Zo mis je geen kopers.', list: ['Een eerste partij inkopen en elk kledingstuk meten', 'Fotograferen in dezelfde stijl: zelfde achtergrond en licht', 'Dezelfde items tegelijk op Vinted en Depop zetten', 'Binnen twee dagen verzenden, want daar krijg je je reviews van', 'Rekenen op honderd tot vierhonderd euro in deze weken'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Kijk per item wat blijft liggen en wat snel weggaat. Wat blijft liggen, koop je niet meer in.', list: ['Welke categorie verkocht het snelst?', 'Bij welke prijs bleef een item liggen?', 'Welke foto’s leverden de meeste vragen op?', 'Wat kostte je meer tijd dan je dacht: fotograferen of verzenden?', 'Inkoop-, verkoop- en verzendkosten per item bijhouden in een spreadsheet'] },
  { n: '4', title: 'Groei', time: 'Maand 3 - 6', text: 'Ga van losse partijen naar een voorraad die je zelf kent en waar klanten terug voor komen.', list: ['Terugkerende kopers een seintje geven bij nieuwe items', 'Eén vaste dag per week vrijhouden voor fotograferen', 'Vaker inkopen bij dezelfde groothandel voor betere prijzen', 'Onverkochte voorraad afprijzen of in bundels verkopen', 'Rekenen op vijfhonderd tot vijftienhonderd euro per maand'] },
  { n: '5', title: 'Opschalen', time: 'Maand 6 - 12', text: 'Ruimte en tijd worden je grens, niet de vraag. Los dat op voordat je groter gaat.', list: ['Kleding per categorie sorteren zodat je sneller vindt', 'Verzendkosten en tarieven jaarlijks vergelijken', 'Beschadigde items eerlijk omschrijven, want daar komt je beoordeling vandaan', 'Een tweede platforms toevoegen als je voorraad groot genoeg is', 'Rekenen op tweeduizend tot vierduizend euro per maand bij honderden items online'] },
],
     source: 'messina_2026' }],
      en: [{ model: 'Wholesale sourcing and selling online', difficulty: 'Medium', time: 'First sale in weeks, steady income after months', cost: 'EUR 200 - 500 one-off', stages: [{ label: 'Month 1', value: 'EUR 100 - 400', note: 'few items, first sales' }, { label: 'Month 3 - 6', value: 'EUR 500 - 1,500', note: 'stock growing' }, { label: 'After a year', value: 'EUR 2,000 - 4,500', note: 'hundreds of items listed' }], potential: 'Margins are high: sourcing is often a third of the sale price.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Pick one category, such as denim or kids clothing. The narrower you start, the faster you learn what sells.', list: ['Choose one category you recognise yourself', 'Find a wholesaler who sells in batches', 'Decide your margin: sourcing is often a third of the sale price', 'Set up a spot where you can photograph'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'Start with a small batch and list the same items on several platforms at once. That way you miss no buyers.', list: ['Buy a first batch and measure every garment', 'Photograph in the same style: same background and light', 'List the same items on Vinted and Depop at once', 'Ship within two days, because that is where your reviews come from', 'Expect a hundred to four hundred euro in these weeks'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'See per item what stays unsold and what goes fast. What stays unsold, you stop buying.', list: ['Which category sold fastest?', 'At which price did an item stay unsold?', 'Which photos brought the most questions?', 'What took more time than you thought: photographing or shipping?', 'Track sourcing, sale and shipping costs per item in a spreadsheet'] },
  { n: '4', title: 'Grow', time: 'Month 3 - 6', text: 'Move from single batches to stock you know, with customers who come back.', list: ['Notify returning buyers when new items go up', 'Keep one fixed day a week for photographing', 'Buy more often from the same wholesaler for better prices', 'Discount or bundle unsold stock', 'Expect five hundred to fifteen hundred euro a month'] },
  { n: '5', title: 'Scale', time: 'Month 6 - 12', text: 'Space and time become your limit, not demand. Solve that before you grow further.', list: ['Sort clothing by category so you find things faster', 'Compare shipping costs and rates every year', 'Describe damaged items honestly, because that is where your rating comes from', 'Add a second platform once your stock is big enough', 'Expect two to four thousand euro a month with hundreds of items listed'] },
],
    source: 'messina_2026' }],
    },
    risks: { nl: ['Onverkochte voorraad kost geld en ruimte.', 'Fotos en verzending kosten veel tijd.', 'Kleding kan beschadigd aankomen.'], en: ['Unsold stock costs money and space.', 'Photos and shipping take a lot of time.', 'Items may arrive damaged.'] },
  },
  'hervulbare-schoonmaak': {
    score: 81, sources: 1, growth: '+10,4%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Duurzaamheid', exclusive: false,
    cost: 'EUR 1.000 - 3.000 eenmalig',
    momentum: { nl: 'Regelmatige groei, gedreven door strengere verpakkingsregels.', en: 'Steady growth, driven by tighter packaging rules.' },
    barrier: { nl: 'Je koopt eerst in en moet een producent vinden voordat je iets kunt verkopen. Reken op een paar maanden voordat de eerste klanten komen.', en: 'You buy stock and find a producer before you can sell anything. Expect a few months before the first customers arrive.' },
    name: { nl: 'Hervulbare schoonmaak', en: 'Refillable cleaning' },
    hook: { nl: 'Duitsland groeit 14,5 procent per jaar', en: 'Germany grows 14.5 percent a year' },
    summary: { nl: 'Hervulbare en waterloze schoonmaakproducten groeien hard, omdat Europese regels rond verpakking vanaf augustus 2026 strenger worden.', en: 'Refillable and waterless cleaning products are growing fast, as European packaging rules tighten from August 2026.' },
    why: { nl: ['De markt groeit van 5,62 miljard dollar in 2025 naar 6,21 miljard in 2026.', 'Europese verpakkingsregels stimuleren hervulbare verpakkingen.', 'Duitsland groeit 14,5 procent per jaar.'], en: ['The market grows from USD 5.62 billion in 2025 to 6.21 billion in 2026.', 'European packaging rules push refillable packaging.', 'Germany grows 14.5 percent a year.'] },
    audience: { nl: 'Huishoudens die op verpakking willen besparen, en bedrijven met schoonmaakpersoneel.', en: 'Households looking to cut packaging, and businesses with cleaning staff.' },
    moneyNote: { nl: 'Dit is een markt met vaste herhaalaankopen, dus de omzet per klant is lager maar terugkerend. Reken op 20 tot 30 euro per klant per maand.', en: 'This is a market with repeat purchases, so revenue per customer is lower but recurring. Expect EUR 20 to 30 per customer per month.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '25 tot 35 uur', note: 'Inkopen, etiketten maken, verzenden en klanten helpen doe je allemaal zelf.' },
        { route: 'Betaald, met tools', hours: '12 tot 20 uur', note: 'Een leverancier die direct verzendt scheelt veel uren. Je betaalt dertig tot tachtig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '25 to 35 hours', note: 'Buying, making labels, shipping and helping customers are all yours.' },
        { route: 'Paid, with tools', hours: '12 to 20 hours', note: 'A supplier that ships directly saves many hours. You pay thirty to eighty euro a month.' },
      ],
    },
    money: {
      nl: [{ model: 'Eigen merk voor hervulbare schoonmaakmiddelen', difficulty: 'Hard', time: 'Maanden, door inkoop en productie', cost: 'EUR 1.000 - 3.000 eenmalig', stages: [{ label: 'Maand 1 - 3', value: 'EUR 0', note: 'product ontwikkelen' }, { label: 'Maand 4 - 9', value: 'EUR 500 - 2.000', note: 'eerste klanten' }, { label: 'Na een jaar', value: 'EUR 3.000 - 8.000', note: 'abonnementen lopen' }], potential: 'Bij herhaalaankopen bouw je omzet op per klant.', steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Begin met drie producten, bijvoorbeeld allesreiniger, glasreiniger en ontkalker. Meer producten betekent meer voorraad en meer uitleg.', list: ['Drie producten kiezen waar je zelf mee schoonmaakt', 'Een producent zoeken die tabletten of concentraten levert', 'Uitzoeken welke regels gelden voor verpakking en etiketten', 'Een prijs bepalen per navulling en per startpakket'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Verkoop eerst een startpakket met een herbruikbare fles. Daarna pas de navulling, want die herhaalt zich.', list: ['Een startpakket samenstellen: fles plus drie tabletten', 'Een eenvoudige pagina maken met uitleg en prijs', 'Vijf sportscholen of kantoren benaderen voor een zakelijk pakket', 'Zelf verzenden en de verzendkosten eerlijk doorrekenen', 'Rekenen op nul euro in de eerste maanden, want je koopt eerst in'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Kijk welke producten mensen opnieuw bestellen. Alleen die houd je in het assortiment.', list: ['Welk product werd het vaakst opnieuw besteld?', 'Bij welke prijs ging het startpakket het best?', 'Hoeveel klanten bestelden binnen drie maanden een tweede keer?', 'Welke vragen kregen klanten, en welke uitleg miste op de pagina?', 'De producten laten vallen die niemand opnieuw koopt'] },
  { n: '4', title: 'Groei', time: 'Maand 4 - 9', text: 'Zet een navulabonnement op. Daarmee weet je elke maand wat er binnenkomt.', list: ['Een abonnement aanbieden van 20 tot 30 euro per maand', 'Vaste bezorgmomenten kiezen, bijvoorbeeld elke zes weken', 'Zakelijke klanten een factuur sturen in plaats van een online betaling', 'Sportscholen, kantoren en schoonmaakbedrijven als vaste afnemers winnen', 'Rekenen op vijfhonderd tot tweeduizend euro per maand'] },
  { n: '5', title: 'Opschalen', time: 'Maand 9 - 18', text: 'Dit werkt alleen als klanten blijven. Blijf daarom op de herhaalaankoop richten, niet op eenmalige verkopen.', list: ['Inkoop bundelen bij één producent voor lagere prijzen', 'Etiketten en verpakking professioneel laten maken', 'Een vierde product toevoegen als klanten daarom vragen', 'Vergunningen en regels rond chemische producten opnieuw controleren', 'Rekenen op drieduizend tot achtduizend euro per maand als de abonnementen lopen'] },
],
    source: 'tbrc_2026' }],
      en: [{ model: 'Your own refillable cleaning brand', difficulty: 'Hard', time: 'Months, due to sourcing and production', cost: 'EUR 1,000 - 3,000 one-off', stages: [{ label: 'Month 1 - 3', value: 'EUR 0', note: 'developing the product' }, { label: 'Month 4 - 9', value: 'EUR 500 - 2,000', note: 'first customers' }, { label: 'After a year', value: 'EUR 3,000 - 8,000', note: 'subscriptions running' }], potential: 'Repeat purchases build revenue per customer.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Start with three products, for example all-purpose cleaner, glass cleaner and descaler. More products means more stock and more explanation.', list: ['Choose three products you clean with yourself', 'Find a producer of tablets or concentrates', 'Check the rules for packaging and labels', 'Set a price per refill and per starter kit'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'Sell a starter kit with a reusable bottle first. The refill comes after, because that is what repeats.', list: ['Put together a starter kit: bottle plus three tablets', 'Build a simple page with the explanation and the price', 'Approach five gyms or offices for a business pack', 'Ship yourself and charge shipping costs honestly', 'Expect zero euro in the first months, because you buy stock first'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'See which products people reorder. Keep only those in your range.', list: ['Which product was reordered most?', 'At which price did the starter kit sell best?', 'How many customers ordered a second time within three months?', 'What did customers ask, and what was missing from your page?', 'Drop the products nobody reorders'] },
  { n: '4', title: 'Grow', time: 'Month 4 - 9', text: 'Set up a refill subscription. That way you know what comes in every month.', list: ['Offer a subscription of EUR 20 to 30 a month', 'Choose fixed delivery moments, for example every six weeks', 'Invoice business clients instead of taking online payment', 'Win gyms, offices and cleaning companies as regular buyers', 'Expect five hundred to two thousand euro a month'] },
  { n: '5', title: 'Scale', time: 'Month 9 - 18', text: 'This only works if customers stay. So keep focusing on the repeat purchase, not on one-off sales.', list: ['Bundle your buying with one producer for lower prices', 'Have labels and packaging made professionally', 'Add a fourth product if customers ask for it', 'Recheck permits and the rules around chemical products', 'Expect three to eight thousand euro a month once the subscriptions run'] },
],
    source: 'tbrc_2026' }],
    },
    risks: { nl: ['Vergunningen en regels rond chemische producten.', 'Opstartkosten zijn hoger dan bij diensten.', 'Grote merken zitten al in deze markt.'], en: ['Permits and rules around chemical products.', 'Startup costs are higher than for services.', 'Large brands are already in this market.'] },
  },
  'refurbished-inkopen': {
    score: 79, sources: 1, growth: '+42%', phaseKey: 'saturated',
    phase: { nl: 'Verzadigd', en: 'Saturated' }, cat: 'E-commerce', exclusive: false,
    cost: 'EUR 200 - 500 eenmalig',
    momentum: { nl: 'Groeit nog, maar steeds langzamer.', en: 'Still growing, but slower each month.' },
    barrier: { nl: 'Je koopt eerst toestellen in voordat je iets verkoopt, en defecte toestellen kosten je geld.', en: 'You buy devices before you sell anything, and faulty devices cost you money.' },
    name: { nl: 'Refurbished doorverkopen', en: 'Reselling refurbished' },
    hook: { nl: 'Brutomarge rond 38 procent', en: 'Gross margin around 38 percent' },
    summary: { nl: 'Gecertificeerde marktplaatsen voor refurbished elektronica groeien, omdat kopers premium kwaliteit willen tegen een lagere prijs.', en: 'Certified refurbished electronics marketplaces are growing, as buyers want premium quality at a lower price.' },
    why: { nl: ['Prijzen van nieuwe toestellen blijven hoog.', 'Duurzaamheid wordt een aankoopargument.', 'Garantie en keuring maken tweedehands betrouwbaar.'], en: ['Prices of new devices stay high.', 'Sustainability becomes a buying argument.', 'Warranty and grading make second-hand reliable.'] },
    audience: { nl: 'Prijsbewuste kopers, studenten, en bedrijven die apparatuur inkopen.', en: 'Price-conscious buyers, students, and businesses buying equipment.' },
    moneyNote: { nl: 'De verkoop van refurbished smartphones steeg 38 procent in 2025 en nog eens 39,4 procent in het eerste kwartaal van 2026. Reken op tien tot dertig euro winst per toestel.', en: 'Refurbished smartphone sales rose 38 percent in 2025 and another 39.4 percent in the first quarter of 2026. Expect ten to thirty euro profit per device.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '15 tot 25 uur', note: 'Testen, fotograferen, beschrijven en verzenden doe je zelf.' },
        { route: 'Betaald, met tools', hours: '8 tot 15 uur', note: 'Testsoftware en een groothandel die direct levert schelen tijd.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '15 to 25 hours', note: 'Testing, photographing, describing and shipping are yours.' },
        { route: 'Paid, with tools', hours: '8 to 15 hours', note: 'Test software and a wholesaler that delivers directly save time.' },
      ],
    },
    money: {
      nl: [{ model: 'Inkopen en doorverkopen per categorie', difficulty: 'Medium', time: 'Een tot twee maanden tot je marge klopt', cost: 'EUR 200 - 500 eenmalig', stages: [{ label: 'Maand 1', value: 'EUR 100 - 400', note: 'eerste toestellen' }, { label: 'Maand 3 - 6', value: 'EUR 500 - 1.500', note: 'vaste aanvoer' }, { label: 'Na een jaar', value: 'EUR 2.000 - 6.000', note: 'eigen voorraad en garantie' }], potential: 'Tien tot dertig euro winst per toestel.',steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Kies één categorie, bijvoorbeeld laptops van één merk. Hoe smaller je begint, hoe beter je de prijzen kent en hoe minder fouten je maakt.', list: ['Eén categorie kiezen waarin je de prijzen kent', 'Bepalen welke staat je wel en niet verkoopt', 'Testsoftware van de fabrikant klaarzetten', 'Rekenen op tien tot dertig euro winst per toestel'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Koop alleen met garantie en test elk toestel meteen bij binnenkomst. Een defect toestel kost je meer dan de winst op drie anderen.', list: ['Een eerste kleine partij inkopen bij een groothandel', 'Elk toestel direct testen: accu, scherm, camera en verbinding', 'De staat eerlijk beschrijven en krassen fotograferen', 'Zelf drie maanden garantie geven, want dat verkoopt', 'Rekenen op honderd tot vierhonderd euro in deze weken'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Kijk per categorie waar je marge vandaan komt en waar je verlies lijdt. Alleen de winstgevende categorieën houd je.', list: ['Bij welk type toestel was je marge het hoogst?', 'Hoeveel toestellen kwamen defect aan en wat kostte dat?', 'Welke omschrijving leverde de minste vragen en klachten op?', 'Verkocht je sneller met of zonder garantie erbij?', 'De winst van de eerste maanden opzij zetten voor defecte toestellen'] },
  { n: '4', title: 'Groei', time: 'Maand 3 - 6', text: 'Ga van losse inkoop naar een vaste aanvoer, zodat je weet wat er binnenkomt.', list: ['Een vaste leverancier zoeken die per partij levert', 'Toestellen per merk en type op voorraad houden', 'Terugkerende kopers een seintje geven bij nieuwe voorraad', 'Zakelijke afnemers benaderen voor meerdere toestellen tegelijk', 'Rekenen op vijfhonderd tot vijftienhonderd euro per maand'] },
  { n: '5', title: 'Opschalen', time: 'Maand 6 - 12', text: 'Dit is een markt waarin de ruimte grotendeels bezet is. Je wint op betrouwbaarheid en garantie, niet op de laagste prijs.', list: ['Eerlijk over de staat blijven beschrijven, want daar komen je beoordelingen vandaan', 'Administratie bijhouden van serienummers en garantietermijnen', 'Alleen inkopen waarop je nog genoeg marge haalt', 'Concurrentie van grote platforms vermijden door sneller te leveren', 'Rekenen op tweeduizend tot zesduizend euro per maand met eigen voorraad en garantie'] },
],
    source: 'inside_retail_2026' }],
      en: [{ model: 'Buy and resell within one category', difficulty: 'Medium', time: 'One to two months before your margin holds', cost: 'EUR 200 - 500 one-off', stages: [{ label: 'Month 1', value: 'EUR 100 - 400', note: 'first devices' }, { label: 'Month 3 - 6', value: 'EUR 500 - 1,500', note: 'steady supply' }, { label: 'After a year', value: 'EUR 2,000 - 6,000', note: 'own stock and warranty' }], potential: 'Ten to thirty euro profit per device.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Pick one category, for example laptops of a single brand. The narrower you start, the better you know the prices and the fewer mistakes you make.', list: ['Choose one category whose prices you know', 'Decide which condition you will and will not sell', 'Set up the manufacturer test software', 'Expect ten to thirty euro profit per device'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'Only buy with warranty and test every device on arrival. One faulty device costs you more than the profit on three others.', list: ['Buy a first small batch from a wholesaler', 'Test every device at once: battery, screen, camera and connectivity', 'Describe the condition honestly and photograph scratches', 'Give three months of your own warranty, because that sells', 'Expect a hundred to four hundred euro in these weeks'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'See per category where your margin comes from and where you take a loss. Keep only the profitable categories.', list: ['On which type of device was your margin highest?', 'How many devices arrived faulty, and what did that cost?', 'Which description brought the fewest questions and complaints?', 'Did you sell faster with or without warranty included?', 'Set the first months of profit aside for faulty devices'] },
  { n: '4', title: 'Grow', time: 'Month 3 - 6', text: 'Move from single purchases to a steady supply, so you know what comes in.', list: ['Find a regular supplier who delivers in batches', 'Keep stock per brand and model', 'Notify returning buyers when new stock arrives', 'Approach business buyers for several devices at once', 'Expect five hundred to fifteen hundred euro a month'] },
  { n: '5', title: 'Scale', time: 'Month 6 - 12', text: 'This is a market where most of the room is taken. You win on reliability and warranty, not on the lowest price.', list: ['Keep describing the condition honestly, because that is where your ratings come from', 'Track serial numbers and warranty periods in your admin', 'Only buy when you still make enough margin', 'Avoid competition from large platforms by shipping faster', 'Expect two to six thousand euro a month with your own stock and warranty'] },
],
    source: 'inside_retail_2026' }],
    },
    risks: { nl: ['Defecte toestellen zorgen voor kosten en klachten.', 'Concurrentie van grote platforms met lagere prijzen.', 'Regels rond garantie vragen administratie.'], en: ['Faulty devices create costs and complaints.', 'Competition from large platforms with lower prices.', 'Warranty rules require administration.'] },
  },
  'somatische-wellness': {
    score: 76, sources: 1, growth: '+64%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'Wellness', exclusive: false,
    cost: 'EUR 0 om te starten',
    momentum: { nl: 'Vroeg en snel stijgend, nog weinig aanbod.', en: 'Early and rising fast, still little supply.' },
    barrier: { nl: 'Je eerste betalende klant komt pas als mensen je vertrouwen. Reken op vier tot acht weken van eerste video tot eerste betaalde sessie.', en: 'Your first paying client only comes once people trust you. Expect four to eight weeks from first video to first paid session.' },
    name: { nl: 'Somatische wellness', en: 'Somatic wellness' },
    hook: { nl: 'EUR 60 tot 120 per sessie', en: 'EUR 60 to 120 per session' },
    summary: { nl: 'Consumenten keren zich af van biohacking en zoeken somatische en traditionele praktijken. Tegelijk zetten ze menselijke content op nummer een.', en: 'Consumers are turning away from biohacking towards somatic and traditional practices.' },
    why: { nl: ['Somatische praktijken vervangen biohacking op sociale media.', 'Consumenten noemen menselijke content de belangrijkste prioriteit.', '61 procent ziet vaak AI-reclame en wantrouwt die.'], en: ['Somatic practices are replacing biohacking on social media.', 'Consumers call human content the top priority.', '61 percent often see AI ads and distrust them.'] },
    audience: { nl: 'Mensen tussen 25 en 45 die aan lichaamsbewustzijn werken, en therapeuten die online willen werken.', en: 'People aged 25 to 45 working on body awareness, and therapists wanting to work online.' },
    moneyNote: { nl: 'Menselijkheid maakt hier het verschil. Wie zelf op camera staat verslaat geautomatiseerde content, en dat maakt hogere prijzen mogelijk.', en: 'Humanity is the difference here. Someone who appears on camera beats automated content.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '10 tot 18 uur', note: 'Filmen, monteren, publiceren en sessies geven doe je zelf.' },
        { route: 'Betaald, met tools', hours: '6 tot 12 uur', note: 'Een boekingssysteem en automatische betaling schelen administratie.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '10 to 18 hours', note: 'Filming, editing, publishing and running sessions are yours.' },
        { route: 'Paid, with tools', hours: '6 to 12 hours', note: 'A booking system and automatic payment save admin.' },
      ],
    },
    money: {
      nl: [{ model: 'Online begeleiding of cursus', difficulty: 'Medium', time: 'Vier tot acht weken tot eerste betaling', cost: 'EUR 0 om te starten', stages: [{ label: 'Maand 1', value: 'EUR 100 - 500', note: 'eerste losse sessies' }, { label: 'Maand 2 - 6', value: 'EUR 500 - 2.000', note: 'vaste clienten' }, { label: 'Na een jaar', value: 'EUR 2.000 - 8.000', note: 'trajecten en groepen' }], potential: 'Een sessie levert 60 tot 120 euro op. Een groepscursus met tien deelnemers is 500 euro per ronde.', steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Kies één concreet probleem dat je oplost, zoals spanning in de nek, slecht slapen of ademhaling bij stress. Niet "ik doe iets met lichaamswerk", maar één klacht.', list: ['Eén probleem kiezen waar mensen naar zoeken', 'Bepalen wat een sessie kost: 60 tot 120 euro', 'Uitzoeken welke regels gelden voor gezondheidsclaims', 'Een boekingssysteem opzetten met Calendly'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Mensen moeten jou eerst vertrouwen voordat ze betalen. Laat daarom zien hoe je werkt voordat je iets verkoopt.', list: ['Tien korte videos maken waarin je laat zien hoe je werkt', 'Zelf in beeld komen, want dat werkt hier beter dan een AI-presentator', 'De eerste drie sessies tegen een lagere prijs aanbieden in ruil voor een review', 'Geluid testen voordat de eerste sessie begint', 'Rekenen op honderd tot vijfhonderd euro in deze maanden'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Kijk welke video’s en welke sessies het meest opleveren. Alleen die aanpak herhaal je.', list: ['Welke video leverde de meeste aanmeldingen op?', 'Bij welk probleem bleven mensen het langst klant?', 'Wat vroegen mensen in de eerste sessie, en wat miste je uitleg?', 'Hoeveel sessies zei iemand af, en waarom?', 'Welke prijs voelde goed en welke te hoog?'] },
  { n: '4', title: 'Groei', time: 'Maand 2 - 6', text: 'Ga van losse sessies naar een traject, zodat mensen langer blijven en jij niet elke maand nieuwe klanten hoeft te zoeken.', list: ['Een traject van vier sessies verkopen in plaats van losse sessies', 'Vaste clienten een terugkerend moment geven', 'Om een review vragen na de laatste sessie', 'Een korte wachtlijst opbouwen voordat je iets nieuws start', 'Rekenen op vijfhonderd tot tweeduizend euro per maand'] },
  { n: '5', title: 'Opschalen', time: 'Maand 6 - 12', text: 'Start pas met een groepscursus als je een wachtlijst hebt. Met tien deelnemers verdien je vijfhonderd euro per ronde.', list: ['Een groepscursus opzetten zodra er een wachtlijst is', 'Automatisch betalen regelen via Mollie of Stripe', 'Je mag niet claimen dat je iets geneest: houd de uitleg bij wat je doet', 'Onderscheid je van aanbieders zonder opleiding door je achtergrond te noemen', 'Rekenen op tweeduizend tot achtduizend euro per maand met trajecten en groepen'] },
],
    source: 'sprout_2026' }],
      en: [{ model: 'Online guidance or a course', difficulty: 'Medium', time: 'Four to eight weeks to first payment', cost: 'EUR 0 to start', stages: [{ label: 'Month 1', value: 'EUR 100 - 500', note: 'first single sessions' }, { label: 'Month 2 - 6', value: 'EUR 500 - 2,000', note: 'regular clients' }, { label: 'After a year', value: 'EUR 2,000 - 8,000', note: 'programmes and groups' }], potential: 'A session brings EUR 60 to 120. A group course with ten participants is EUR 500 per round.', steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Pick one concrete problem you solve, such as neck tension, poor sleep or breathing under stress. Not "I do something with bodywork", but one complaint.', list: ['Choose one problem people search for', 'Decide what a session costs: EUR 60 to 120', 'Check the rules that apply to health claims', 'Set up a booking system with Calendly'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'People must trust you before they pay. So show how you work before you sell anything.', list: ['Make ten short videos showing how you work', 'Appear on camera yourself, because that works better here than an AI presenter', 'Offer the first three sessions at a lower price in return for a review', 'Test your audio before the first session', 'Expect a hundred to five hundred euro in these months'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'See which videos and which sessions bring the most. Repeat only that approach.', list: ['Which video brought the most bookings?', 'On which problem did people stay clients longest?', 'What did people ask in the first session, and what was missing from your explanation?', 'How many sessions did someone cancel, and why?', 'Which price felt right and which too high?'] },
  { n: '4', title: 'Grow', time: 'Month 2 - 6', text: 'Move from single sessions to a programme, so people stay longer and you do not have to find new clients each month.', list: ['Sell a programme of four sessions instead of single ones', 'Give regular clients a returning slot', 'Ask for a review after the last session', 'Build a short waiting list before you start anything new', 'Expect five hundred to two thousand euro a month'] },
  { n: '5', title: 'Scale', time: 'Month 6 - 12', text: 'Only start a group course once you have a waiting list. With ten participants you earn five hundred euro per round.', list: ['Set up a group course once there is a waiting list', 'Automate payment through Mollie or Stripe', 'You cannot claim you cure anything: keep the wording to what you do', 'Stand out from untrained providers by naming your background', 'Expect two to eight thousand euro a month with programmes and groups'] },
],
    source: 'sprout_2026' }],
    },
    risks: { nl: ['Gezondheidsclaims zijn aan regels gebonden.', 'Je moet zelf zichtbaar durven zijn.', 'De markt is vol met niet-opgeleide aanbieders.'], en: ['Health claims are bound by rules.', 'You have to be visible yourself.', 'The market is full of untrained providers.'] },
  },
  'muziek-ai-persona': {
    score: 82, sources: 3, growth: '+58%', phaseKey: 'growing',
    phase: { nl: 'Volop kans', en: 'Wide open' }, cat: 'Creators', exclusive: true,
    cost: 'EUR 0 - 40 per maand',
    momentum: { nl: 'De markt groeit, en het algoritme is vervangen door betaald bereik dat je zelf stuurt.', en: 'The market is growing, and the algorithm has been replaced by paid reach you control yourself.' },
    barrier: { nl: 'Spotify houdt AI-persona\'s buiten de aanbevelingen, dus je eerste luisteraars komen uit betaald bereik. Reken op twee tot drie maanden voordat je iets terugziet.', en: 'Spotify keeps AI personas out of recommendations, so your first listeners come from paid reach. Expect two to three months before you see anything back.' },
    name: { nl: 'Muziek AI persona', en: 'Music AI persona' },
    hook: { nl: 'EUR 0,003 tot 0,005 per stream, plus advertentie-inkomsten', en: 'EUR 0.003 to 0.005 per stream, plus ad income' },
    summary: { nl: 'Een AI-persona is een artiestennaam met een verzonnen gezicht en een eigen stem, waaronder je muziek uitbrengt die je met AI maakt. Lounge, jazz house en lo-fi werken het best: die muziek heeft geen tekst die een video overstemt en past onder reizen, koken en interieur, dus merken en creators gebruiken hem graag.', en: 'An AI persona is an artist name with a made-up face and its own voice, under which you release music you make with AI. Lounge, jazz house and lo-fi work best: that music has no lyrics competing with a video and fits travel, cooking and interior content, so brands and creators use it gladly.' },
    why: { nl: ['AI-muziek is toegestaan op Spotify en wordt hetzelfde uitbetaald als menselijke muziek.', 'Het gratis algoritme is dicht, maar betaald bereik werkt nog: 1 tot 1,50 dollar per duizend views.', 'Het genre met weinig tekst is het makkelijkst te gebruiken in andermans videos.', 'De beste AI-muziektool van dit moment geeft de rechten ook op de gratis laag.'], en: ['AI music is allowed on Spotify and paid the same as human music.', 'The free algorithm is closed, but paid reach still works: USD 1 to 1.50 per thousand views.', 'The genre with little lyrics is easiest to use inside other people\'s videos.', 'The best AI music tool right now grants rights even on its free tier.'] },
    audience: { nl: 'Creators die een muzieklabel in hun eentje willen runnen, en iedereen die een tweede inkomstenstroom zoekt naast video- of designwerk.', en: 'Creators who want to run a music label on their own, and anyone looking for a second income stream alongside video or design work.' },
    moneyNote: { nl: 'Een stream levert 0,003 tot 0,005 euro op. 100.000 streams is dus 300 tot 500 euro, terwijl de promotie daarvan 250 tot 350 euro kost. De winst zit in de tweede laag: advertentie-inkomsten uit Shorts en verkoop van licenties aan merken die jouw nummer in hun content gebruiken.', en: 'A stream pays 0.003 to 0.005 euro. So 100,000 streams is 300 to 500 euro, while promoting them costs 250 to 350 euro. The profit sits in the second layer: ad income from Shorts and licensing your track to brands that use it in their content.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '12 tot 20 uur', note: 'Muziek maken in Treblo, videos monteren in CapCut en zelf posten kost je elke dag een uur of twee.' },
        { route: 'Betaald, met tools', hours: '6 tot 12 uur', note: 'Een clip-campagne laat honderden creators je nummer gebruiken, en een distributiepartij zet je release op alle platformen. Je betaalt twintig tot veertig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '12 to 20 hours', note: 'Making music in Treblo, editing videos in CapCut and posting yourself costs an hour or two daily.' },
        { route: 'Paid, with tools', hours: '6 to 12 hours', note: 'A clip campaign gets hundreds of creators using your track, and a distributor puts your release on every platform. You pay twenty to forty euro a month.' },
      ],
    },
    money: {
      nl: [{
        model: 'Eigen muzieklabel onder een AI-persona',
        difficulty: 'Medium',
        time: 'Twee tot drie maanden tot de eerste uitbetaling',
        cost: 'EUR 0 - 40 per maand',
        stages: [
          { label: 'Maand 1', value: 'EUR 0', note: 'persona opbouwen en twintig nummers maken' },
          { label: 'Maand 2 - 4', value: 'EUR 100 - 600', note: 'eerste advertentie-inkomsten uit Shorts' },
          { label: 'Na een jaar', value: 'EUR 1.000 - 4.000', note: 'streams lopen door en licenties komen erbij' },
        ],
        potential: 'Een stream is 0,003 tot 0,005 euro. Advertentie-inkomsten en licenties verdienen het meest.',
        steps: [
  { n: '1', title: 'Fundament', time: 'Week 1 - 2', text: 'Kies één genre met weinig tekst, zoals lounge, jazz house of lo-fi. Muziek zonder tekst past onder reizen, koken en interieur, en dat is precies waar merken hem willen gebruiken.', list: ['Eén genre kiezen waarin je twintig nummers kunt maken', 'Een artiestennaam en gezicht bedenken die duidelijk verzonnen zijn, niet een bestaande artiest', 'Twintig nummers maken in Treblo voordat je iets publiceert', 'Een distributeur kiezen voor Spotify, Apple Music en Deezer'] },
  { n: '2', title: 'Lancering', time: 'Week 3 - 6', text: 'Spotify houdt AI-persona\'s buiten de aanbevelingen, dus je eerste luisteraars komen uit betaald bereik dat je zelf stuurt.', list: ['Release via de distributeur online zetten', 'Een TikTok- en een YouTube-account openen bij je muziek', 'Dagelijks een korte video posten bij één van je nummers', 'Start met 250 euro een clip-campagne en betaal ongeveer 1 euro per duizend views', 'Rekenen op nul tot zeshonderd euro in deze maanden'] },
  { n: '3', title: 'Optimaliseren', time: 'Week 7 - 10', text: 'Kijk welk nummer blijft hangen en zet je hele budget daarop. Eén nummer doet het werk van twintig.', list: ['Welk nummer wordt het vaakst helemaal afgeluisterd?', 'Welke video leverde de meeste nieuwe volgers op?', 'Bij welke clip-campagne was de prijs per duizend views het laagst?', 'Welk genre of tempo werkt beter dan je dacht?', 'De nummers die niets doen laten vallen'] },
  { n: '4', title: 'Groei', time: 'Maand 3 - 6', text: 'Ga van losse nummers naar een herkenbare sound waar mensen op terugkomen.', list: ['Een vaste stijl per kanaal ontwikkelen', 'Nummers in serie uitbrengen, bijvoorbeeld elke twee weken één', 'Streams blijven doorlopen, dus je oudste nummers blijven verdienen', 'Volgers meenemen naar je streamingprofiel', 'Rekenen op duizend tot vierduizend euro per maand na een jaar'] },
  { n: '5', title: 'Opschalen', time: 'Maand 6 - 12', text: 'Het geld zit niet in streams maar in licenties. Streams betalen 0,003 tot 0,005 euro, een licentie voor andermans content betaalt meer.', list: ['Restaurants, hotels en reisaccounts benaderen met een licentie voor je nummer', 'Eén vast contactpersoon per merk onderhouden', 'Nummers leveren die speciaal voor hun content zijn gemaakt', 'Een tweede persona opzetten als de eerste loopt', 'Rekenen op licenties als grootste inkomstenbron, niet de streams'] },
],
        source: 'treblo_2026', source2: 'soundme_2026', source3: 'musicpromo_2026',
      }],
      en: [{
        model: 'Your own music label under an AI persona',
        difficulty: 'Medium',
        time: 'Two to three months to the first payout',
        cost: 'EUR 0 - 40 per month',
        stages: [
          { label: 'Month 1', value: 'EUR 0', note: 'building the persona and making twenty tracks' },
          { label: 'Month 2 - 4', value: 'EUR 100 - 600', note: 'first ad income from Shorts' },
          { label: 'After a year', value: 'EUR 1,000 - 4,000', note: 'streams keep running and licences add up' },
        ],
        potential: 'A stream is 0.003 to 0.005 euro. Ad income and licences earn the most.',
        steps: [
  { n: '1', title: 'Foundation', time: 'Week 1 - 2', text: 'Pick one genre with little lyrics, such as lounge, jazz house or lo-fi. Music without lyrics fits travel, cooking and interior content, which is exactly where brands want it.', list: ['Choose one genre you can make twenty tracks in', 'Invent an artist name and face that are clearly made up, not an existing artist', 'Make twenty tracks in Treblo before you publish anything', 'Pick a distributor for Spotify, Apple Music and Deezer'] },
  { n: '2', title: 'Launch', time: 'Week 3 - 6', text: 'Spotify keeps AI personas out of recommendations, so your first listeners come from paid reach you control yourself.', list: ['Release through the distributor', 'Open a TikTok and a YouTube account alongside your music', 'Post a short video daily on one of your tracks', 'Start a clip campaign with EUR 250 and pay about EUR 1 per thousand views', 'Expect zero to six hundred euro in these months'] },
  { n: '3', title: 'Optimise', time: 'Week 7 - 10', text: 'See which track sticks and put your whole budget on that one. One track does the work of twenty.', list: ['Which track is played through most often?', 'Which video brought the most new followers?', 'In which clip campaign was the price per thousand views lowest?', 'Which genre or tempo works better than you expected?', 'Drop the tracks that do nothing'] },
  { n: '4', title: 'Grow', time: 'Month 3 - 6', text: 'Move from single tracks to a recognisable sound people come back to.', list: ['Develop one fixed style per channel', 'Release in series, for example one every two weeks', 'Streams keep running, so your oldest tracks keep earning', 'Bring followers to your streaming profile', 'Expect one to four thousand euro a month after a year'] },
  { n: '5', title: 'Scale', time: 'Month 6 - 12', text: 'The money is not in streams but in licences. Streams pay 0.003 to 0.005 euro, a licence for someone else\'s content pays more.', list: ['Approach restaurants, hotels and travel accounts with a licence for your track', 'Keep one fixed contact per brand', 'Deliver tracks made specifically for their content', 'Start a second persona once the first one runs', 'Expect licences to be your main income, not the streams'] },
],
        source: 'treblo_2026', source2: 'soundme_2026', source3: 'musicpromo_2026',
      }],
    },
    risks: {
      nl: [
        'Spotify houdt AI-persona\'s standaard buiten alle aanbevelingen. Het gratis algoritme dat de grote namen groot maakte, is voor jou dicht.',
        'Daarom werk je met betaald bereik: 1 tot 1,50 dollar per duizend views, en dat geld moet je eerst zelf neerleggen.',
        'Een stem die een bestaande artiest nabootst wordt verwijderd zodra die artiest daarom vraagt.',
        'Streams verdienen bijna niet meer dan de promotie kost. Zonder advertentie-inkomsten of licenties blijft het verlies.',
        'Spotify verwijdert massa-uploads en duplicaten. Publiceer daarom twintig goede nummers, niet tweehonderd varianten.',
      ],
      en: [
        'Spotify keeps AI personas out of all recommendations. The free algorithm that made the big names big is closed to you.',
        'That is why you work with paid reach: USD 1 to 1.50 per thousand views, and you must front that money yourself.',
        'A voice that imitates an existing artist is removed as soon as that artist asks.',
        'Streams barely earn more than promotion costs. Without ad income or licences, it stays a loss.',
        'Spotify removes mass uploads and duplicates. Publish twenty good tracks, not two hundred variants.',
      ],
    },
  },
};

const ui = {
  nl: {
    back: 'Terug naar trends', score: 'Tasis Opportunity Score', growth: 'Groei', phase: 'Fase',
    cost: 'Startkosten', time: 'Realistische termijn', why: 'Waarom deze kans nu werkt', audience: 'Voor wie',
    money: 'Hoe je hiermee geld verdient', moneyNote: 'Waar het geld vandaan komt',
    barrier: 'Wat je tegenhoudt in het begin', tools: 'Wat je nodig hebt', more: 'Meer informatie',
    work: 'Wat het je kost aan tijd', workHours: 'Tijd per week',
    stages: 'Verdienpotentieel in de tijd', difficulty: 'Moeilijkheid', potential: 'Toelichting opbrengst',
    steps: 'Stappenplan', source: 'Bron', sources: 'Bronnen', risks: 'Risicos',
    cta: 'Bekijk abonnementen',
    ctaText: 'Dit is een premium kans. Met Pro zie je alle kansen zonder limiet.',
    estimate: 'Alle bedragen zijn schattingen in euro, geen garantie. Wat jij haalt hangt af van je inzet.',
    demo: 'Alle cijfers op deze pagina zijn democdata.',
  },
  en: {
    back: 'Back to trends', score: 'Tasis Opportunity Score', growth: 'Growth', phase: 'Phase',
    cost: 'Startup cost', time: 'Realistic timeline', why: 'Why this opportunity works now', audience: 'Who it is for',
    money: 'How to make money with this', moneyNote: 'Where the money comes from',
    barrier: 'What holds you back at the start', tools: 'What you need', more: 'More information',
    work: 'What it costs you in time', workHours: 'Hours per week',
    stages: 'Earning potential over time', difficulty: 'Difficulty', potential: 'What the payout means',
    steps: 'Playbook', source: 'Source', sources: 'Sources', risks: 'Risks',
    cta: 'View plans',
    ctaText: 'This is a premium opportunity. With Pro you see every opportunity without a limit.',
    estimate: 'All amounts are estimates in euro, not a guarantee. What you achieve depends on your effort.',
    demo: 'All figures on this page are demo data.',
  },
};

export default function TrendDetail() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const { lang } = useLang();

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
  const badgeGreen = 'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';
  const catClass = catLabel[trend.cat] || 'bg-slate-500/10 text-slate-700 dark:text-slate-300';
  const money = trend.money[lang][0];
  const plan = planFor(trend.score, trend.phaseKey, trend.sources || 1);
  const sourceKeys = [money.source, money.source2, money.source3].filter(Boolean);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/trends" className="text-sm text-emerald-600 underline dark:text-emerald-400">
          &larr; {t.back}

        </Link>
        <SaveButton
          nl={lang === 'nl'}
          trend={{ slug, name: trend.name, hook: trend.hook, cat: trend.cat, score: trend.score, growth: trend.growth, exclusive: trend.exclusive }}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${catClass}`}>
          {trend.cat}
        </span>
        {trend.exclusive ? <span className={badgeGold}>Pro</span> : <span className={badgeGreen}>Free</span>}
      </div>

      <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
        {trend.name[lang]}
      </h1>

      <p className="mt-3 text-lg font-semibold text-emerald-700 dark:text-emerald-400">
        {trend.hook[lang]}
      </p>

      <p className={`mt-4 ${muted}`}>{trend.summary[lang]}</p>

           <div className={card + ' mt-8'}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
          <div className="min-w-0">
            <p className={label}>{t.score}</p>
            <p className={`mt-2 text-3xl font-bold ${scoreColor(trend.score)}`}>{trend.score}</p>
            <p className={`mt-1 text-xs ${muted}`}>/100</p>
          </div>
          <div className="min-w-0">
            <p className={label}>{t.growth}</p>
            <p className="mt-2 text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {trend.growth}
            </p>
            <p className={`mt-1 text-xs ${muted}`}>
              {lang === 'nl' ? 'laatste periode' : 'last period'}
            </p>
          </div>
          <div className="min-w-0">
            <p className={label}>{t.cost}</p>
            <p className="mt-2 text-sm font-semibold leading-snug">{money.cost}</p>
          </div>
          <div className="min-w-0">
            <p className={label}>{t.time}</p>
            <p className="mt-2 text-sm leading-snug">{money.time}</p>
          </div>
        </div>
      </div>

      <div className={card + ' mt-6'}>
        <PhaseBar phase={trend.phaseKey} momentum={trend.momentum[lang]} nl={lang === 'nl'} />
      </div>

      {trend.exclusive && (
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-500/60 bg-amber-500/10 p-5">
          <span className="text-amber-700 dark:text-amber-300">&#128274;</span>
          <p className="flex-1 text-sm">{t.ctaText}</p>
          <Link href="/pricing" className="rounded-lg border border-amber-500/60 px-4 py-2 text-sm font-semibold text-amber-700 dark:border-amber-400/60 dark:text-amber-300">
            {t.cta}
          </Link>
        </div>
      )}

      {/* Waar het geld vandaan komt: altijd open */}
      <section className="mt-12">
        <h2 className="text-xl font-bold">{t.money}</h2>
        <p className={`mt-2 text-sm ${muted}`}>{t.estimate}</p>

        <div className="mt-5 rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-5">
          <p className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-300">{t.moneyNote}</p>
          <p className="mt-2 text-sm">{trend.moneyNote[lang]}</p>
        </div>

        <div className="mt-5 rounded-2xl border border-amber-500/40 bg-amber-500/5 p-5">
          <p className="text-xs font-semibold uppercase text-amber-700 dark:text-amber-300">{t.barrier}</p>
          <p className="mt-2 text-sm">{trend.barrier[lang]}</p>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className={label}>{t.stages}</p>
            <p className={`text-xs ${muted}`}>{t.time}: <span className="font-semibold">{money.time}</span></p>
          </div>
          <div className="mt-3 grid gap-3">
            {money.stages.map((s: any, i: number) => (
              <div key={s.label} className={card + ' flex items-start gap-4'}>
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {i + 1}
                </span>
                <div>
                  <p className={label}>{s.label}</p>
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
          <p className={`mt-5 ${label}`}>{t.difficulty}</p>
          <p className="mt-1 text-sm">{money.difficulty}</p>
        </div>
      </section>

      {/* De rest: inklapbaar */}
      <div className="mt-12 space-y-4">
        <details open className={card + ' group'}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="text-lg font-bold">{t.steps}</span>
            <span className={`text-xl font-light transition group-open:rotate-45 ${muted}`}>+</span>
          </summary>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {money.steps.map((s: any, i: number) => (
              <div key={s.n || i} className={card}>
                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    {s.n || i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-semibold">{s.title || s}</p>
                    {s.time && (
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                        {s.time}
                      </p>
                    )}
                  </div>
                </div>
                {s.text && <p className={`mt-3 text-sm ${muted}`}>{s.text}</p>}
                {s.list && (
                  <ul className="mt-3 space-y-1.5">
                    {s.list.map((item: string) => (
                      <li key={item} className="flex gap-2 text-sm">
                        <span className="text-emerald-500">&#10003;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </details>

        <details className={card + ' group'}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="text-lg font-bold">{t.work}</span>
            <span className={`text-xl font-light transition group-open:rotate-45 ${muted}`}>+</span>
          </summary>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {trend.work[lang].map((w: any) => (
              <div key={w.route} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-base font-semibold">{w.route}</p>
                  <p className="whitespace-nowrap text-sm font-bold">{w.hours}</p>
                </div>
                <p className={`mt-3 text-xs font-semibold uppercase tracking-wide ${muted}`}>{t.workHours}</p>
                <p className={`mt-2 text-sm ${muted}`}>{w.note}</p>
              </div>
            ))}
          </div>
        </details>

        <details className={card + ' group'}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="text-lg font-bold">{t.why}</span>
            <span className={`text-xl font-light transition group-open:rotate-45 ${muted}`}>+</span>
          </summary>
          <ul className="mt-5 space-y-3">
            {trend.why[lang].map((w: string) => (
              <li key={w} className="flex gap-3">
                <span className="text-emerald-500">&#10003;</span>
                <span className="text-sm">{w}</span>
              </li>
            ))}
          </ul>
        </details>

        <details className={card + ' group'}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="text-lg font-bold">{t.audience}</span>
            <span className={`text-xl font-light transition group-open:rotate-45 ${muted}`}>+</span>
          </summary>
          <p className="mt-5 text-sm">{trend.audience[lang]}</p>
        </details>

        <details open className={card + ' group'}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="text-lg font-bold">{t.tools}</span>
            <span className={`text-xl font-light transition group-open:rotate-45 ${muted}`}>+</span>
          </summary>
          <div className="mt-5">
            <ToolList
              tools={toolSets[slug]?.[lang] || []}
              nl={lang === 'nl'}
              title=""
              moreLabel={t.more}
            />
          </div>
        </details>

        <details className={card + ' group'}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="text-lg font-bold">{t.risks}</span>
            <span className={`text-xl font-light transition group-open:rotate-45 ${muted}`}>+</span>
          </summary>
          <ul className="mt-5 space-y-3">
            {trend.risks[lang].map((r: string) => (
              <li key={r} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-amber-500" />
                <span className="text-sm">{r}</span>
              </li>
            ))}
          </ul>
        </details>

        <details className={card + ' group'}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="text-lg font-bold">{sourceKeys.length > 1 ? t.sources : t.source}</span>
            <span className={`text-xl font-light transition group-open:rotate-45 ${muted}`}>+</span>
          </summary>
          <ul className="mt-5 space-y-2">
            {sourceKeys.map((key: string) =>
              sources[key] ? (
                <li key={key} className="text-xs">
                  <a className="text-emerald-600 underline dark:text-emerald-400" href={sources[key].url} target="_blank" rel="noreferrer">
                    {sources[key].label}
                  </a>
                </li>
              ) : null
            )}
          </ul>
        </details>
      </div>

      <p className={`mt-12 text-sm ${muted}`}>{t.demo}</p>
    </main>
  );
}
