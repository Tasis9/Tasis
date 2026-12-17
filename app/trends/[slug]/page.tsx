'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import PhaseBar from '../../components/PhaseBar';
import SaveButton from '../../components/SaveButton';
import ToolList from '../../components/ToolList';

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
  air_media_shorts_2026: { label: 'AIR Media-Tech, 274 kanalen (2026)', url: 'https://milx.app/en/cases/how-much-do-youtube-shorts-pay-to-successful-creators' },
  yt_monetization_2026: { label: 'YouTube Help: voorwaarden voor uitbetaling', url: 'https://support.google.com/youtube/answer/72851' },
  yt_sponsor_2026: { label: 'Sponsorbloom: sponsortarieven per kanaalgrootte (nov 2026)', url: 'https://sponsorbloom.com/guides/youtube-sponsorship-rates' },
  spain_ai_2026: { label: 'SpainAI prijsmonitor, 30 bureaus (dec 2026)', url: 'https://www.spainai.studio/observatorio-precios-video-ia' },
  inside_retail_2026: { label: 'Inside Retail: Harris Technology, 38,8% marge (2026)', url: 'https://insideretail.com.au/business/financial/harris-technology-continues-re-commerce-revolution-202609' },
  lengow_2026: { label: 'Lengow / Kalodata: TikTok Shop Europa (nov 2026)', url: 'https://blog.lengow.com/how-tiktok-shop-is-performing-in-poland-the-netherlands-and-europe-s-other-newer-markets' },
  medialabs_2026: { label: 'MediaLabs: TikTok Shop affiliate-commissies (dec 2026)', url: 'https://medialabs-co.com/blog/tiktok-shop-affiliate-commission-rates' },
  messina_2026: { label: 'Messina Wholesale: inkomsten Britse verkoper (2026)', url: 'https://messinawholesale.com/blogs/news/vintage-reselling-business-real-income-expectations-2026' },
  tbrc_2026: { label: 'The Business Research Company: hervulbare schoonmaak (2026)', url: 'https://www.thebusinessresearchcompany.com/report/refillable-cleaning-products-market-report' },
  sprout_2026: { label: 'Sprout Social: sociale trends 2027 (dec 2026)', url: 'https://sproutsocial.com/insights/social-media-trends/' },
  canva_pricing: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing/' },
  capcut_pricing: { label: 'capcut.com', url: 'https://www.capcut.com/' },
  heygen_pricing: { label: 'heygen.com/pricing', url: 'https://www.heygen.com/pricing' },
  elevenlabs_pricing: { label: 'elevenlabs.io/pricing', url: 'https://elevenlabs.io/pricing' },
  bolt: { label: 'bolt.new', url: 'https://bolt.new/' },
  supabase: { label: 'supabase.com/pricing', url: 'https://supabase.com/pricing' },
  shopify_pricing: { label: 'shopify.com/pricing', url: 'https://www.shopify.com/pricing' },
  vinted: { label: 'vinted.nl', url: 'https://www.vinted.nl/' },
  genesisfx: { label: 'Photoroom prijzen', url: 'https://www.photoroom.com/pricing' },
};

