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
  Automatisering: 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300',
};

const sources: Record<string, { label: string; url: string }> = {
  ai_services_2026: { label: 'Bet on AI: tarieven van 54 uitvoerders (2026)', url: 'https://betonai.net/ai-automation-rate-card-2026-what-to-charge-for-n8n-make-and-zapier-builds-real-rates-from-54-operators' },
  ai_agency_salary_2026: { label: 'Rushilo: realistische inkomsten beginnende AI-bureaus (nov 2026)', url: 'https://rushilo.com/blog/ai-automation-agency-salary-realistic' },
  ai_consult_2026: { label: 'Socket Solutions: wat AI-advies kost (okt 2026)', url: 'https://socket.solutions/data/ai-consulting-market' },
  boiler_2026: { label: 'circana: innovatie in levensmiddelen (nov 2026)', url: 'https://www.circana.com/post/cpg-product-launches-in-europe-generated-20-5bn-in-sales-delivering-an-incremental-651mn-circana' },
  kids_market_2026: { label: 'Droppery: groeiende retailcategorieen (2026)', url: 'https://droppery.io/fastest-growing-retail-categories-in-2026-why-kids-home-and-fashion-are-where-the-opportunity-is' },
  newletter_2026: { label: 'beehiiv: state of paid newsletters (jun 2026)', url: 'https://www.beehiiv.com/blog/the-state-of-paid-newsletters-2026' },
  newsletter_earn_2026: { label: 'The Builder Media: nieuwsbrief-omzet per niche (2026)', url: 'https://thebuildermedia.com/newsletter-monetization-2026-the-real-numbers' },
  community_2026: { label: 'Podia: inkomsten uit communities en cursussen (nov 2026)', url: 'https://www.podia.com/articles/state-of-human-creators-report' },
};