const toolSets: Record<string, any> = {
  'gta-6-shorts': {
    nl: [
      { job: 'Filmen', name: 'Camera van je telefoon', free: 'Ja, de camera die je al hebt is genoeg.', paid: 'Niet nodig om te beginnen.', detail: 'Je filmt gameplay of praat in beeld. Begin horizontaal noch verticaal door elkaar: kies 9:16 en blijf daarbij, dan staat alles recht in het profiel.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Montage', name: 'CapCut', free: 'Ja, monteren, knippen en ondertitels kunnen gratis. Sommige sjablonen en effecten zijn betaald.', paid: 'Pro geeft extra sjablonen en opslag. Controleer de actuele prijs op CapCut zelf, die is dit jaar veranderd.', detail: 'Knip elke stilte eruit, houd drie woorden per ondertitel in beeld en zet je sterkste seconde vooraan.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Gratis alternatief', name: 'Edits en YouTube Create', free: 'Allebei gratis zonder watermerk.', paid: 'Niet nodig.', detail: 'Edits is van Instagram zelf en werkt prettig voor Reels. YouTube Create is van YouTube en publiceert direct naar Shorts. Een van de twee is genoeg als je geen sjablonen wilt.', source: { label: 'youtube.com/create', url: 'https://www.youtube.com/create' } },
      { job: 'Ondertitels', name: 'CapCut automatisch of Submagic', free: 'CapCut doet automatische ondertitels gratis.', paid: 'Submagic geeft bewegende ondertitels vanaf ongeveer vijftien euro per maand.', detail: 'Controleer altijd elke regel: namen en jargon gaan mis. Houd tekst binnen het veilige gebied van 820 bij 1260 pixels, anders valt hij achter de knoppen.', source: { label: 'submagic.co', url: 'https://www.submagic.co/' } },
      { job: 'Geluid en trending audio', name: 'TikTok Creative Center', free: 'Gratis, geen account nodig.', paid: 'Niet nodig.', detail: 'Zoek elke maandag vijf geluiden die nu stijgen in jouw land en plan ze voor de week. Een stijgend geluid geeft meer bereik dan een nummer dat al overal te horen is.', source: { label: 'creativecenter.tiktok.com', url: 'https://ads.tiktok.com/business/creativecenter/' } },
      { job: 'Onderzoek', name: 'vidIQ', free: 'Gratis plan met beperkte credits per maand.', paid: 'Betaald plan voor meer credits en diepere cijfers.', detail: 'Gebruik het om te zien welke zoekwoorden opkomen en welke kanalen nu groeien in jouw onderwerp. Zo weet je of je idee al verzadigd is.', source: { label: 'vidiq.com', url: 'https://vidiq.com/' } },
      { job: 'Omslagbeeld', name: 'Canva', free: 'Gratis plan is genoeg voor eenvoudige omslagbeelden. Achtergrond verwijderen is beperkt.', paid: 'Betaald plan voor meer functies. Prijs staat op Canva zelf.', detail: 'Maak een vast sjabloon met je eigen naam en kleur, zodat elk omslagbeeld hetzelfde leest. Dat herken je sneller terug in een feed.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing/' } },
    ],
    en: [
      { job: 'Filming', name: 'Your phone camera', free: 'Yes, the camera you already have is enough.', paid: 'Not needed to start.', detail: 'You film gameplay or talk to camera. Pick 9:16 and stick to it, so everything sits straight in your profile.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Editing', name: 'CapCut', free: 'Yes, cutting and auto captions are free. Some templates and effects are paid.', paid: 'Pro adds templates and storage. Check the current price on CapCut itself, it changed this year.', detail: 'Cut every silence, keep three words per caption and put your strongest second first.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Free alternative', name: 'Edits and YouTube Create', free: 'Both free, no watermark.', paid: 'Not needed.', detail: 'Edits comes from Instagram and works well for Reels. YouTube Create publishes straight to Shorts. One of the two is enough if you do not want templates.', source: { label: 'youtube.com/create', url: 'https://www.youtube.com/create' } },
      { job: 'Captions', name: 'CapCut auto captions or Submagic', free: 'CapCut does free auto captions.', paid: 'Submagic gives animated captions from about fifteen euro a month.', detail: 'Always read every line: names and jargon go wrong. Keep text inside the 820 by 1260 pixel safe zone.', source: { label: 'submagic.co', url: 'https://www.submagic.co/' } },
      { job: 'Sound and trending audio', name: 'TikTok Creative Center', free: 'Free, no account needed.', paid: 'Not needed.', detail: 'Every Monday, find five rising sounds in your country and plan them for the week.', source: { label: 'creativecenter.tiktok.com', url: 'https://ads.tiktok.com/business/creativecenter/' } },
      { job: 'Research', name: 'vidIQ', free: 'Free plan with limited monthly credits.', paid: 'Paid plan for more credits and deeper numbers.', detail: 'Use it to see which keywords are rising and which channels are growing in your topic.', source: { label: 'vidiq.com', url: 'https://vidiq.com/' } },
      { job: 'Thumbnail', name: 'Canva', free: 'The free plan is enough for simple thumbnails. Background removal is limited.', paid: 'Paid plan for more features. Price is on Canva itself.', detail: 'Build one template with your own name and colour, so every thumbnail reads the same.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing/' } },
    ],
  },
  'ai-video-verkopen': {
    nl: [
      { job: 'Script en haak', name: 'Claude of ChatGPT', free: 'Beide hebben een gratis plan dat genoeg is voor scripts en haken.', paid: 'Betaald plan voor langere gesprekken en meer snelheid.', detail: 'Vraag om vijf haken van maximaal acht woorden en kies de sterkste. Begin je video met die haak, niet met een begroeting.', source: { label: 'claude.ai', url: 'https://claude.ai/' } },
      { job: 'Avatar of presentator', name: 'HeyGen', free: 'Gratis proef met watermerk en beperkte lengte.', paid: 'Betaald vanaf ongeveer dertig euro per maand voor meer minuten en zonder watermerk.', detail: 'Handig als een bedrijf dezelfde presentator in veel videos wil. Voor lokale klanten werkt jezelf filmen vaak beter en goedkoper.', source: { label: 'heygen.com/pricing', url: 'https://www.heygen.com/pricing' } },
      { job: 'Stem', name: 'ElevenLabs', free: 'Gratis tegoed om te testen, zonder commerciele licentie.', paid: 'Betaald vanaf ongeveer zes euro per maand, dan mag je het commercieel gebruiken.', detail: 'Let op de licentie: voor werk dat je doorverkoopt heb je een betaald plan nodig, ook al klinkt de gratis versie goed.', source: { label: 'elevenlabs.io/pricing', url: 'https://elevenlabs.io/pricing' } },
      { job: 'Beeld genereren', name: 'Runway of Kling', free: 'Beperkte gratis credits om te proberen.', paid: 'Betaald vanaf ongeveer twaalf euro per maand.', detail: 'Gebruik het voor sfeerbeelden en overgangen, niet voor het hele filmpje. Hoe meer je zelf filmt, hoe geloofwaardiger het wordt.', source: { label: 'runwayml.com', url: 'https://runwayml.com/' } },
      { job: 'Montage en ondertitels', name: 'CapCut', free: 'Gratis voor knippen en automatische ondertitels.', paid: 'Betaald plan voor extra sjablonen en opslag.', detail: 'Zet alle varianten in hetzelfde project, dan blijven vormgeving en ondertitels gelijk aan elkaar.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Standaard gereedschap', name: 'Alles bij elkaar', free: 'Je kunt beginnen met alleen ChatGPT en CapCut, dus nul euro.', paid: 'Een volledige set kost ongeveer zestig tot honderd euro per maand.', detail: 'Begin met het gratis deel en breid pas uit als je klanten hebt. Dan betaal je de tools uit de opdracht, niet uit je eigen zak.', source: { label: 'heygen.com/pricing', url: 'https://www.heygen.com/pricing' } },
    ],
    en: [
      { job: 'Script and hook', name: 'Claude or ChatGPT', free: 'Both have a free plan that is enough for scripts and hooks.', paid: 'Paid plan for longer conversations and more speed.', detail: 'Ask for five hooks of at most eight words and pick the strongest one.', source: { label: 'claude.ai', url: 'https://claude.ai/' } },
      { job: 'Avatar or presenter', name: 'HeyGen', free: 'Free trial with watermark and limited length.', paid: 'Paid from about thirty euro a month for more minutes and no watermark.', detail: 'Useful if a business wants the same presenter across many videos. For local clients, filming yourself is often better and cheaper.', source: { label: 'heygen.com/pricing', url: 'https://www.heygen.com/pricing' } },
      { job: 'Voice', name: 'ElevenLabs', free: 'Free credits to test, no commercial licence.', paid: 'Paid from about six euro a month, which includes commercial use.', detail: 'Mind the licence: for work you resell you need a paid plan.', source: { label: 'elevenlabs.io/pricing', url: 'https://elevenlabs.io/pricing' } },
      { job: 'Generating footage', name: 'Runway or Kling', free: 'Limited free credits to try.', paid: 'Paid from about twelve euro a month.', detail: 'Use it for mood shots and transitions, not the whole clip.', source: { label: 'runwayml.com', url: 'https://runwayml.com/' } },
      { job: 'Editing and captions', name: 'CapCut', free: 'Free for cutting and auto captions.', paid: 'Paid plan for extra templates and storage.', detail: 'Keep all variants in one project, so layout and captions stay consistent.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Full setup', name: 'All together', free: 'You can start with just ChatGPT and CapCut, so zero euro.', paid: 'A full setup costs about sixty to a hundred euro a month.', detail: 'Start with the free part and expand only once you have clients.', source: { label: 'heygen.com/pricing', url: 'https://www.heygen.com/pricing' } },
    ],
  },
  'tiktok-shop-europa': {
    nl: [
      { job: 'Verkopen', name: 'TikTok Shop Seller Center', free: 'Gratis account, je betaalt een commissie per verkoop.', paid: 'Geen maandprijs, wel commissie en advertentiekosten als je betaalt voor bereik.', detail: 'Koppel je producten en houd per product bij welke video verkoopt. Zonder die cijfers weet je niet wat je moet herhalen.', source: { label: 'seller-nl.tiktok.com', url: 'https://seller-nl.tiktok.com/' } },
      { job: 'Video maken', name: 'CapCut', free: 'Gratis voor knippen en ondertitels.', paid: 'Betaald plan voor sjablonen en opslag.', detail: 'Begin elke video met de prijs of de deal in beeld. Dat is een van de weinige haken die aantoonbaar beter verkopen.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Trends en geluid', name: 'TikTok Creative Center', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Kijk wekelijks welke producten en geluiden stijgen in Nederland, dan loop je niet achter op de trend.', source: { label: 'creativecenter.tiktok.com', url: 'https://ads.tiktok.com/business/creativecenter/' } },
      { job: 'Productfotos', name: 'Photoroom of Snapseed', free: 'Snapseed is volledig gratis. Photoroom heeft een gratis plan met beperkingen.', paid: 'Photoroom betaald voor onbeperkt achtergronden verwijderen.', detail: 'Een product op een rustige achtergrond, in daglicht, verslaat een foto op een rommelige tafel.', source: { label: 'photoroom.com/pricing', url: 'https://www.photoroom.com/pricing' } },
      { job: 'Cijfers', name: 'Spreadsheet', free: 'Gratis.', paid: 'Alleen als je groter wordt en marktdata wilt inkopen.', detail: 'Houd per dag bij welke video hoeveel verkopen bracht. Na twee weken zie je patroon en maak je daar varianten van.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
    en: [
      { job: 'Selling', name: 'TikTok Shop Seller Center', free: 'Free account, you pay commission per sale.', paid: 'No monthly fee, but commission and ad costs if you pay for reach.', detail: 'Track which video sells which product. Without that you do not know what to repeat.', source: { label: 'seller-nl.tiktok.com', url: 'https://seller-nl.tiktok.com/' } },
      { job: 'Making videos', name: 'CapCut', free: 'Free for cutting and captions.', paid: 'Paid plan for templates and storage.', detail: 'Open every video with the price or deal on screen.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Trends and sound', name: 'TikTok Creative Center', free: 'Free.', paid: 'Not needed.', detail: 'Check weekly which products and sounds rise in your country.', source: { label: 'creativecenter.tiktok.com', url: 'https://ads.tiktok.com/business/creativecenter/' } },
      { job: 'Product photos', name: 'Photoroom or Snapseed', free: 'Snapseed is fully free. Photoroom has a limited free plan.', paid: 'Photoroom paid for unlimited background removal.', detail: 'A product on a calm background in daylight beats a messy shot.', source: { label: 'photoroom.com/pricing', url: 'https://www.photoroom.com/pricing' } },
      { job: 'Numbers', name: 'A spreadsheet', free: 'Free.', paid: 'Only if you scale and want market data.', detail: 'Track per day which video produced how many sales.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
  },
  'tweedehands-mode': {
    nl: [
      { job: 'Webshop of verkoopplatform', name: 'Vinted, Depop, eBay', free: 'Op Vinted betaalt de koper de kosten. Depop rekent een klein percentage per verkoop.', paid: 'Voor luxe merken zijn er betaalde platforms zoals Vestiaire.', detail: 'Begin op een platform waar je snel verkoopt en zet dezelfde items daarna op een tweede voor meer bereik.', source: { label: 'vinted.nl', url: 'https://www.vinted.nl/' } },
      { job: 'Eigen site', name: 'Bolt', free: 'Gratis bouwen en publiceren op een bolt.host-adres, met dagelijkse limieten.', paid: 'Een eigen domein kost ongeveer tien euro per jaar.', detail: 'Een eigen site is pas nodig als je vaste klanten krijgt. Zolang je test, is het platform genoeg en betaal je niets.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
      { job: 'Fotos maken', name: 'Snapseed', free: 'Volledig gratis, geen watermerk.', paid: 'Niet nodig.', detail: 'Fotografeer in daglicht, dezelfde hoek en dezelfde achtergrond. Rechte, heldere fotos verkopen sneller dan mooie maar onduidelijke.', source: { label: 'snapseed.online', url: 'https://snapseed.online/' } },
      { job: 'Op meerdere platforms zetten', name: 'Een crosslisting-tool', free: 'Meestal alleen een proefperiode van een paar dagen.', paid: 'Ongeveer negen tot vijftien euro per maand.', detail: 'Zet dezelfde advertentie op Vinted en Depop in een keer, en haal hem van het andere platform als iets verkocht is. dat voorkomt dubbel verkopen.', source: { label: 'vendoo.co', url: 'https://vendoo.co/' } },
      { job: 'Voorraad en marge', name: 'Spreadsheet', free: 'Gratis.', paid: 'Betaalde apps kunnen dit ook, maar zijn nu niet nodig.', detail: 'Noteer per item inkoop, verkoop, verzendkosten en platformkosten. Pas dan zie je je echte marge.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
    en: [
      { job: 'Selling platform', name: 'Vinted, Depop, eBay', free: 'On Vinted the buyer pays the fees. Depop takes a small percentage per sale.', paid: 'For luxury brands there are paid platforms such as Vestiaire.', detail: 'Start where you sell quickly, then list the same items on a second platform.', source: { label: 'vinted.nl', url: 'https://www.vinted.nl/' } },
      { job: 'Your own site', name: 'Bolt', free: 'Build and publish free on a bolt.host address, with daily limits.', paid: 'A custom domain costs about ten euro a year.', detail: 'Your own site is only needed once you have regular customers.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
      { job: 'Taking photos', name: 'Snapseed', free: 'Fully free, no watermark.', paid: 'Not needed.', detail: 'Shoot in daylight, same angle, same background.', source: { label: 'snapseed.online', url: 'https://snapseed.online/' } },
      { job: 'Listing on several platforms', name: 'A crosslisting tool', free: 'Usually only a short trial.', paid: 'About nine to fifteen euro a month.', detail: 'List on Vinted and Depop at once, and remove it elsewhere when it sells.', source: { label: 'vendoo.co', url: 'https://vendoo.co/' } },
      { job: 'Stock and margin', name: 'A spreadsheet', free: 'Free.', paid: 'Paid apps exist, but are not needed yet.', detail: 'Note sourcing, sale, shipping and platform fees per item.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
  },
  'hervulbare-schoonmaak': {
    nl: [
      { job: 'Webshop', name: 'Bolt of Shopify', free: 'Bolt is gratis te bouwen en te publiceren. Shopify heeft een proefperiode.', paid: 'Shopify rekent maandelijks; de actuele prijs staat op Shopify zelf.', detail: 'Begin met een gratis site om te testen of mensen bestellen. Stap pas over als je vaste omzet hebt.', source: { label: 'shopify.com/pricing', url: 'https://www.shopify.com/pricing' } },
      { job: 'Administratie en accounts', name: 'Supabase', free: 'Gratis voor een klein project: database, opslag en inloggen.', paid: 'Betaald plan zodra je groter wordt of dagelijks verkeer krijgt.', detail: 'Hiermee kun je klanten laten inloggen en hun bestellingen laten terugzien, zonder maandkosten in het begin.', source: { label: 'supabase.com/pricing', url: 'https://supabase.com/pricing' } },
      { job: 'Etiketten en fotos', name: 'Canva', free: 'Gratis plan is genoeg voor etiketten en eenvoudige productfotos.', paid: 'Betaald plan voor meer functies en sjablonen.', detail: 'Maak een etiket met naam, inhoud en dosering. Dat scheelt vragen van klanten en ziet professioneler uit.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing' } },
      { job: 'Navulabonnement', name: 'Betaalfunctie van je webshop', free: 'Niet gratis, je betaalt per transactie aan de betaalprovider.', paid: 'Per transactie, geen maandprijs.', detail: 'Een abonnement is de kern: de omzet zit in herhaalaankopen, niet in de eerste verkoop.', source: { label: 'mollie.com/nl/pricing', url: 'https://www.mollie.com/nl/pricing' } },
      { job: 'Voorraad', name: 'Spreadsheet', free: 'Gratis.', paid: 'Niet nodig in het begin.', detail: 'Houd bij hoeveel je inkoopt, verkoopt en wat overblijft. Navullingen bederven niet snel, maar je geld zit er wel in.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
    en: [
      { job: 'Webshop', name: 'Bolt or Shopify', free: 'Bolt is free to build and publish. Shopify has a trial.', paid: 'Shopify charges monthly; check the price on Shopify itself.', detail: 'Start with a free site to test whether people order.', source: { label: 'shopify.com/pricing', url: 'https://www.shopify.com/pricing' } },
      { job: 'Accounts and data', name: 'Supabase', free: 'Free for a small project: database, storage and login.', paid: 'Paid plan once you grow or get daily traffic.', detail: 'This lets customers log in and see their orders, with no monthly cost at the start.', source: { label: 'supabase.com/pricing', url: 'https://supabase.com/pricing' } },
      { job: 'Labels and photos', name: 'Canva', free: 'The free plan is enough for labels and simple product photos.', paid: 'Paid plan for more features and templates.', detail: 'Make a label with name, contents and dosage.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing' } },
      { job: 'Refill subscription', name: 'Your webshop payment', free: 'Not free, you pay per transaction to the payment provider.', paid: 'Per transaction, no monthly fee.', detail: 'A subscription is the core: revenue comes from repeat purchases.', source: { label: 'mollie.com/en/pricing', url: 'https://www.mollie.com/en/pricing' } },
      { job: 'Stock', name: 'A spreadsheet', free: 'Free.', paid: 'Not needed at the start.', detail: 'Track what you buy, sell and keep.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
  },
  'refurbished-inkopen': {
    nl: [
      { job: 'Verkopen', name: 'Marktplaats, Back Market, eBay', free: 'Adverteren kan gratis; je betaalt per verkoop of per extra optie.', paid: 'Sommige platforms rekenen een percentage per verkoop.', detail: 'Begin op een platform waar kopers al zoeken naar jouw categorie, en zet dezelfde toestellen daarna op een tweede.', source: { label: 'marktplaats.nl', url: 'https://www.marktplaats.nl/' } },
      { job: 'Testen van toestellen', name: 'Testsoftware van de fabrikant', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Test elk toestel meteen bij binnenkomst: accu, scherm, camera, verbinding. Wat je niet test, komt later terug als klacht.', source: { label: 'support.apple.com', url: 'https://support.apple.com/' } },
      { job: 'Fotos van de staat', name: 'Snapseed', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Fotografeer krassen en deuken eerlijk. Dat kost je misschien een tientje op de prijs, maar scheelt discussies en retourzendingen.', source: { label: 'snapseed.online', url: 'https://snapseed.online/' } },
      { job: 'Garantie en administratie', name: 'Spreadsheet', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Noteer per toestel de inkoopdatum, het serienummer en de garantieperiode. Bij een klacht weet je dan precies waar je staat.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
      { job: 'Verzending', name: 'Een vervoerder met verzekering', free: 'Niet gratis, je betaalt per pakket.', paid: 'Verzekering kost iets extra en is bij dure toestellen het waard.', detail: 'Verstuur met track en trace en leg de waarde vast. Zonder verzekering ben je zelf het risico.', source: { label: 'postnl.nl', url: 'https://www.postnl.nl/' } },
    ],
    en: [
      { job: 'Selling', name: 'Marktplaats, Back Market, eBay', free: 'Listing can be free; you pay per sale or per extra option.', paid: 'Some platforms charge a percentage per sale.', detail: 'Start where buyers already search your category, then add a second platform.', source: { label: 'marktplaats.nl', url: 'https://www.marktplaats.nl/' } },
      { job: 'Testing devices', name: 'The manufacturer test software', free: 'Free.', paid: 'Not needed.', detail: 'Test battery, screen, camera and connectivity the moment a device arrives.', source: { label: 'support.apple.com', url: 'https://support.apple.com/' } },
      { job: 'Photos of the condition', name: 'Snapseed', free: 'Free.', paid: 'Not needed.', detail: 'Photograph scratches and dents honestly.', source: { label: 'snapseed.online', url: 'https://snapseed.online/' } },
      { job: 'Warranty and records', name: 'A spreadsheet', free: 'Free.', paid: 'Not needed.', detail: 'Note purchase date, serial number and warranty period per device.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
      { job: 'Shipping', name: 'A carrier with insurance', free: 'Not free, you pay per parcel.', paid: 'Insurance costs a little more and is worth it on expensive devices.', detail: 'Ship with tracking and record the value.', source: { label: 'postnl.nl', url: 'https://www.postnl.nl/' } },
    ],
  },
  'somatische-wellness': {
    nl: [
      { job: 'Sessies geven', name: 'Zoom of Google Meet', free: 'Gratis voor gesprekken tot een bepaalde lengte, genoeg om te starten.', paid: 'Betaald voor langere sessies en opnemen.', detail: 'Test je geluid voor de eerste sessie. Slecht geluid kost je de review, niet je inhoud.', source: { label: 'zoom.us/pricing', url: 'https://zoom.us/pricing' } },
      { job: 'Boeken en betalen', name: 'Calendly en Mollie of Stripe', free: 'Calendly heeft een gratis plan. Betalen kost per transactie.', paid: 'Per transactie, geen maandprijs.', detail: 'Laat klanten zelf een tijd kiezen en meteen betalen. Dat scheelt heen en weer mailen en no-shows.', source: { label: 'calendly.com/pricing', url: 'https://calendly.com/pricing' } },
      { job: 'Video maken', name: 'Camera van je telefoon en CapCut', free: 'Beide gratis.', paid: 'Betaald plan alleen voor extra sjablonen.', detail: 'Jezelf in beeld werkt hier beter dan een AI-presentator: mensen kopen vertrouwen.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Geluid', name: 'Adobe Podcast', free: 'Gratis om spraak schoner te maken.', paid: 'Niet nodig.', detail: 'Haal ruis en galm eruit voordat je publiceert. Schoon geluid maakt een video meteen professioneler.', source: { label: 'podcast.adobe.com', url: 'https://podcast.adobe.com/' } },
      { job: 'Eigen pagina', name: 'Bolt', free: 'Gratis bouwen en publiceren.', paid: 'Eigen domein ongeveer tien euro per jaar.', detail: 'Een eenvoudige pagina met je aanbod, prijs en een boekingsknop is genoeg.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
    ],
    en: [
      { job: 'Running sessions', name: 'Zoom or Google Meet', free: 'Free for calls up to a certain length, enough to start.', paid: 'Paid for longer sessions and recording.', detail: 'Test your audio before the first session.', source: { label: 'zoom.us/pricing', url: 'https://zoom.us/pricing' } },
      { job: 'Booking and payment', name: 'Calendly and Mollie or Stripe', free: 'Calendly has a free plan. Payment costs per transaction.', paid: 'Per transaction, no monthly fee.', detail: 'Let clients pick a time and pay immediately.', source: { label: 'calendly.com/pricing', url: 'https://calendly.com/pricing' } },
      { job: 'Making video', name: 'Your phone camera and CapCut', free: 'Both free.', paid: 'Paid plan only for extra templates.', detail: 'You on camera works better here than an AI presenter: people buy trust.', source: { label: 'capcut.com', url: 'https://www.capcut.com/' } },
      { job: 'Audio', name: 'Adobe Podcast', free: 'Free to clean up speech.', paid: 'Not needed.', detail: 'Remove noise and echo before publishing.', source: { label: 'podcast.adobe.com', url: 'https://podcast.adobe.com/' } },
      { job: 'Your own page', name: 'Bolt', free: 'Free to build and publish.', paid: 'A custom domain about ten euro a year.', detail: 'A simple page with your offer, price and a booking button is enough.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
    ],
  },
};

const trendData: Record<string, any> = {
  'gta-6-shorts': {
    score: 92, growth: '+148%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'Creators', exclusive: true,
    momentum: { nl: 'Groeit al acht weken op een rij, nog geen teken van afvlakking.', en: 'Growing for eight weeks straight, no sign of levelling off yet.' },
    barrier: { nl: 'YouTube betaalt pas uit vanaf duizend abonnees en tien miljoen Shorts-views in negentig dagen, of vierduizend kijkuren in een jaar. Dat duurt bij dagelijkse Shorts vaak maanden. Sponsoring en eigen producten kunnen eerder geld opleveren.', en: 'YouTube only pays out from a thousand subscribers and ten million Shorts views in ninety days, or four thousand watch hours in a year. With daily Shorts that often takes months. Sponsorship and your own products can pay sooner.' },
    name: { nl: 'GTA 6 Shortskanaal', en: 'GTA 6 Shorts channel' },
    hook: { nl: 'EUR 500 tot 2.500 per maand na zes maanden', en: 'EUR 500 to 2,500 per month after six months' },
    summary: { nl: 'Korte videos over GTA 6 op YouTube Shorts, TikTok en Instagram Reels trekken massaal kijkers, terwijl het aanbod aan goede kanalen nog klein is.', en: 'Short videos about GTA 6 on YouTube Shorts, TikTok and Instagram Reels attract huge audiences, while the supply of good channels is still small.' },
    why: { nl: ['De game is aangekondigd en de zoekinteresse groeit maanden voor de release.', 'Shorts-algoritmes belonen nieuwe onderwerpen met veel kijkers.', 'Er zijn nog weinig kanalen die zich volledig op dit onderwerp richten.'], en: ['The game is announced and search interest grows months before release.', 'Shorts algorithms reward new topics with high reach.', 'Few channels focus entirely on this topic yet.'] },
    audience: { nl: 'Gamers van 16 tot 34 jaar, en creators die snel willen groeien op korte video.', en: 'Gamers aged 16 to 34, and creators who want fast growth on short video.' },
    moneyNote: { nl: 'Shorts betalen in Europa ongeveer 0,04 tot 0,06 euro per 1.000 views. Het geld komt uit sponsoring, eigen producten en langere videos. Bij 10.000 tot 50.000 abonnees vraagt een kanaal ongeveer 80 tot 160 euro per sponsorbijdrage; boven 100.000 abonnees loopt dat op tot 400 tot 800 euro.', en: 'Shorts pay about EUR 0.04 to 0.06 per 1,000 views in Europe. The money comes from sponsorship, your own products and longer videos. At 10,000 to 50,000 subscribers a channel charges about EUR 80 to 160 per sponsor segment; above 100,000 subscribers that rises to EUR 400 to 800.' },
    money: {
      nl: [{ model: 'YouTube Shorts-kanaal', difficulty: 'Easy', time: 'Maanden tot uitbetaling, sponsoring kan eerder', cost: 'EUR 0', stages: [{ label: 'Maand 1 - 3', value: 'EUR 0', note: 'opbouwen, nog geen inkomsten' }, { label: 'Maand 4 - 9', value: 'EUR 80 - 800', note: 'eerste sponsorbijdragen' }, { label: 'Na een jaar', value: 'EUR 500 - 2.500', note: 'kanaal en deals lopen' }], potential: 'Advertenties alleen: EUR 40 tot 60 per miljoen views. Sponsoring is de snellere route.', steps: ['Kies één vaste vorm: 30 seconden gameplay met de sterkste seconde vooraan, geen begroeting.', 'Zoek elke maandag vijf stijgende geluiden in TikTok Creative Center en plan ze voor de week.', 'Monteer met CapCut, zet ondertitels aan en houd tekst binnen het veilige gebied.', 'Publiceer dagelijks twee Shorts, minimaal drie maanden, ook als het traag gaat.', 'Zet vanaf duizend abonnees je mailadres in je kanaal en benader zelf game-merken.'], source: 'air_media_shorts_2026', source2: 'yt_monetization_2026', source3: 'yt_sponsor_2026' }],
      en: [{ model: 'YouTube Shorts channel', difficulty: 'Easy', time: 'Months before payout, sponsorship can come sooner', cost: 'EUR 0', stages: [{ label: 'Month 1 - 3', value: 'EUR 0', note: 'building, no income yet' }, { label: 'Month 4 - 9', value: 'EUR 80 - 800', note: 'first sponsor deals' }, { label: 'After a year', value: 'EUR 500 - 2,500', note: 'channel and deals running' }], potential: 'Ads alone: EUR 40 to 60 per million views. Sponsorship is the faster route.', steps: ['Pick one fixed format: 30 seconds of gameplay with the strongest second first.', 'Every Monday, find five rising sounds in TikTok Creative Center and plan them for the week.', 'Edit in CapCut, turn on captions and keep text inside the safe zone.', 'Publish two Shorts daily for at least three months.', 'Add your email once you pass a thousand subscribers, and approach game brands yourself.'], source: 'air_media_shorts_2026', source2: 'yt_monetization_2026', source3: 'yt_sponsor_2026' }],
    },
    risks: { nl: ['Concurrentie neemt snel toe rond de release.', 'Beelden kunnen auteursrechtelijk beschermd zijn.', 'Het onderwerp kan na de hype snel wegzakken.'], en: ['Competition rises fast around release.', 'Footage may be protected by copyright.', 'Interest may fade quickly after the hype.'] },
  },
  'ai-video-verkopen': {
    score: 88, growth: '+121%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Technologie', exclusive: true,
    momentum: { nl: 'Groeit nog, maar het aanbod neemt sneller toe dan de vraag.', en: 'Still growing, but supply is rising faster than demand.' },
    barrier: { nl: 'Je eerste klant betaalt pas als je laat zien dat je het kunt. Reken op twee tot vier weken tot je eerste betaalde video, en alleen als je actief bedrijven benadert.', en: 'Your first client only pays once you show them you can do it. Expect two to four weeks to your first paid video, and only if you actively approach businesses.' },
    name: { nl: 'AI-video als dienst', en: 'AI video as a service' },
    hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' },
    summary: { nl: 'Bedrijven willen dagelijks korte videos, maar hebben geen editor. Met AI-tools maak je die in minuten en verkoop je ze per stuk of als maandpakket.', en: 'Businesses want daily short videos but have no editor. With AI tools you make them in minutes and sell them per video or as a monthly pack.' },
    why: { nl: ['AI-videotools worden snel goedkoper en makkelijker.', 'Platforms belonen dagelijkse, korte content.', 'Het tekort aan betaalbare editors blijft groot.'], en: ['AI video tools are getting cheaper and easier fast.', 'Platforms reward daily, short-form content.', 'The shortage of affordable editors remains large.'] },
    audience: { nl: 'Horeca, kapsalons, sportscholen en webshops zonder videoteam.', en: 'Restaurants, hair salons, gyms and webshops without a video team.' },
    moneyNote: { nl: 'Bedrijven betalen per video, niet per maand. Een studio vraagt 200 tot 400 euro per video en 250 tot 1.190 euro per maand voor een contentpakket. Grotere bureaus rekenen 4.000 tot 21.500 euro per maand.', en: 'Businesses pay per video, not per month. A studio charges EUR 200 to 400 per video and EUR 250 to 1,190 per month for a content pack. Larger agencies charge EUR 4,000 to 21,500 per month.' },
    money: {
      nl: [{ model: 'AI-video als dienst voor lokale bedrijven', difficulty: 'Medium', time: 'Twee tot vier weken tot eerste betaling', cost: 'EUR 0 om te starten', stages: [{ label: 'Maand 1', value: 'EUR 200 - 800', note: 'eerste losse klanten' }, { label: 'Maand 2 - 6', value: 'EUR 800 - 2.500', note: 'terugkerende klanten' }, { label: 'Na een jaar', value: 'EUR 5.000 - 10.000', note: 'vaste pakketten' }], potential: 'Per video EUR 200 - 400. Maandretainer EUR 250 - 1.190.', steps: ['Kies één branche en maak voor drie bedrijven daarin een voorbeeldvideo, onbetaald.', 'Schrijf per video vijf haken van maximaal acht woorden en test welke het beste werkt.', 'Lever de eerste opdracht binnen een week en vraag om een korte review.', 'Bied de tevreden klant een maandpakket van twaalf videos aan.', 'Breid je gereedschap pas uit als je klanten hebt, niet ervoor.'], source: 'spain_ai_2026' }],
      en: [{ model: 'AI video as a service for local businesses', difficulty: 'Medium', time: 'Two to four weeks to first payment', cost: 'EUR 0 to start', stages: [{ label: 'Month 1', value: 'EUR 200 - 800', note: 'first single clients' }, { label: 'Month 2 - 6', value: 'EUR 800 - 2,500', note: 'returning clients' }, { label: 'After a year', value: 'EUR 5,000 - 10,000', note: 'fixed packages' }], potential: 'Per video EUR 200 - 400. Monthly retainer EUR 250 - 1,190.', steps: ['Pick one sector and make a sample video for three businesses in it, unpaid.', 'Write five hooks of at most eight words per video and test which works best.', 'Deliver the first job within a week and ask for a short review.', 'Offer the happy client a monthly pack of twelve videos.', 'Only expand your tools once you have clients, not before.'], source: 'spain_ai_2026' }],
    },
    risks: { nl: ['Veel aanbod met dezelfde tools, dus prijsdruk.', 'Platforms kunnen AI-content minder bereik geven.', 'Kwaliteit valt op als je niets aanpast.'], en: ['Lots of supply with the same tools, so price pressure.', 'Platforms may reduce reach for AI content.', 'Quality shows if you do not add your own touch.'] },
  },
  'tiktok-shop-europa': {
    score: 86, growth: '+76%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'E-commerce', exclusive: true,
    momentum: { nl: 'Nieuwe markt, versnelt nog steeds.', en: 'New market, still accelerating.' },
    barrier: { nl: 'Commissie wordt pas uitbetaald als de bestelling is geleverd en de retourtermijn voorbij is. Je hebt ook een minimale volgersbasis nodig voor het affiliate-programma.', en: 'Commission is only paid once the order is delivered and the return window has passed. You also need a minimum follower base for the affiliate programme.' },
    name: { nl: 'TikTok Shop verkopen', en: 'Selling on TikTok Shop' },
    hook: { nl: 'Commissie van 9 tot 18 procent', en: 'Commission of 9 to 18 percent' },
    summary: { nl: 'TikTok Shop is in juni 2026 geopend in Nederland, Polen, Belgie en Oostenrijk. De omzet in deze nieuwe markten groeide met 76 procent in een maand.', en: 'TikTok Shop opened in the Netherlands, Poland, Belgium and Austria in June 2026. Revenue in these new markets grew 76 percent in a month.' },
    why: { nl: ['Zes nieuwe Europese markten samen goed voor 33,3 miljoen euro in 30 dagen.', 'Nederland is met 8,0 miljoen euro de tweede markt, met 89 procent groei.', 'Bijna 70 procent van de verkopen loopt via affiliate-creators.'], en: ['Six new European markets together good for EUR 33.3 million in 30 days.', 'The Netherlands is the second market at EUR 8.0 million, growing 89 percent.', 'Almost 70 percent of sales run through affiliate creators.'] },
    audience: { nl: 'Kleine webshops, creators met een publiek, en merken die een nieuw kanaal zoeken.', en: 'Small webshops, creators with an audience, and brands looking for a new channel.' },
    moneyNote: { nl: 'Affiliate-commissies lopen van 1 tot 80 procent, met een mediaan van 9 procent. Op een product van 30 euro is dat ongeveer 2,70 euro. Retouren gaan van je commissie af.', en: 'Affiliate commissions run from 1 to 80 percent, with a median of 9 percent. On a EUR 30 product that is about EUR 2.70. Returns are deducted from your commission.' },
    money: {
      nl: [{ model: 'Affiliate-verkoper voor bestaande merken', difficulty: 'Easy', time: 'Vier tot acht weken tot eerste uitbetaling', cost: 'EUR 0', stages: [{ label: 'Maand 1 - 2', value: 'EUR 0 - 200', note: 'opbouwen en eerste verkopen' }, { label: 'Maand 3 - 6', value: 'EUR 300 - 1.500', note: 'videos die blijven verkopen' }, { label: 'Na een jaar', value: 'EUR 2.000 - 10.000', note: 'meerdere producten' }], potential: 'Commissie 9 tot 18 procent per verkoop.', steps: ['Kies één categorie waarin je zelf iets kunt uitleggen.', 'Zoek producten met een commissie boven de tien procent.', 'Vraag samples aan en publiceer dagelijks een video van 15 tot 30 seconden.', 'Begin elke video met de prijs of de deal in beeld.', 'Kijk na twee weken welke videos verkopen en maak daar vijf varianten van.'], source: 'medialabs_2026', source2: 'lengow_2026' }],
      en: [{ model: 'Affiliate seller for existing brands', difficulty: 'Easy', time: 'Four to eight weeks to first payout', cost: 'EUR 0', stages: [{ label: 'Month 1 - 2', value: 'EUR 0 - 200', note: 'building and first sales' }, { label: 'Month 3 - 6', value: 'EUR 300 - 1,500', note: 'videos that keep selling' }, { label: 'After a year', value: 'EUR 2,000 - 10,000', note: 'several products' }], potential: 'Commission 9 to 18 percent per sale.', steps: ['Pick one category you can explain yourself.', 'Find products with commission above ten percent.', 'Request samples and publish a 15 to 30 second video daily.', 'Open every video with the price or the deal on screen.', 'After two weeks, see which videos sell and make five variations.'], source: 'medialabs_2026', source2: 'lengow_2026' }],
    },
    risks: { nl: ['Commissies kunnen per maand veranderen.', 'Retouren gaan van je commissie af.', 'Vergunningen en btw-regels per land verschillen.'], en: ['Commission rates can change each month.', 'Returns are deducted from your commission.', 'Permits and VAT rules differ per country.'] },
  },
  'tweedehands-mode': {
    score: 84, growth: '+18%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Duurzaamheid', exclusive: true,
    momentum: { nl: 'Groot en stabiel, groeit langzaam maar zeker.', en: 'Large and stable, growing slowly but surely.' },
    barrier: { nl: 'De eerste weken gaan op aan inkopen, fotograferen en online zetten. Je eerste verkoop kan binnen een week komen, maar pas bij voldoende voorraad wordt het een vast bedrag per maand.', en: 'The first weeks go into sourcing, photographing and listing. Your first sale can come within a week, but only with enough stock does it become a steady monthly amount.' },
    name: { nl: 'Tweedehands mode', en: 'Pre-owned fashion' },
    hook: { nl: 'EUR 2.380 netto per maand na een jaar', en: 'EUR 2,380 net per month after a year' },
    summary: { nl: 'Tweedehands mode groeit sneller dan nieuwe kleding. De Europese markt is 17,3 miljard euro en groeit met 8,5 procent per jaar.', en: 'Pre-owned fashion is growing faster than new clothing. The European market is EUR 17.3 billion and grows 8.5 percent a year.' },
    why: { nl: ['De Europese markt groeit naar 26 miljard euro in 2030.', 'Jonge kopers zitten het sterkst in tweedehands, tot 91 procent in Frankrijk.', 'Online groeit het hardst en pakt aandeel van offline.'], en: ['The European market grows to EUR 26 billion by 2030.', 'Young buyers are strongest in second-hand, up to 91 percent in France.', 'Online grows fastest and takes share from offline.'] },
    audience: { nl: 'Kopers onder 34 jaar, en verkopers die hun kast willen opruimen.', en: 'Buyers under 34, and sellers who want to clear out their wardrobe.' },
    moneyNote: { nl: 'Een verkoper met 400 items en 25 procent maandelijkse doorverkoop haalt ongeveer 2.380 euro netto per maand, maar dat is pas na maanden opbouwen. Op Vinted betaalt de koper de kosten; op Depop gaat er een klein percentage af.', en: 'A seller with 400 items and 25 percent monthly sell-through takes about EUR 2,380 net per month, but only after months of building. On Vinted the buyer pays the fees; on Depop a small percentage comes off.' },
    money: {
      nl: [{ model: 'Inkopen bij groothandel en online verkopen', difficulty: 'Medium', time: 'Eerste verkoop binnen weken, vast inkomen na maanden', cost: 'EUR 200 tot 500 inkoop', stages: [{ label: 'Maand 1', value: 'EUR 100 - 400', note: 'weinig items, eerste verkopen' }, { label: 'Maand 3 - 6', value: 'EUR 500 - 1.500', note: 'voorraad groeit' }, { label: 'Na een jaar', value: 'EUR 2.000 - 4.500', note: 'honderden items online' }], potential: 'Marge is hoog: inkoop is vaak een derde van de verkoopprijs.', steps: ['Kies één categorie, bijvoorbeeld denim, workwear of kinderkleding.', 'Koop per partij in bij een groothandel, geen losse kringloopstukken.', 'Fotografeer in dezelfde stijl, meet elk kledingstuk en vermeld de staat eerlijk.', 'Zet dezelfde items op Vinted en Depop tegelijk.', 'Houd per item inkoop, verkoop en kosten bij, en herinvesteer de eerste twee maanden volledig.'], source: 'messina_2026' }],
      en: [{ model: 'Wholesale sourcing and selling online', difficulty: 'Medium', time: 'First sale in weeks, steady income after months', cost: 'EUR 200 to 500 in sourcing', stages: [{ label: 'Month 1', value: 'EUR 100 - 400', note: 'few items, first sales' }, { label: 'Month 3 - 6', value: 'EUR 500 - 1,500', note: 'stock growing' }, { label: 'After a year', value: 'EUR 2,000 - 4,500', note: 'hundreds of items listed' }], potential: 'Margins are high: sourcing is often a third of the sale price.', steps: ['Pick one category, such as denim, workwear or kids clothing.', 'Buy in batches from a wholesaler.', 'Photograph in the same style, measure every garment and state the condition honestly.', 'List the same items on Vinted and Depop at once.', 'Track sourcing, sale and costs per item, and reinvest everything for the first two months.'], source: 'messina_2026' }],
    },
    risks: { nl: ['Onverkochte voorraad kost geld en ruimte.', 'Fotos en verzending kosten veel tijd.', 'Kleding kan beschadigd aankomen.'], en: ['Unsold stock costs money and space.', 'Photos and shipping take a lot of time.', 'Items may arrive damaged.'] },
  },
  'hervulbare-schoonmaak': {
    score: 81, growth: '+10,4%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Duurzaamheid', exclusive: false,
    momentum: { nl: 'Regelmatige groei, gedreven door strengere verpakkingsregels.', en: 'Steady growth, driven by tighter packaging rules.' },
    barrier: { nl: 'Je koopt eerst in en moet een producent vinden voordat je iets kunt verkopen. Reken op een paar maanden voordat de eerste klanten komen.', en: 'You buy stock and find a producer before you can sell anything. Expect a few months before the first customers arrive.' },
    name: { nl: 'Hervulbare schoonmaak', en: 'Refillable cleaning' },
    hook: { nl: 'Duitsland groeit 14,5 procent per jaar', en: 'Germany grows 14.5 percent a year' },
    summary: { nl: 'Hervulbare en waterloze schoonmaakproducten groeien hard, omdat Europese regels rond verpakking vanaf augustus 2026 strenger worden.', en: 'Refillable and waterless cleaning products are growing fast, as European packaging rules tighten from August 2026.' },
    why: { nl: ['De markt groeit van 5,62 miljard dollar in 2025 naar 6,21 miljard in 2026.', 'Europese verpakkingsregels stimuleren hervulbare verpakkingen.', 'Duitsland groeit 14,5 procent per jaar.'], en: ['The market grows from USD 5.62 billion in 2025 to 6.21 billion in 2026.', 'European packaging rules push refillable packaging.', 'Germany grows 14.5 percent a year.'] },
    audience: { nl: 'Huishoudens die op verpakking willen besparen, en bedrijven met schoonmaakpersoneel.', en: 'Households looking to cut packaging, and businesses with cleaning staff.' },
    moneyNote: { nl: 'Dit is een markt met vaste herhaalaankopen, dus de omzet per klant is lager maar terugkerend. Reken op 20 tot 30 euro per klant per maand.', en: 'This is a market with repeat purchases, so revenue per customer is lower but recurring. Expect EUR 20 to 30 per customer per month.' },
    money: {
      nl: [{ model: 'Eigen merk voor hervulbare schoonmaakmiddelen', difficulty: 'Hard', time: 'Maanden, door inkoop en productie', cost: 'EUR 1.000 tot 3.000', stages: [{ label: 'Maand 1 - 3', value: 'EUR 0', note: 'product ontwikkelen' }, { label: 'Maand 4 - 9', value: 'EUR 500 - 2.000', note: 'eerste klanten' }, { label: 'Na een jaar', value: 'EUR 3.000 - 8.000', note: 'abonnementen lopen' }], potential: 'Bij herhaalaankopen bouw je omzet op per klant.', steps: ['Begin met drie producten, bijvoorbeeld allesreiniger, glasreiniger en een navulling.', 'Zoek een producent die tabletten of concentraten levert.', 'Verkoop een startpakket met een herbruikbare fles en een eerste navulling.', 'Zet daarna een navulabonnement op.', 'Benader sportscholen en kantoren voor een zakelijk pakket.'], source: 'tbrc_2026' }],
      en: [{ model: 'Your own refillable cleaning brand', difficulty: 'Hard', time: 'Months, due to sourcing and production', cost: 'EUR 1,000 to 3,000', stages: [{ label: 'Month 1 - 3', value: 'EUR 0', note: 'developing the product' }, { label: 'Month 4 - 9', value: 'EUR 500 - 2,000', note: 'first customers' }, { label: 'After a year', value: 'EUR 3,000 - 8,000', note: 'subscriptions running' }], potential: 'Repeat purchases build revenue per customer.', steps: ['Start with three products.', 'Find a producer of tablets or concentrates.', 'Sell a starter kit with a reusable bottle.', 'Then set up a refill subscription.', 'Approach gyms and offices for a business pack.'], source: 'tbrc_2026' }],
    },
    risks: { nl: ['Vergunningen en regels rond chemische producten.', 'Opstartkosten zijn hoger dan bij diensten.', 'Grote merken zitten al in deze markt.'], en: ['Permits and rules around chemical products.', 'Startup costs are higher than for services.', 'Large brands are already in this market.'] },
  },
  'refurbished-inkopen': {
    score: 79, growth: '+42%', phaseKey: 'saturated',
    phase: { nl: 'Verzadigd', en: 'Saturated' }, cat: 'E-commerce', exclusive: false,
    momentum: { nl: 'Groeit nog, maar steeds langzamer.', en: 'Still growing, but slower each month.' },
    barrier: { nl: 'Je koopt eerst toestellen in voordat je iets verkoopt, en defecte toestellen kosten je geld. Reken op een maand of twee voordat je weet of je marge klopt.', en: 'You buy devices before you sell anything, and faulty devices cost you money. Expect a month or two before you know whether your margin holds.' },
    name: { nl: 'Refurbished doorverkopen', en: 'Reselling refurbished' },
    hook: { nl: 'Brutomarge rond 38 procent', en: 'Gross margin around 38 percent' },
    summary: { nl: 'Gecertificeerde marktplaatsen voor refurbished elektronica groeien, omdat kopers premium kwaliteit willen tegen een lagere prijs.', en: 'Certified refurbished electronics marketplaces are growing, as buyers want premium quality at a lower price.' },
    why: { nl: ['Prijzen van nieuwe toestellen blijven hoog.', 'Duurzaamheid wordt een aankoopargument.', 'Garantie en keuring maken tweedehands betrouwbaar.'], en: ['Prices of new devices stay high.', 'Sustainability becomes a buying argument.', 'Warranty and grading make second-hand reliable.'] },
    audience: { nl: 'Prijsbewuste kopers, studenten, en bedrijven die apparatuur inkopen.', en: 'Price-conscious buyers, students, and businesses buying equipment.' },
    moneyNote: { nl: 'De verkoop van refurbished smartphones steeg 38 procent in 2025 en nog eens 39,4 procent in het eerste kwartaal van 2026. De gemiddelde inruilprijs in Europa is 189 euro.', en: 'Refurbished smartphone sales rose 38 percent in 2025 and another 39.4 percent in the first quarter of 2026. The average trade-in price in Europe is EUR 189.' },
    money: {
      nl: [{ model: 'Inkopen en doorverkopen per categorie', difficulty: 'Medium', time: 'Een tot twee maanden tot je marge klopt', cost: 'EUR 200 tot 500 inkoop', stages: [{ label: 'Maand 1', value: 'EUR 100 - 400', note: 'eerste toestellen' }, { label: 'Maand 3 - 6', value: 'EUR 500 - 1.500', note: 'vaste aanvoer' }, { label: 'Na een jaar', value: 'EUR 2.000 - 6.000', note: 'eigen voorraad en garantie' }], potential: 'Brutomarge ligt rond 38,8 procent.', steps: ['Kies één categorie, bijvoorbeeld laptops van een bepaald merk.', 'Koop alleen met garantie en test elk toestel meteen bij binnenkomst.', 'Beschrijf de staat eerlijk en maak fotos van krassen.', 'Geef drie maanden eigen garantie.', 'Zet je winst de eerste maanden opzij voor defecte toestellen.'], source: 'inside_retail_2026' }],
      en: [{ model: 'Buy and resell within one category', difficulty: 'Medium', time: 'One to two months before your margin holds', cost: 'EUR 200 to 500 in sourcing', stages: [{ label: 'Month 1', value: 'EUR 100 - 400', note: 'first devices' }, { label: 'Month 3 - 6', value: 'EUR 500 - 1,500', note: 'steady supply' }, { label: 'After a year', value: 'EUR 2,000 - 6,000', note: 'own stock and warranty' }], potential: 'Gross margin sits around 38.8%.', steps: ['Pick one category, such as laptops of a single brand.', 'Only buy with warranty and test every device on arrival.', 'Describe the condition honestly and photograph scratches.', 'Give three months of your own warranty.', 'Set aside your profit in the first months for faulty devices.'], source: 'inside_retail_2026' }],
    },
    risks: { nl: ['Defecte toestellen zorgen voor kosten en klachten.', 'Concurrentie van grote platforms met lagere prijzen.', 'Regels rond garantie vragen administratie.'], en: ['Faulty devices create costs and complaints.', 'Competition from large platforms with lower prices.', 'Warranty rules require administration.'] },
  },
  'somatische-wellness': {
    score: 76, growth: '+64%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'Wellness', exclusive: false,
    momentum: { nl: 'Vroeg en snel stijgend, nog weinig aanbod.', en: 'Early and rising fast, still little supply.' },
    barrier: { nl: 'Je eerste betalende klant komt pas als mensen je vertrouwen, en dat kost tijd. Reken op vier tot acht weken van eerste video tot eerste betaalde sessie.', en: 'Your first paying client only comes once people trust you, and that takes time. Expect four to eight weeks from first video to first paid session.' },
    name: { nl: 'Somatische wellness', en: 'Somatic wellness' },
    hook: { nl: 'EUR 60 tot 120 per sessie', en: 'EUR 60 to 120 per session' },
    summary: { nl: 'Consumenten keren zich af van biohacking en zoeken somatische en traditionele praktijken. Tegelijk zetten ze menselijke content op nummer een.', en: 'Consumers are turning away from biohacking towards somatic and traditional practices. At the same time they rank human content first.' },
    why: { nl: ['Somatische praktijken vervangen biohacking op sociale media.', 'Consumenten noemen menselijke content de belangrijkste prioriteit.', '61 procent ziet vaak AI-reclame en wantrouwt die.'], en: ['Somatic practices are replacing biohacking on social media.', 'Consumers call human content the top priority.', '61 percent often see AI ads and distrust them.'] },
    audience: { nl: 'Mensen tussen 25 en 45 die aan lichaamsbewustzijn werken, en therapeuten die online willen werken.', en: 'People aged 25 to 45 working on body awareness, and therapists wanting to work online.' },
    moneyNote: { nl: 'Menselijkheid maakt hier het verschil. Wie zelf op camera staat verslaat geautomatiseerde content, en dat maakt hogere prijzen mogelijk.', en: 'Humanity is the difference here. Someone who appears on camera beats automated content, which makes higher prices possible.' },
    money: {
      nl: [{ model: 'Online begeleiding of cursus', difficulty: 'Medium', time: 'Vier tot acht weken tot eerste betaling', cost: 'EUR 0 om te starten', stages: [{ label: 'Maand 1', value: 'EUR 100 - 500', note: 'eerste losse sessies' }, { label: 'Maand 2 - 6', value: 'EUR 500 - 2.000', note: 'vaste clienten' }, { label: 'Na een jaar', value: 'EUR 2.000 - 8.000', note: 'trajecten en groepen' }], potential: 'Een sessie levert 60 tot 120 euro op. Een groepscursus met tien deelnemers is 500 euro per ronde.', steps: ['Kies één concreet probleem dat je oplost, niet alles tegelijk.', 'Maak tien korte videos waarin je laat zien hoe je werkt, met jezelf in beeld.', 'Bied de eerste drie sessies tegen een lagere prijs aan in ruil voor een review.', 'Verkoop daarna een traject van vier sessies.', 'Start pas met een groepscursus als je een wachtlijst hebt.'], source: 'sprout_2026' }],
      en: [{ model: 'Online guidance or a course', difficulty: 'Medium', time: 'Four to eight weeks to first payment', cost: 'EUR 0 to start', stages: [{ label: 'Month 1', value: 'EUR 100 - 500', note: 'first single sessions' }, { label: 'Month 2 - 6', value: 'EUR 500 - 2,000', note: 'regular clients' }, { label: 'After a year', value: 'EUR 2,000 - 8,000', note: 'programmes and groups' }], potential: 'A session brings EUR 60 to 120. A group course with ten participants is EUR 500 per round.', steps: ['Pick one concrete problem you solve.', 'Make ten short videos showing how you work, with yourself on camera.', 'Offer the first three sessions at a lower price in return for a review.', 'Then sell a programme of four sessions.', 'Only start a group course once you have a waiting list.'], source: 'sprout_2026' }],
    },
    risks: { nl: ['Gezondheidsclaims zijn aan regels gebonden.', 'Je moet zelf zichtbaar durven zijn.', 'De markt is vol met niet-opgeleide aanbieders.'], en: ['Health claims are bound by rules.', 'You have to be visible yourself.', 'The market is full of untrained providers.'] },
  },
};

const ui = {
  nl: {
    back: 'Terug naar trends', score: 'Tasis Opportunity Score', growth: 'Groei', phase: 'Fase',
    cost: 'Startkosten', time: 'Realistische termijn', why: 'Waarom deze kans nu werkt', audience: 'Voor wie',
    money: 'Hoe je hiermee geld verdient', moneyNote: 'Waar het geld vandaan komt',
    barrier: 'Wat je tegenhoudt in het begin', tools: 'Wat je nodig hebt', more: 'Meer informatie',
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
  const badgeGreen = 'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';
  const catClass = catLabel[trend.cat] || 'bg-slate-500/10 text-slate-700 dark:text-slate-300';
  const money = trend.money[lang][0];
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
          <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">{trend.growth}</p>
        </div>
        <div className={card}>
          <p className={label}>{t.cost}</p>
          <p className="mt-1 text-lg font-bold">{money.cost}</p>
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

        <div className="mt-8">
          <ToolList
            tools={toolSets[slug]?.[lang] || []}
            nl={lang === 'nl'}
            title={t.tools}
            moreLabel={t.more}
          />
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
                  <a className="text-emerald-600 underline dark:text-emerald-400" href={sources[key].url} target="_blank" rel="noreferrer">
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