const toolSets: Record<string, any> = {
  'ai-automatisering': {
    nl: [
      { job: 'Automatiseringen bouwen', name: 'n8n of Make', free: 'Beide hebben een gratis plan om te leren en kleine workflows te bouwen.', paid: 'Betaald plan zodra je meer runs of self-hosting wilt.', detail: 'n8n en Make zijn de standaard tools voor het koppelen van systemen. Een beginner rekent 45 tot 75 dollar per uur, een gevorderde 95 tot 155.', source: { label: 'n8n.io/pricing', url: 'https://n8n.io/pricing/' } },
      { job: 'Eenvoudige koppelingen', name: 'Zapier', free: 'Gratis plan met beperkte taken per maand.', paid: 'Betaald plan voor meer taken en complexere flows.', detail: 'Voor simpele koppelingen tussen twee apps is Zapier sneller dan n8n, maar je betaalt per taak. Voor grotere workflows is Make of n8n goedkoper.', source: { label: 'zapier.com/pricing', url: 'https://zapier.com/pricing' } },
      { job: 'AI in de workflow', name: 'OpenAI of Claude API', free: 'Beperkte gratis tegoeden om te testen.', paid: 'Per gebruik, meestal enkele euro per klant per maand.', detail: 'Je bouwt AI in bestaande processen, bijvoorbeeld het samenvatten van inkomende mail of het beoordelen van leads. Dit is de snelst groeiende dienst in 2026.', source: { label: 'openai.com/api/pricing', url: 'https://openai.com/api/pricing/' } },
      { job: 'Klantafspraken', name: 'Calendly', free: 'Gratis voor een paar afspraaktypes.', paid: 'Betaald voor meer types en teams.', detail: 'Laat klanten zelf een kennismaking inplannen. Dat scheelt dag mailen en je ziet direct wie serieus is.', source: { label: 'calendly.com/pricing', url: 'https://calendly.com/pricing' } },
      { job: 'Administratie en facturen', name: 'Spreadsheet of Moneybird', free: 'Een spreadsheet is gratis.', paid: 'Boekhoudsoftware vanaf ongeveer tien euro per maand.', detail: 'Houd per klant bij wat je hebt gebouwd en wat je maandelijks onderhoud kost. Zonder dat overzicht weet je niet welke klant winstgevend is.', source: { label: 'moneybird.com', url: 'https://www.moneybird.com/' } },
    ],
    en: [
      { job: 'Building automations', name: 'n8n or Make', free: 'Both have a free plan to learn and build small workflows.', paid: 'Paid plan once you need more runs or self-hosting.', detail: 'n8n and Make are the standard tools for connecting systems. A beginner charges $45 to $75 an hour, an advanced builder $95 to $155.', source: { label: 'n8n.io/pricing', url: 'https://n8n.io/pricing/' } },
      { job: 'Simple connections', name: 'Zapier', free: 'Free plan with limited tasks per month.', paid: 'Paid plan for more tasks and complex flows.', detail: 'For simple links between two apps Zapier is faster, but you pay per task.', source: { label: 'zapier.com/pricing', url: 'https://zapier.com/pricing' } },
      { job: 'AI in the workflow', name: 'OpenAI or Claude API', free: 'Limited free credits to test.', paid: 'Per usage, usually a few euro per client per month.', detail: 'You build AI into existing processes, such as summarising incoming mail. This is the fastest growing service in 2026.', source: { label: 'openai.com/api/pricing', url: 'https://openai.com/api/pricing/' } },
      { job: 'Client calls', name: 'Calendly', free: 'Free for a few appointment types.', paid: 'Paid for more types and teams.', detail: 'Let clients book an intro call themselves.', source: { label: 'calendly.com/pricing', url: 'https://calendly.com/pricing' } },
      { job: 'Admin and invoices', name: 'A spreadsheet or Moneybird', free: 'A spreadsheet is free.', paid: 'Accounting software from about ten euro a month.', detail: 'Track per client what you built and what maintenance costs.', source: { label: 'moneybird.com', url: 'https://www.moneybird.com/' } },
    ],
  },
  'kinderspeelgoed': {
    nl: [
      { job: 'Verkopen zonder voorraad', name: 'Een Europese leverancierslijst', free: 'Lijsten met groothandelaren zijn gratis te bekijken.', paid: 'Sommige platforms vragen een abonnement voor toegang.', detail: 'Je test een product zonder het eerst in te kopen. Vraag altijd testrapporten voor speelgoed: in de EU is de CE-markering en EN 71-test verplicht.', source: { label: 'droppery.io', url: 'https://droppery.io/' } },
      { job: 'Webshop', name: 'Bolt of Shopify', free: 'Bolt is gratis te bouwen en te publiceren.', paid: 'Shopify vraagt een maandbedrag; Bolt vraagt alleen een domein.', detail: 'Begin gratis, test of mensen bestellen en stap pas over als je omzet hebt.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
      { job: 'Productfotos', name: 'Snapseed en Canva', free: 'Allebei gratis voor fotos en eenvoudige bewerkingen.', paid: 'Canva betaald voor meer functies.', detail: 'Fotografeer in daglicht op een rustige achtergrond. Bij kinderspeelgoed werkt een echte speelfoto beter dan een productfoto op wit.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing' } },
      { job: 'Productteksten', name: 'Claude of ChatGPT', free: 'Gratis plan is genoeg voor teksten.', paid: 'Betaald plan voor langere gesprekken.', detail: 'Let op: teksten voor kinderspeelgoed moeten kloppen met de veiligheidseisen. Laat claims over leeftijd en materiaal altijd kloppen met het testrapport.', source: { label: 'claude.ai', url: 'https://claude.ai/' } },
      { job: 'Bestellingen en voorraad', name: 'Spreadsheet', free: 'Gratis.', paid: 'Niet nodig in het begin.', detail: 'Houd bij wat je inkoopt, wat je verkoopt en hoeveel er retour komt. Bij speelgoed zijn retouren laag, dus je marge blijft stabieler.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
    en: [
      { job: 'Selling without stock', name: 'A European supplier list', free: 'Supplier lists are free to browse.', paid: 'Some platforms charge a subscription for access.', detail: 'You test a product without buying it first. Always ask for test reports: CE marking and EN 71 testing are mandatory in the EU.', source: { label: 'droppery.io', url: 'https://droppery.io/' } },
      { job: 'Webshop', name: 'Bolt or Shopify', free: 'Bolt is free to build and publish.', paid: 'Shopify charges monthly; Bolt only needs a domain.', detail: 'Start free, test if people order, and only switch once you have revenue.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
      { job: 'Product photos', name: 'Snapseed and Canva', free: 'Both free for photos and simple edits.', paid: 'Canva paid for more features.', detail: 'Shoot in daylight on a calm background. For kids toys a real playing photo beats a white product shot.', source: { label: 'canva.com/pricing', url: 'https://www.canva.com/pricing' } },
      { job: 'Product copy', name: 'Claude or ChatGPT', free: 'Free plan is enough for copy.', paid: 'Paid plan for longer conversations.', detail: 'Copy for kids toys must match the safety requirements. Always align age and material claims with the test report.', source: { label: 'claude.ai', url: 'https://claude.ai/' } },
      { job: 'Orders and stock', name: 'A spreadsheet', free: 'Free.', paid: 'Not needed at the start.', detail: 'Track what you buy, sell and how much comes back.', source: { label: 'docs.google.com', url: 'https://docs.google.com/' } },
    ],
  },
  'betaalde-nieuwsbrief': {
    nl: [
      { job: 'Nieuwsbrief versturen', name: 'beehiiv of Substack', free: 'Beide zijn gratis te starten; Substack rekent tien procent van je abonnementen.', paid: 'beehiiv betaald voor meer functies en eigen domein.', detail: 'Je bouwt een lijst en laat mensen betalen voor extra afleveringen. De mediaan prijs is al sinds 2024 tien dollar per maand, of honderd dollar per jaar.', source: { label: 'beehiiv.com/pricing', url: 'https://www.beehiiv.com/pricing' } },
      { job: 'Betaald abonnement', name: 'Stripe of Mollie', free: 'Geen maandprijs, wel kosten per transactie.', paid: 'Per transactie, ongeveer een paar procent.', detail: 'Zet pas een betaald niveau aan als je een paar honderd lezers hebt. Bij de mediaan wordt minder dan één procent van de gratis lezers betaler.', source: { label: 'stripe.com/nl/pricing', url: 'https://stripe.com/nl/pricing' } },
      { job: 'Onderwerpen vinden', name: 'TikTok Creative Center en Google Trends', free: 'Gratis.', paid: 'Niet nodig.', detail: 'Schrijf over wat mensen nu zoeken. Een B2B-nieuwsbrief met een professioneel publiek brengt tot vijf tot tien keer meer op dan een hobbyonderwerp.', source: { label: 'trends.google.nl', url: 'https://trends.google.nl/' } },
      { job: 'Eigen archief', name: 'Bolt', free: 'Gratis bouwen en publiceren.', paid: 'Eigen domein ongeveer tien euro per jaar.', detail: 'Een eenvoudige pagina met je archief en een inschrijfformulier is genoeg om te starten.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
    ],
    en: [
      { job: 'Sending the newsletter', name: 'beehiiv or Substack', free: 'Both free to start; Substack takes ten percent of your subscriptions.', paid: 'beehiiv paid for more features and a custom domain.', detail: 'You build a list and let people pay for extra issues. The median price has been ten dollars a month since 2024.', source: { label: 'beehiiv.com/pricing', url: 'https://www.beehiiv.com/pricing' } },
      { job: 'Paid subscription', name: 'Stripe or Mollie', free: 'No monthly fee, but a cost per transaction.', paid: 'Per transaction, a few percent.', detail: 'Only turn on a paid tier once you have a few hundred readers.', source: { label: 'stripe.com/pricing', url: 'https://stripe.com/pricing' } },
      { job: 'Finding topics', name: 'TikTok Creative Center and Google Trends', free: 'Free.', paid: 'Not needed.', detail: 'Write about what people search now. A B2B newsletter with a professional audience earns five to ten times more than a hobby topic.', source: { label: 'trends.google.com', url: 'https://trends.google.com/' } },
      { job: 'Your own archive', name: 'Bolt', free: 'Free to build and publish.', paid: 'A custom domain about ten euro a year.', detail: 'A simple page with your archive and a signup form is enough to start.', source: { label: 'bolt.new', url: 'https://bolt.new/' } },
    ],
  },
};

const trendData: Record<string, any> = {
  'ai-automatisering': {
    score: 93, growth: '+187%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'Automatisering', exclusive: true,
    momentum: { nl: 'De vraag groeit sneller dan het aanbod van mensen die het kunnen bouwen. Bedrijven zoeken vooral iemand die hun eigen systemen kent.', en: 'Demand is growing faster than the supply of people who can build it. Businesses mainly want someone who knows their own systems.' },
    barrier: { nl: 'Je eerste klant betaalt pas als hij resultaat ziet. Reken op nul tot achthonderd euro in de eerste drie maanden, en pas daarna klanten die terugkomen voor onderhoud.', en: 'Your first client only pays once they see results. Expect zero to eight hundred euro in the first three months, and returning maintenance clients only after that.' },
    name: { nl: 'AI-automatisering voor bedrijven', en: 'AI automation for businesses' },
    hook: { nl: 'EUR 1.800 tot 4.500 per opdracht', en: 'EUR 1,800 to 4,500 per project' },
    summary: { nl: 'Bedrijven willen hun administratie, leadopvolging en rapportage automatiseren, maar hebben niemand die het bouwt. Een solo-uitvoerder rekent 95 tot 235 euro per uur, of een vast bedrag per workflow.', en: 'Businesses want to automate admin, lead follow-up and reporting, but have nobody to build it. A solo operator charges EUR 95 to 235 an hour, or a flat fee per workflow.' },
    why: { nl: ['Een complete klantautomatisering kost 1.800 tot 4.500 euro als vast bedrag.', 'Maandelijkse onderhoudscontracten lopen van 1.200 tot 3.800 euro.', 'Begin 2026 groeide de vraag naar AI-agent-koppelingen het hardst.'], en: ['A complete client automation costs EUR 1,800 to 4,500 as a flat fee.', 'Monthly maintenance retainers run from EUR 1,200 to 3,800.', 'Early 2026 saw the fastest growth in AI agent integrations.'] },
    audience: { nl: 'Kleine en middelgrote bedrijven met terugkerend handwerk: administratie, offertes, leadopvolging, rapportage.', en: 'Small and medium businesses with recurring manual work: admin, quotes, lead follow-up, reporting.' },
    moneyNote: { nl: 'Dit is de sterkste kans van de drie, want je verkoopt een besparing in uren in plaats van een product. Een solo-uitvoerder rekent 95 tot 235 euro per uur. Reken op nul tot achthonderd euro in de eerste drie maanden, daarna 1.500 tot 4.000 euro per maand zodra je vier tot acht vaste klanten hebt.', en: 'This is the strongest of the three, because you sell saved hours rather than a product. A solo operator charges EUR 95 to 235 an hour. Expect zero to eight hundred euro in the first three months, then EUR 1,500 to 4,000 a month once you have four to eight regular clients.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '20 tot 30 uur per week', note: 'Je leert n8n of Make zelf en bouwt je eerste workflows zonder hulp. Veel werk, weinig kosten.' },
        { route: 'Betaald, met tools', hours: '8 tot 15 uur per week', note: 'Met een betaald n8n- of Zapier-account en AI-templates bouw je sneller. Je betaalt ongeveer dertig tot tachtig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '20 to 30 hours a week', note: 'You teach yourself n8n or Make and build your first workflows. Lots of work, little cost.' },
        { route: 'Paid, with tools', hours: '8 to 15 hours a week', note: 'A paid n8n or Zapier account and AI templates let you build faster. You pay about thirty to eighty euro a month.' },
      ],
    },
    money: {
      nl: [{ model: 'Automatiseringen bouwen en onderhouden', difficulty: 'Medium', time: 'Eerste betaling na twee tot zes weken', cost: 'EUR 0 gratis, tot 80 per maand met tools', stages: [{ label: 'Maand 1 - 3', value: 'EUR 0 - 800', note: 'eerste opdrachten, veel leren' }, { label: 'Maand 3 - 9', value: 'EUR 1.000 - 2.500', note: 'eerste vaste klanten' }, { label: 'Na een jaar', value: 'EUR 2.000 - 6.000', note: 'vier tot acht contracten' }], potential: 'Vast bedrag per workflow: EUR 1.800 tot 4.500. Onderhoud: EUR 1.200 tot 3.800 per maand. Uurtarief: EUR 95 tot 235.', steps: ['Kies één proces dat elk bedrijf heeft, bijvoorbeeld offertes opvolgen of facturen verwerken.', 'Bouw het gratis na voor een bedrijf in je omgeving en laat het resultaat zien.', 'Vraag een vast bedrag per workflow in plaats van een uurtarief, dat verkoopt makkelijker.', 'Zet een onderhoudscontract op van 150 tot 400 euro per maand per klant.', 'Vraag elke tevreden klant om één doorverwijzing, dat is je goedkoopste bron van nieuwe klanten.'], source: 'ai_services_2026', source2: 'ai_agency_salary_2026', source3: 'ai_consult_2026' }],
      en: [{ model: 'Building and maintaining automations', difficulty: 'Medium', time: 'First payment after two to six weeks', cost: 'EUR 0 free, up to 80 a month with tools', stages: [{ label: 'Month 1 - 3', value: 'EUR 0 - 800', note: 'first projects, lots of learning' }, { label: 'Month 3 - 9', value: 'EUR 1,000 - 2,500', note: 'first regular clients' }, { label: 'After a year', value: 'EUR 2,000 - 6,000', note: 'four to eight contracts' }], potential: 'Flat fee per workflow: EUR 1,800 to 4,500. Maintenance: EUR 1,200 to 3,800 a month. Hourly: EUR 95 to 235.', steps: ['Pick one process every business has, such as quote follow-up or invoice handling.', 'Rebuild it free for a business near you and show the result.', 'Charge a flat fee per workflow instead of an hourly rate, which sells more easily.', 'Set up a maintenance contract of EUR 150 to 400 a month per client.', 'Ask every happy client for one referral, your cheapest source of new clients.'], source: 'ai_services_2026', source2: 'ai_agency_salary_2026', source3: 'ai_consult_2026' }],
    },
    risks: { nl: ['Klanten verwachten soms meer dan een automatisch proces kan.', 'Je moet zelf kunnen uitleggen wat er technisch gebeurt.', 'Prijsdruk zodra AI-tools het bouwen makkelijker maken.'], en: ['Clients sometimes expect more than an automated process can do.', 'You must be able to explain what happens technically.', 'Price pressure once AI tools make building easier.'] },
  },
  'kinderspeelgoed': {
    score: 83, growth: '+231%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'E-commerce', exclusive: true,
    momentum: { nl: 'De vraag naar educatief en duurzaam speelgoed groeit harder dan het aanbod in niches zoals Montessori en gepersonaliseerde cadeaus.', en: 'Demand for educational and sustainable toys is growing faster than supply in niches such as Montessori and personalised gifts.' },
    barrier: { nl: 'Speelgoed dat je in de EU verkoopt moet de CE-markering hebben en getest zijn volgens EN 71. Vraag testrapporten op voordat je samples bestelt, anders kun je je voorraad niet verkopen.', en: 'Toys sold in the EU need CE marking and EN 71 testing. Ask for test reports before ordering samples, or you cannot sell your stock.' },
    name: { nl: 'Educatief kinderspeelgoed', en: 'Educational kids toys' },
    hook: { nl: 'Creatief speelgoed groeit met 231 procent', en: 'Creative toys growing 231 percent' },
    summary: { nl: 'De online markt voor kinder- en babyproducten groeit met 7 tot 14 procent per jaar. Binnen die markt groeit educatief en duurzaam speelgoed het hardst, en zijn er nog weinig aanbieders in de kleine niches.', en: 'The online market for kids and baby products grows 7 to 14 percent a year. Within it, educational and sustainable toys grow fastest, and few sellers cover the small niches.' },
    why: { nl: ['Creatief speelgoed en cadeaus groeiden met 231 procent bij Europese kopers.', 'Nichesegmenten zoals Montessori-speelgoed zijn nog niet verzadigd.', 'Ouders betalen meer voor veilige en duurzame materialen.'], en: ['Creative toys and gifts grew 231 percent among European buyers.', 'Niche segments such as Montessori toys are not yet saturated.', 'Parents pay more for safe and sustainable materials.'] },
    audience: { nl: 'Ouders van kinderen tot acht jaar, en grootouders die iets persoonlijks willen geven.', en: 'Parents of children up to eight, and grandparents looking for something personal.' },
    moneyNote: { nl: 'Speelgoed heeft een hoge marge, maar je moet testen en etiketteren volgens de regels. Reken op tien tot twintig euro winst per bestelling. Het succes zit in één kleine niche, niet in een breed assortiment.', en: 'Toys carry a high margin, but you must test and label according to the rules. Expect ten to twenty euro profit per order. Success comes from one small niche, not a wide range.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '15 tot 25 uur per week', note: 'Je fotografeert zelf, schrijft zelf teksten en verstuurt zelf. Veel handwerk, geen kosten.' },
        { route: 'Betaald, met tools', hours: '6 tot 12 uur per week', note: 'Met AI-teksten, professionele fotos en een leverancier die direct verzendt, houd je alleen controle en service over.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '15 to 25 hours a week', note: 'You shoot photos, write copy and ship yourself. Lots of manual work, no cost.' },
        { route: 'Paid, with tools', hours: '6 to 12 hours a week', note: 'With AI copy, professional photos and a supplier that ships directly, you keep only control and service.' },
      ],
    },
    money: {
      nl: [{ model: 'Educatief speelgoed in één niche verkopen', difficulty: 'Medium', time: 'Eerste verkoop binnen weken, marge klopt na maanden', cost: 'EUR 0 om te starten', stages: [{ label: 'Maand 1 - 2', value: 'EUR 0 - 300', note: 'testen zonder voorraad' }, { label: 'Maand 3 - 6', value: 'EUR 300 - 1.200', note: 'vaste producten' }, { label: 'Na een jaar', value: 'EUR 1.500 - 5.000', note: 'eigen voorraad en assortiment' }], potential: 'Tien tot twintig euro winst per bestelling. Bij honderd bestellingen per maand is dat 1.000 tot 2.000 euro.', steps: ['Kies één niche, bijvoorbeeld Montessori-speelgoed voor peuters of gepersonaliseerde cadeaus.', 'Vraag bij elke leverancier om het CE-document en het EN 71-testrapport voordat je bestelt.', 'Test met vijf producten zonder voorraad, zodat je geen geld vastzet in dozen.', 'Fotografeer kinderen die ermee spelen, dat verkoopt beter dan een productfoto op wit.', 'Verkoop via je eigen site en leg de nadruk op veiligheid, daar betalen ouders voor.'], source: 'kids_market_2026' }],
      en: [{ model: 'Selling educational toys in one niche', difficulty: 'Medium', time: 'First sale in weeks, margin holds after months', cost: 'EUR 0 to start', stages: [{ label: 'Month 1 - 2', value: 'EUR 0 - 300', note: 'testing without stock' }, { label: 'Month 3 - 6', value: 'EUR 300 - 1,200', note: 'regular products' }, { label: 'After a year', value: 'EUR 1,500 - 5,000', note: 'own stock and range' }], potential: 'Ten to twenty euro profit per order. At a hundred orders a month that is EUR 1,000 to 2,000.', steps: ['Pick one niche, such as Montessori toys for toddlers or personalised gifts.', 'Ask every supplier for the CE document and EN 71 test report before ordering.', 'Test five products without stock, so you do not tie money up in boxes.', 'Photograph children playing with it, which sells better than a white product shot.', 'Sell through your own site and emphasise safety, which is what parents pay for.'], source: 'kids_market_2026' }],
    },
    risks: { nl: ['Zonder testrapport mag je het product niet verkopen.', 'Speelgoed met kleine onderdelen kent leeftijdsbeperkingen.', 'Retourzendingen van speelgoed zijn meestal laag, maar defecten kosten je de volle prijs.'], en: ['Without a test report you may not sell the product.', 'Toys with small parts carry age restrictions.', 'Toy returns are usually low, but defects cost you the full price.'] },
  },
  'betaalde-nieuwsbrief': {
    score: 80, growth: '+96%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Creators', exclusive: false,
    momentum: { nl: 'De markt is volwassen geworden: de mediaan prijs is al twee jaar tien dollar per maand, en de beste schrijvers in zakelijke niches verdienen daar het meest.', en: 'The market has matured: the median price has been ten dollars a month for two years, and the best writers in business niches earn the most.' },
    barrier: { nl: 'Je verdient pas als je genoeg lezers hebt. Bij de mediaan wordt minder dan één procent van de gratis lezers betaler, dus je hebt duizenden lezers nodig voordat het serieus wordt. Reken op maanden schrijven zonder inkomsten.', en: 'You only earn once you have enough readers. At the median fewer than one percent of free readers convert, so you need thousands of readers before it becomes serious. Expect months of writing without income.' },
    name: { nl: 'Betaalde nieuwsbrief', en: 'Paid newsletter' },
    hook: { nl: 'EUR 4.500 per maand bij 300 betalers', en: 'EUR 4,500 a month with 300 paying readers' },
    summary: { nl: 'Een nieuwsbrief heeft een marge boven de negentig procent: geen voorraad, geen verzending, geen team. De mediaan prijs is tien euro per maand of honderd per jaar, en in zakelijke niches loopt dat op tot vijftig tot tweehonderd euro per maand.', en: 'A newsletter carries a margin above ninety percent: no stock, no shipping, no team. The median price is ten euro a month or a hundred a year, and in business niches that rises to fifty to two hundred euro a month.' },
    why: { nl: ['Driehonderd betalende lezers van vijftien euro is 4.500 euro per maand.', 'De omzet per lezer hangt sterker af van je onderwerp dan van je aantal lezers.', 'Een zakelijk publiek betaalt vijf tot tien keer meer dan een hobbypubliek.'], en: ['Three hundred paying readers at fifteen euro is EUR 4,500 a month.', 'Revenue per reader depends more on your topic than on your list size.', 'A business audience pays five to ten times more than a hobby audience.'] },
    audience: { nl: 'Professionals die elke week een kort overzicht willen van wat er in hun vak gebeurt.', en: 'Professionals who want a short weekly overview of what is happening in their field.' },
    moneyNote: { nl: 'Bij 5.000 lezers in een creators-niche levert dat ongeveer 300 euro per maand aan abonnementen op, plus sponsoring van 800 euro en affiliate van 300 tot 600 euro. Bij 15.000 lezers in een zakelijke niche loopt dat op tot 7.200 euro per maand, en bij goede conversie tot 15.000 euro.', en: 'At 5,000 readers in a creator niche that brings about EUR 300 a month in subscriptions, plus EUR 800 in sponsorship and EUR 300 to 600 in affiliate. At 15,000 readers in a business niche that rises to EUR 7,200 a month, and up to EUR 15,000 with strong conversion.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '6 tot 12 uur per week', note: 'Je schrijft zelf en verstuurt via een gratis platform. Weinig kosten, maar je groeit langzaam.' },
        { route: 'Betaald, met tools', hours: '3 tot 6 uur per week', note: 'Met AI-hulp bij research en een betaald platform dat abonnementen en sponsoring regelt, houd je meer tijd over voor inhoud.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '6 to 12 hours a week', note: 'You write and send through a free platform. Little cost, but slow growth.' },
        { route: 'Paid, with tools', hours: '3 to 6 hours a week', note: 'With AI help on research and a paid platform handling subscriptions and sponsorship, you keep more time for content.' },
      ],
    },
    money: {
      nl: [{ model: 'Een betaalde nieuwsbrief in een zakelijke niche', difficulty: 'Medium', time: 'Maanden schrijven voordat het betaalt', cost: 'EUR 0 om te starten', stages: [{ label: 'Maand 1 - 3', value: 'EUR 0', note: 'lijst opbouwen, gratis afleveringen' }, { label: 'Maand 4 - 12', value: 'EUR 100 - 800', note: 'eerste betalers en sponsoring' }, { label: 'Na een jaar', value: 'EUR 1.000 - 4.500', note: 'honderd tot driehonderd betalers' }], potential: 'Driehonderd betalers van vijftien euro is 4.500 euro per maand. Sponsoring en affiliate komen daar bovenop.', steps: ['Kies een onderwerp waar mensen geld mee verdienen, niet alleen interesse in hebben.', 'Publiceer twaalf weken gratis voordat je een betaald niveau aanzet, dat is de gebruikelijke aanloop.', 'Zet de prijs op tien tot vijftien euro per maand en honderd tot honderdvijftig per jaar.', 'Verkoop sponsoring bij bedrijven die jouw lezers al kennen, dat levert meer op dan abonnementen alleen.', 'Meet elke maand hoeveel lezers betaler worden, en schrijf meer over wat werkt.'], source: 'newletter_2026', source2: 'newsletter_earn_2026', source3: 'community_2026' }],
      en: [{ model: 'A paid newsletter in a business niche', difficulty: 'Medium', time: 'Months of writing before it pays', cost: 'EUR 0 to start', stages: [{ label: 'Month 1 - 3', value: 'EUR 0', note: 'building a list, free issues' }, { label: 'Month 4 - 12', value: 'EUR 100 - 800', note: 'first paying readers and sponsorship' }, { label: 'After a year', value: 'EUR 1,000 - 4,500', note: 'a hundred to three hundred paying readers' }], potential: 'Three hundred paying readers at fifteen euro is EUR 4,500 a month. Sponsorship and affiliate come on top.', steps: ['Pick a topic people make money from, not just one they are interested in.', 'Publish twelve weeks for free before turning on a paid tier, which is the usual runway.', 'Price it at ten to fifteen euro a month and a hundred to a hundred and fifty a year.', 'Sell sponsorship to businesses that already know your readers, which earns more than subscriptions alone.', 'Measure monthly how many readers convert, and write more of what works.'], source: 'newletter_2026', source2: 'newsletter_earn_2026', source3: 'community_2026' }],
    },
    risks: { nl: ['De helft van de nieuwsbrieven verdient niets terug.', 'Je moet wekelijks blijven schrijven, ook als er niemand reageert.', 'Lezers zeggen op na zes tot twintig maanden, dus je blijft nieuwe lezers nodig hebben.'], en: ['Half of all newsletters earn nothing back.', 'You must keep writing weekly, even when nobody responds.', 'Subscribers churn after six to twenty months, so you keep needing new readers.'] },
  },
  'gta-6-shorts': {
    score: 92, growth: '+148%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'Creators', exclusive: true,
    momentum: { nl: 'Groeit al acht weken op een rij, nog geen teken van afvlakking.', en: 'Growing for eight weeks straight, no sign of levelling off yet.' },
    barrier: { nl: 'YouTube betaalt pas uit vanaf duizend abonnees en tien miljoen Shorts-views in negentig dagen. Dat duurt bij dagelijkse Shorts vaak maanden. Sponsoring kan eerder geld opleveren.', en: 'YouTube only pays out from a thousand subscribers and ten million Shorts views in ninety days. With daily Shorts that often takes months. Sponsorship can pay sooner.' },
    name: { nl: 'GTA 6 Shortskanaal', en: 'GTA 6 Shorts channel' },
    hook: { nl: 'EUR 500 tot 2.500 per maand na zes maanden', en: 'EUR 500 to 2,500 per month after six months' },
    summary: { nl: 'Korte videos over GTA 6 op YouTube Shorts, TikTok en Instagram Reels trekken massaal kijkers, terwijl het aanbod aan goede kanalen nog klein is.', en: 'Short videos about GTA 6 on YouTube Shorts, TikTok and Instagram Reels attract huge audiences, while the supply of good channels is still small.' },
    why: { nl: ['De game is aangekondigd en de zoekinteresse groeit maanden voor de release.', 'Shorts-algoritmes belonen nieuwe onderwerpen met veel kijkers.', 'Er zijn nog weinig kanalen die zich volledig op dit onderwerp richten.'], en: ['The game is announced and search interest grows months before release.', 'Shorts algorithms reward new topics with high reach.', 'Few channels focus entirely on this topic yet.'] },
    audience: { nl: 'Gamers van 16 tot 34 jaar, en creators die snel willen groeien op korte video.', en: 'Gamers aged 16 to 34, and creators who want fast growth on short video.' },
    moneyNote: { nl: 'Shorts betalen in Europa ongeveer 0,04 tot 0,06 euro per 1.000 views. Het geld komt uit sponsoring, eigen producten en langere videos. Bij 10.000 tot 50.000 abonnees vraagt een kanaal ongeveer 80 tot 160 euro per sponsorbijdrage.', en: 'Shorts pay about EUR 0.04 to 0.06 per 1,000 views in Europe. The money comes from sponsorship, your own products and longer videos. At 10,000 to 50,000 subscribers a channel charges about EUR 80 to 160 per sponsor segment.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '15 tot 25 uur per week', note: 'Elke dag twee tot drie videos maken kost je een uur of drie per dag, zeven dagen per week, met gratis apps.' },
        { route: 'Betaald, met tools', hours: '5 tot 10 uur per week', note: 'Met betaalde sjablonen, een clipper voor het knippen en AI-ondertitels gaat het sneller. Je betaalt ongeveer twintig tot veertig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '15 to 25 hours a week', note: 'Two to three videos a day costs you about three hours daily, seven days a week, with free apps.' },
        { route: 'Paid, with tools', hours: '5 to 10 hours a week', note: 'Paid templates, a clipper for cutting and AI captions speed it up. You pay about twenty to forty euro a month.' },
      ],
    },
    money: {
      nl: [{ model: 'YouTube Shorts-kanaal', difficulty: 'Easy', time: 'Maanden tot uitbetaling, sponsoring kan eerder', cost: 'EUR 0 gratis, tot 40 per maand met tools', stages: [{ label: 'Maand 1 - 3', value: 'EUR 0', note: 'opbouwen, nog geen inkomsten' }, { label: 'Maand 4 - 9', value: 'EUR 80 - 800', note: 'eerste sponsorbijdragen' }, { label: 'Na een jaar', value: 'EUR 500 - 2.500', note: 'kanaal en deals lopen' }], potential: 'Advertenties alleen: EUR 40 tot 60 per miljoen views. Sponsoring is de snellere route.', steps: ['Kies één vaste vorm: 30 seconden gameplay met de sterkste seconde vooraan, geen begroeting.', 'Zoek elke maandag vijf stijgende geluiden in TikTok Creative Center en plan ze voor de week.', 'Monteer met CapCut, zet ondertitels aan en houd tekst binnen het veilige gebied.', 'Publiceer dagelijks twee Shorts, minimaal drie maanden, ook als het traag gaat.', 'Zet vanaf duizend abonnees je mailadres in je kanaal en benader zelf game-merken.'], source: 'ai_services_2026' }],
      en: [{ model: 'YouTube Shorts channel', difficulty: 'Easy', time: 'Months before payout, sponsorship can come sooner', cost: 'EUR 0 free, up to 40 a month with tools', stages: [{ label: 'Month 1 - 3', value: 'EUR 0', note: 'building, no income yet' }, { label: 'Month 4 - 9', value: 'EUR 80 - 800', note: 'first sponsor deals' }, { label: 'After a year', value: 'EUR 500 - 2,500', note: 'channel and deals running' }], potential: 'Ads alone: EUR 40 to 60 per million views. Sponsorship is the faster route.', steps: ['Pick one fixed format: 30 seconds of gameplay with the strongest second first.', 'Every Monday, find five rising sounds in TikTok Creative Center and plan them for the week.', 'Edit in CapCut, turn on captions and keep text inside the safe zone.', 'Publish two Shorts daily for at least three months.', 'Add your email once you pass a thousand subscribers, and approach game brands yourself.'], source: 'ai_services_2026' }],
    },
    risks: { nl: ['Concurrentie neemt snel toe rond de release.', 'Beelden kunnen auteursrechtelijk beschermd zijn.', 'Het onderwerp kan na de hype snel wegzakken.'], en: ['Competition rises fast around release.', 'Footage may be protected by copyright.', 'Interest may fade quickly after the hype.'] },
  },
  'ai-video-verkopen': {
    score: 88, growth: '+121%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Technologie', exclusive: true,
    momentum: { nl: 'Groeit nog, maar het aanbod neemt sneller toe dan de vraag.', en: 'Still growing, but supply is rising faster than demand.' },
    barrier: { nl: 'Je eerste klant betaalt pas als je laat zien dat je het kunt. Reken op twee tot vier weken tot je eerste betaalde video.', en: 'Your first client only pays once you show them you can do it. Expect two to four weeks to your first paid video.' },
    name: { nl: 'AI-video als dienst', en: 'AI video as a service' },
    hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' },
    summary: { nl: 'Bedrijven willen dagelijks korte videos, maar hebben geen editor. Met AI-tools maak je die in minuten en verkoop je ze per stuk of als maandpakket.', en: 'Businesses want daily short videos but have no editor. With AI tools you make them in minutes and sell them per video or as a monthly pack.' },
    why: { nl: ['AI-videotools worden snel goedkoper en makkelijker.', 'Platforms belonen dagelijkse, korte content.', 'Het tekort aan betaalbare editors blijft groot.'], en: ['AI video tools are getting cheaper and easier fast.', 'Platforms reward daily, short-form content.', 'The shortage of affordable editors remains large.'] },
    audience: { nl: 'Horeca, kapsalons, sportscholen en webshops zonder videoteam.', en: 'Restaurants, hair salons, gyms and webshops without a video team.' },
    moneyNote: { nl: 'Bedrijven betalen per video, niet per maand. Een studio vraagt 200 tot 400 euro per video en 250 tot 1.190 euro per maand voor een contentpakket.', en: 'Businesses pay per video, not per month. A studio charges EUR 200 to 400 per video and EUR 250 to 1,190 per month for a content pack.' },
    work: {
      nl: [
        { route: 'Gratis, zelf filmen en monteren', hours: '12 tot 20 uur per week', note: 'Je filmt zelf, monteert zelf en regelt alles per klant. Meer werk, maar vaak geloofwaardiger bij lokale klanten.' },
        { route: 'Betaald, met AI-tools', hours: '4 tot 10 uur per week', note: 'Met avatar, AI-stem en automatische ondertitels maak je in een uur wat anders een dag kost. Je betaalt zestig tot honderd euro per maand.' },
      ],
      en: [
        { route: 'Free, filming and editing yourself', hours: '12 to 20 hours a week', note: 'You film, edit and handle everything per client. More work, but often more credible with local clients.' },
        { route: 'Paid, with AI tools', hours: '4 to 10 hours a week', note: 'With an avatar, AI voice and auto captions you make in an hour what otherwise takes a day. You pay sixty to a hundred euro a month.' },
      ],
    },
    money: {
      nl: [{ model: 'AI-video als dienst voor lokale bedrijven', difficulty: 'Medium', time: 'Twee tot vier weken tot eerste betaling', cost: 'EUR 0 gratis, tot 100 per maand met tools', stages: [{ label: 'Maand 1', value: 'EUR 200 - 800', note: 'eerste losse klanten' }, { label: 'Maand 2 - 6', value: 'EUR 800 - 2.500', note: 'terugkerende klanten' }, { label: 'Na een jaar', value: 'EUR 5.000 - 10.000', note: 'vaste pakketten' }], potential: 'Per video EUR 200 - 400. Maandretainer EUR 250 - 1.190.', steps: ['Kies één branche en maak voor drie bedrijven daarin een voorbeeldvideo, onbetaald.', 'Schrijf per video vijf haken van maximaal acht woorden en test welke het beste werkt.', 'Lever de eerste opdracht binnen een week en vraag om een korte review.', 'Bied de tevreden klant een maandpakket van twaalf videos aan.', 'Breid je gereedschap pas uit als je klanten hebt, niet ervoor.'], source: 'ai_services_2026' }],
      en: [{ model: 'AI video as a service for local businesses', difficulty: 'Medium', time: 'Two to four weeks to first payment', cost: 'EUR 0 free, up to 100 a month with tools', stages: [{ label: 'Month 1', value: 'EUR 200 - 800', note: 'first single clients' }, { label: 'Month 2 - 6', value: 'EUR 800 - 2,500', note: 'returning clients' }, { label: 'After a year', value: 'EUR 5,000 - 10,000', note: 'fixed packages' }], potential: 'Per video EUR 200 - 400. Monthly retainer EUR 250 - 1,190.', steps: ['Pick one sector and make a sample video for three businesses in it, unpaid.', 'Write five hooks of at most eight words per video and test which works best.', 'Deliver the first job within a week and ask for a short review.', 'Offer the happy client a monthly pack of twelve videos.', 'Only expand your tools once you have clients, not before.'], source: 'ai_services_2026' }],
    },
    risks: { nl: ['Veel aanbod met dezelfde tools, dus prijsdruk.', 'Platforms kunnen AI-content minder bereik geven.', 'Kwaliteit valt op als je niets aanpast.'], en: ['Lots of supply with the same tools, so price pressure.', 'Platforms may reduce reach for AI content.', 'Quality shows if you do not add your own touch.'] },
  },
  'tiktok-shop-europa': {
    score: 86, growth: '+76%', phaseKey: 'early',
    phase: { nl: 'Vroege groei', en: 'Early growth' }, cat: 'E-commerce', exclusive: true,
    momentum: { nl: 'Nieuwe markt, versnelt nog steeds.', en: 'New market, still accelerating.' },
    barrier: { nl: 'Commissie wordt pas uitbetaald als de bestelling is geleverd en de retourtermijn voorbij is. Je hebt ook een minimale volgersbasis nodig.', en: 'Commission is only paid once the order is delivered and the return window has passed. You also need a minimum follower base.' },
    name: { nl: 'TikTok Shop verkopen', en: 'Selling on TikTok Shop' },
    hook: { nl: 'Commissie van 9 tot 18 procent', en: 'Commission of 9 to 18 percent' },
    summary: { nl: 'TikTok Shop is in juni 2026 geopend in Nederland, Polen, Belgie en Oostenrijk. De omzet in deze nieuwe markten groeide met 76 procent in een maand.', en: 'TikTok Shop opened in the Netherlands, Poland, Belgium and Austria in June 2026. Revenue in these new markets grew 76 percent in a month.' },
    why: { nl: ['Zes nieuwe Europese markten samen goed voor 33,3 miljoen euro in 30 dagen.', 'Nederland is met 8,0 miljoen euro de tweede markt, met 89 procent groei.', 'Bijna 70 procent van de verkopen loopt via affiliate-creators.'], en: ['Six new European markets together good for EUR 33.3 million in 30 days.', 'The Netherlands is the second market at EUR 8.0 million, growing 89 percent.', 'Almost 70 percent of sales run through affiliate creators.'] },
    audience: { nl: 'Kleine webshops, creators met een publiek, en merken die een nieuw kanaal zoeken.', en: 'Small webshops, creators with an audience, and brands looking for a new channel.' },
    moneyNote: { nl: 'Affiliate-commissies lopen van 1 tot 80 procent, met een mediaan van 9 procent. Op een product van 30 euro is dat ongeveer 2,70 euro. Retouren gaan van je commissie af.', en: 'Affiliate commissions run from 1 to 80 percent, with a median of 9 percent. On a EUR 30 product that is about EUR 2.70. Returns are deducted from your commission.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '10 tot 18 uur per week', note: 'Elke dag een video maken en zelf samples regelen, dat is elke dag een uur of twee werk.' },
        { route: 'Betaald, met tools', hours: '4 tot 8 uur per week', note: 'Met sjablonen, een clipper en betaalde advertenties bereik je sneller meer kopers. Je betaalt ongeveer twintig tot vijftig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '10 to 18 hours a week', note: 'Making a video daily and arranging samples yourself is an hour or two of work every day.' },
        { route: 'Paid, with tools', hours: '4 to 8 hours a week', note: 'Templates, a clipper and paid ads reach more buyers faster. You pay about twenty to fifty euro a month.' },
      ],
    },
    money: {
      nl: [{ model: 'Affiliate-verkoper voor bestaande merken', difficulty: 'Easy', time: 'Vier tot acht weken tot eerste uitbetaling', cost: 'EUR 0 gratis, tot 50 per maand met tools', stages: [{ label: 'Maand 1 - 2', value: 'EUR 0 - 200', note: 'opbouwen en eerste verkopen' }, { label: 'Maand 3 - 6', value: 'EUR 300 - 1.500', note: 'videos die blijven verkopen' }, { label: 'Na een jaar', value: 'EUR 2.000 - 10.000', note: 'meerdere producten' }], potential: 'Commissie 9 tot 18 procent per verkoop.', steps: ['Kies één categorie waarin je zelf iets kunt uitleggen.', 'Zoek producten met een commissie boven de tien procent.', 'Vraag samples aan en publiceer dagelijks een video van 15 tot 30 seconden.', 'Begin elke video met de prijs of de deal in beeld.', 'Kijk na twee weken welke videos verkopen en maak daar vijf varianten van.'], source: 'ai_services_2026' }],
      en: [{ model: 'Affiliate seller for existing brands', difficulty: 'Easy', time: 'Four to eight weeks to first payout', cost: 'EUR 0 free, up to 50 a month with tools', stages: [{ label: 'Month 1 - 2', value: 'EUR 0 - 200', note: 'building and first sales' }, { label: 'Month 3 - 6', value: 'EUR 300 - 1,500', note: 'videos that keep selling' }, { label: 'After a year', value: 'EUR 2,000 - 10,000', note: 'several products' }], potential: 'Commission 9 to 18 percent per sale.', steps: ['Pick one category you can explain yourself.', 'Find products with commission above ten percent.', 'Request samples and publish a 15 to 30 second video daily.', 'Open every video with the price or the deal on screen.', 'After two weeks, see which videos sell and make five variations.'], source: 'ai_services_2026' }],
    },
    risks: { nl: ['Commissies kunnen per maand veranderen.', 'Retouren gaan van je commissie af.', 'Vergunningen en btw-regels per land verschillen.'], en: ['Commission rates can change each month.', 'Returns are deducted from your commission.', 'Permits and VAT rules differ per country.'] },
  },
  'tweedehands-mode': {
    score: 84, growth: '+18%', phaseKey: 'growing',
    phase: { nl: 'Groeiend', en: 'Growing' }, cat: 'Duurzaamheid', exclusive: true,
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
        { route: 'Gratis, zelf doen', hours: '20 tot 30 uur per week', note: 'Inkopen, fotograferen, beschrijven en verzenden doe je allemaal zelf. Dit is handwerk, ook als het goed loopt.' },
        { route: 'Betaald, met tools', hours: '10 tot 18 uur per week', note: 'Met een advertentieprogramma zet je in een keer op Vinted en Depop, en met AI-teksten schrijf je sneller. Je betaalt ongeveer tien tot dertig euro per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '20 to 30 hours a week', note: 'Sourcing, photographing, describing and shipping are all yours. This is manual work, even when it goes well.' },
        { route: 'Paid, with tools', hours: '10 to 18 hours a week', note: 'A listing app puts items on Vinted and Depop at once, and AI copy speeds up writing. You pay about ten to thirty euro a month.' },
      ],
    },
    money: {
      nl: [{ model: 'Inkopen bij groothandel en online verkopen', difficulty: 'Medium', time: 'Eerste verkoop binnen weken, vast inkomen na maanden', cost: 'EUR 200 tot 500 inkoop', stages: [{ label: 'Maand 1', value: 'EUR 100 - 400', note: 'weinig items, eerste verkopen' }, { label: 'Maand 3 - 6', value: 'EUR 500 - 1.500', note: 'voorraad groeit' }, { label: 'Na een jaar', value: 'EUR 2.000 - 4.500', note: 'honderden items online' }], potential: 'Marge is hoog: inkoop is vaak een derde van de verkoopprijs.', steps: ['Kies één categorie, bijvoorbeeld denim, workwear of kinderkleding.', 'Koop per partij in bij een groothandel, geen losse kringloopstukken.', 'Fotografeer in dezelfde stijl, meet elk kledingstuk en vermeld de staat eerlijk.', 'Zet dezelfde items op Vinted en Depop tegelijk.', 'Houd per item inkoop, verkoop en kosten bij, en herinvesteer de eerste twee maanden volledig.'], source: 'ai_services_2026' }],
      en: [{ model: 'Wholesale sourcing and selling online', difficulty: 'Medium', time: 'First sale in weeks, steady income after months', cost: 'EUR 200 to 500 in sourcing', stages: [{ label: 'Month 1', value: 'EUR 100 - 400', note: 'few items, first sales' }, { label: 'Month 3 - 6', value: 'EUR 500 - 1,500', note: 'stock growing' }, { label: 'After a year', value: 'EUR 2,000 - 4,500', note: 'hundreds of items listed' }], potential: 'Margins are high: sourcing is often a third of the sale price.', steps: ['Pick one category, such as denim, workwear or kids clothing.', 'Buy in batches from a wholesaler.', 'Photograph in the same style, measure every garment and state the condition honestly.', 'List the same items on Vinted and Depop at once.', 'Track sourcing, sale and costs per item, and reinvest everything for the first two months.'], source: 'ai_services_2026' }],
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
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '25 tot 35 uur per week', note: 'Inkopen, etiketten maken, verzenden en klanten helpen doe je allemaal zelf. Dit is een van de arbeidsintensiefste opties.' },
        { route: 'Betaald, met tools', hours: '12 tot 20 uur per week', note: 'Een leverancier die direct verzendt en kant-en-klare etiketten scheelt je veel uren. Je betaalt dertig tot tachtig euro per maand aan tools en verzending.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '25 to 35 hours a week', note: 'Buying, making labels, shipping and helping customers are all yours. This is one of the most labour-heavy options.' },
        { route: 'Paid, with tools', hours: '12 to 20 hours a week', note: 'A supplier that ships directly and ready-made labels save many hours. You pay thirty to eighty euro a month in tools and shipping.' },
      ],
    },
    money: {
      nl: [{ model: 'Eigen merk voor hervulbare schoonmaakmiddelen', difficulty: 'Hard', time: 'Maanden, door inkoop en productie', cost: 'EUR 1.000 tot 3.000', stages: [{ label: 'Maand 1 - 3', value: 'EUR 0', note: 'product ontwikkelen' }, { label: 'Maand 4 - 9', value: 'EUR 500 - 2.000', note: 'eerste klanten' }, { label: 'Na een jaar', value: 'EUR 3.000 - 8.000', note: 'abonnementen lopen' }], potential: 'Bij herhaalaankopen bouw je omzet op per klant.', steps: ['Begin met drie producten, bijvoorbeeld allesreiniger, glasreiniger en een navulling.', 'Zoek een producent die tabletten of concentraten levert.', 'Verkoop een startpakket met een herbruikbare fles en een eerste navulling.', 'Zet daarna een navulabonnement op.', 'Benader sportscholen en kantoren voor een zakelijk pakket.'], source: 'ai_services_2026' }],
      en: [{ model: 'Your own refillable cleaning brand', difficulty: 'Hard', time: 'Months, due to sourcing and production', cost: 'EUR 1,000 to 3,000', stages: [{ label: 'Month 1 - 3', value: 'EUR 0', note: 'developing the product' }, { label: 'Month 4 - 9', value: 'EUR 500 - 2,000', note: 'first customers' }, { label: 'After a year', value: 'EUR 3,000 - 8,000', note: 'subscriptions running' }], potential: 'Repeat purchases build revenue per customer.', steps: ['Start with three products.', 'Find a producer of tablets or concentrates.', 'Sell a starter kit with a reusable bottle.', 'Then set up a refill subscription.', 'Approach gyms and offices for a business pack.'], source: 'ai_services_2026' }],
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
    moneyNote: { nl: 'De verkoop van refurbished smartphones steeg 38 procent in 2025 en nog eens 39,4 procent in het eerste kwartaal van 2026. Reken op tien tot dertig euro winst per toestel.', en: 'Refurbished smartphone sales rose 38 percent in 2025 and another 39.4 percent in the first quarter of 2026. Expect ten to thirty euro profit per device.' },
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '15 tot 25 uur per week', note: 'Testen, fotograferen, beschrijven en verzenden doe je zelf. Elk toestel kost je een half uur handwerk.' },
        { route: 'Betaald, met tools', hours: '8 tot 15 uur per week', note: 'Testsoftware en een groothandel die direct levert schelen tijd. Je betaalt vooral in de inkoop, niet in abonnementen.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '15 to 25 hours a week', note: 'Testing, photographing, describing and shipping are yours. Each device takes half an hour of work.' },
        { route: 'Paid, with tools', hours: '8 to 15 hours a week', note: 'Test software and a wholesaler that delivers directly save time. You pay mostly in sourcing, not subscriptions.' },
      ],
    },
    money: {
      nl: [{ model: 'Inkopen en doorverkopen per categorie', difficulty: 'Medium', time: 'Een tot twee maanden tot je marge klopt', cost: 'EUR 200 tot 500 inkoop', stages: [{ label: 'Maand 1', value: 'EUR 100 - 400', note: 'eerste toestellen' }, { label: 'Maand 3 - 6', value: 'EUR 500 - 1.500', note: 'vaste aanvoer' }, { label: 'Na een jaar', value: 'EUR 2.000 - 6.000', note: 'eigen voorraad en garantie' }], potential: 'Tien tot dertig euro winst per toestel. Honderd toestellen per maand is 1.000 tot 3.000 euro.', steps: ['Kies één categorie, bijvoorbeeld laptops van een bepaald merk.', 'Koop alleen met garantie en test elk toestel meteen bij binnenkomst.', 'Beschrijf de staat eerlijk en maak fotos van krassen.', 'Geef drie maanden eigen garantie.', 'Zet je winst de eerste maanden opzij voor defecte toestellen.'], source: 'ai_services_2026' }],
      en: [{ model: 'Buy and resell within one category', difficulty: 'Medium', time: 'One to two months before your margin holds', cost: 'EUR 200 to 500 in sourcing', stages: [{ label: 'Month 1', value: 'EUR 100 - 400', note: 'first devices' }, { label: 'Month 3 - 6', value: 'EUR 500 - 1,500', note: 'steady supply' }, { label: 'After a year', value: 'EUR 2,000 - 6,000', note: 'own stock and warranty' }], potential: 'Ten to thirty euro profit per device. A hundred devices a month is EUR 1,000 to 3,000.', steps: ['Pick one category, such as laptops of a single brand.', 'Only buy with warranty and test every device on arrival.', 'Describe the condition honestly and photograph scratches.', 'Give three months of your own warranty.', 'Set aside your profit in the first months for faulty devices.'], source: 'ai_services_2026' }],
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
    work: {
      nl: [
        { route: 'Gratis, zelf doen', hours: '10 tot 18 uur per week', note: 'Filmen, monteren, publiceren en sessies geven doe je zelf. Het werk zit in zichtbaar blijven, niet in tools.' },
        { route: 'Betaald, met tools', hours: '6 tot 12 uur per week', note: 'Een boekingssysteem en automatische betaling schelen administratie. Tools kosten vooral per transactie, niet per maand.' },
      ],
      en: [
        { route: 'Free, doing it yourself', hours: '10 to 18 hours a week', note: 'Filming, editing, publishing and running sessions are yours. The work is in staying visible, not in tools.' },
        { route: 'Paid, with tools', hours: '6 to 12 hours a week', note: 'A booking system and automatic payment save admin. Tools cost mainly per transaction, not per month.' },
      ],
    },
    money: {
      nl: [{ model: 'Online begeleiding of cursus', difficulty: 'Medium', time: 'Vier tot acht weken tot eerste betaling', cost: 'EUR 0 om te starten', stages: [{ label: 'Maand 1', value: 'EUR 100 - 500', note: 'eerste losse sessies' }, { label: 'Maand 2 - 6', value: 'EUR 500 - 2.000', note: 'vaste clienten' }, { label: 'Na een jaar', value: 'EUR 2.000 - 8.000', note: 'trajecten en groepen' }], potential: 'Een sessie levert 60 tot 120 euro op. Een groepscursus met tien deelnemers is 500 euro per ronde.', steps: ['Kies één concreet probleem dat je oplost, niet alles tegelijk.', 'Maak tien korte videos waarin je laat zien hoe je werkt, met jezelf in beeld.', 'Bied de eerste drie sessies tegen een lagere prijs aan in ruil voor een review.', 'Verkoop daarna een traject van vier sessies.', 'Start pas met een groepscursus als je een wachtlijst hebt.'], source: 'ai_services_2026' }],
      en: [{ model: 'Online guidance or a course', difficulty: 'Medium', time: 'Four to eight weeks to first payment', cost: 'EUR 0 to start', stages: [{ label: 'Month 1', value: 'EUR 100 - 500', note: 'first single sessions' }, { label: 'Month 2 - 6', value: 'EUR 500 - 2,000', note: 'regular clients' }, { label: 'After a year', value: 'EUR 2,000 - 8,000', note: 'programmes and groups' }], potential: 'A session brings EUR 60 to 120. A group course with ten participants is EUR 500 per round.', steps: ['Pick one concrete problem you solve.', 'Make ten short videos showing how you work, with yourself on camera.', 'Offer the first three sessions at a lower price in return for a review.', 'Then sell a programme of four sessions.', 'Only start a group course once you have a waiting list.'], source: 'ai_services_2026' }],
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
    work: 'Wat het je kost aan tijd', workRoute: 'Route', workHours: 'Tijd per week',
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
    work: 'What it costs you in time', workRoute: 'Route', workHours: 'Hours per week',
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
          <p className={label}>{t.work}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {trend.work[lang].map((w: any) => (
              <div key={w.route} className={card}>
                <p className="text-base font-semibold">{w.route}</p>
                <p className={`mt-2 text-xs font-semibold uppercase tracking-wide ${muted}`}>
                  {t.workHours}
                </p>
                <p className="mt-1 text-lg font-bold">{w.hours}</p>
                <p className={`mt-2 text-sm ${muted}`}>{w.note}</p>
              </div>
            ))}
          </div>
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
