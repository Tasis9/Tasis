'use client';

import { useState } from 'react';
import Link from 'next/link';
import { scoreTier, planFor, planLabel, planClass } from './theme';
import { useLang } from './components/LanguageProvider';

const catLabel: Record<string, string> = {
  Creators: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  Technologie: 'bg-sky-500/10 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  'E-commerce': 'bg-violet-500/10 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  Duurzaamheid: 'bg-teal-500/10 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300',
  Wellness: 'bg-rose-500/10 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  Automatisering: 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300',
};

const phaseNames = {
  nl: { front: 'Koploper', early: 'Nu instappen', growing: 'Volop kans', saturated: 'Te laat voor instap' },
  en: { front: 'Front runner', early: 'Enter now', growing: 'Wide open', saturated: 'Too late to enter' },
};

const trends = [
  { slug: 'ai-automatisering', name: { nl: 'AI-automatisering voor bedrijven', en: 'AI automation for businesses' }, cat: { nl: 'Automatisering', en: 'Automatisering' }, score: 93, phaseKey: 'early', hook: { nl: 'EUR 1.800 tot 4.500 per opdracht', en: 'EUR 1,800 to 4,500 per project' }, sources: 3, freshness: 'dec 2026', tag: 'fastest' },
  { slug: 'gta-6-shorts', name: { nl: 'GTA 6 Shortskanaal', en: 'GTA 6 Shorts channel' }, cat: { nl: 'Creators', en: 'Creators' }, score: 92, phaseKey: 'early', hook: { nl: 'EUR 500 tot 2.500 per maand', en: 'EUR 500 to 2,500 per month' }, sources: 3, freshness: 'dec 2026', tag: 'new' },
  { slug: 'ai-video-verkopen', name: { nl: 'AI-video als dienst', en: 'AI video as a service' }, cat: { nl: 'Technologie', en: 'Technologie' }, score: 88, phaseKey: 'growing', hook: { nl: 'EUR 200 tot 400 per video', en: 'EUR 200 to 400 per video' }, sources: 5, freshness: 'dec 2026', tag: 'new' },
];

const ui = {
  nl: {
    badge: 'Nieuw',
    title: 'Zie wat morgen groeit.',
    intro: 'Tasis Europe volgt vroeg groeiende marktsignalen en vertaalt ze naar een concreet verdienmodel. Elf kansen, met het bewijs eronder.',
    ctaPrimary: 'Bekijk alle trends',
    ctaSecondary: 'Hoe het werkt',
    howTitle: 'Hoe Tasis werkt',
    howIntro: 'Van signaal naar een verdienmodel waar je iets mee kunt, in vier stappen.',
    how: [
      { n: '1', title: 'Wij vinden de kansen', text: 'We volgen Europese bronnen, marktplaatsen, webshops en communities, en laten losse pieken vallen. Elke kans krijgt een score uit fase, groei, moeite, startkosten en bronnen. Dit is gratis.', level: 'Gratis' },
      { n: '2', title: 'Wij rekenen het verdienmodel uit', text: 'Wat het kost, hoeveel uur per week het vraagt, wat het per maand kan opleveren en een stappenplan van acht stappen.', level: 'Starter' },
      { n: '3', title: 'Wij leveren het gereedschap', text: 'Per kans de tools met de gratis en de betaalde versie naast elkaar, dus je ziet waar je niets betaalt en waar wel.', level: 'Starter Plus' },
      { n: '4', title: 'Wij tonen ons bewijs', text: 'Elke kans noemt zijn bronnen met een link, zodat je het zelf kunt natrekken, met de cijfers achter de score.', level: 'Pro' },
    ],
    example: 'Voorbeeld van een kans',
    exampleNote: 'Zo ziet elke kaart eruit. De score komt uit fase, groei, moeite, kosten en bronnen.',
    topTitle: 'Sterkste kansen nu',
    topIntro: 'De drie trends met de hoogste Tasis Opportunity Score. Alle elf staan op het dashboard.',
    allCta: 'Bekijk alle elf trends',
    open: 'Bekijk kans',
    sourcesWord: 'bronnen',
    updated: 'bijgewerkt',
    proTitle: 'Gratis is de hele trend',
    proText: 'Je ziet altijd de score, de fase, het waarom en de risico\'s. Je betaalt voor het werk dat je anders zelf doet: het verdienmodel, het stappenplan, de tools en de bronnen.',
    proCta: 'Vergelijk de abonnementen',
    whyTitle: 'Waarom Tasis',
    why: [
      { title: 'Wij kijken naar Europa', text: 'De grote platforms komen uit Amerika en dekken onze markt dun. Wij volgen wat hier speelt.' },
      { title: 'Wij noemen onze bronnen', text: 'Geen cijfer zonder herkomst. Je kunt alles zelf controleren in plaats van ons op ons woord te geloven.' },
      { title: 'Wij beloven niets wat we niet weten', text: 'Bedragen zijn bandbreedtes, geen garantie. Waar iets onzeker is, zeggen we dat.' },
    ],
    newsletterTitle: 'Elke week de sterkste signalen',
    newsletterText: 'Eén mail per week met de trends die het snelst groeien.',
    newsletterPlaceholder: 'Je e-mailadres',
    newsletterCta: 'Aanmelden',
    newsletterDone: 'Bedankt, je staat op de lijst.',
  },
  en: {
    badge: 'New',
    title: 'See what grows tomorrow.',
    intro: 'Tasis Europe tracks early market signals and turns them into a concrete business model. Eleven opportunities, with the evidence underneath.',
    ctaPrimary: 'Browse all trends',
    ctaSecondary: 'How it works',
    howTitle: 'How Tasis works',
    howIntro: 'From signal to a business model you can act on, in four steps.',
    how: [
      { n: '1', title: 'We find the opportunities', text: 'We follow European sources, marketplaces, webshops and communities, and drop one-off spikes. Every opportunity gets a score from phase, growth, effort, startup cost and sources. This is free.', level: 'Free' },
      { n: '2', title: 'We work out the money model', text: 'What it costs, how many hours a week it takes, what it can bring in per month and a playbook of eight steps.', level: 'Starter' },
      { n: '3', title: 'We hand you the tools', text: 'Per opportunity the tools with the free and the paid version side by side, so you see where you pay nothing and where you pay.', level: 'Starter Plus' },
      { n: '4', title: 'We show our evidence', text: 'Every opportunity names its sources with a link, so you can check it yourself, with the numbers behind the score.', level: 'Pro' },
    ],
    example: 'Example of an opportunity',
    exampleNote: 'This is what every card looks like. The score comes from phase, growth, effort, cost and sources.',
    topTitle: 'Strongest opportunities now',
    topIntro: 'The three trends with the highest Tasis Opportunity Score. All eleven are on the dashboard.',
    allCta: 'View all eleven trends',
    open: 'View opportunity',
    sourcesWord: 'sources',
    updated: 'updated',
    proTitle: 'Free is the full trend',
    proText: 'You always see the score, the phase, the reasoning and the risks. You pay for the work you would otherwise do yourself: the money model, the playbook, the tools and the sources.',
    proCta: 'Compare the plans',
    whyTitle: 'Why Tasis',
    why: [
      { title: 'We look at Europe', text: 'The big platforms come from the US and cover our market thinly. We follow what happens here.' },
      { title: 'We name our sources', text: 'No figure without its origin. You can check it all yourself instead of taking our word for it.' },
      { title: 'We promise nothing we do not know', text: 'Amounts are ranges, not a guarantee. Where something is uncertain, we say so.' },
    ],
    newsletterTitle: 'The strongest signals, every week',
    newsletterText: 'One email a week with the fastest growing trends.',
    newsletterPlaceholder: 'Your email address',
    newsletterCta: 'Subscribe',
    newsletterDone: 'Thank you, you are on the list.',
  },
};

export default function HomePage() {
  const { lang } = useLang();
  const [sent, setSent] = useState(false);

  const t = ui[lang];
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:shadow-none';

  const cardView = (tr: (typeof trends)[number]) => {
    const tier = scoreTier(tr.score);
    const plan = planFor(tr.score, tr.phaseKey, tr.sources);
    const phaseName =
      phaseNames[lang][tr.phaseKey as keyof typeof phaseNames['nl']] || tr.phaseKey;
    return (
      <div key={tr.slug} className={card}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${
              catLabel[tr.cat.nl] ||
              'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {tr.cat[lang]}
          </span>

          <div className="flex items-center gap-3">
            <Link href={`/pricing?plan=${plan}`} className={planClass[plan]}>
              {planLabel[plan][lang]}
            </Link>
            <div
              className="flex h-14 w-14 flex-none items-center justify-center rounded-full border-4"
              style={{ borderColor: tier.color, color: tier.color }}
            >
              <span className="text-lg font-bold">{tr.score}</span>
            </div>
          </div>
        </div>

        <p className="mt-2 text-right text-xs font-semibold" style={{ color: tier.color }}>
          {phaseName}
        </p>

        <Link href={`/trends/${tr.slug}`} className="mt-4 block min-h-[3.4rem]">
          <h3 className="text-lg font-bold leading-snug tracking-tight hover:text-emerald-600 dark:hover:text-emerald-400">
            {tr.name[lang]}
          </h3>
        </Link>

        <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
            {lang === 'nl' ? 'Opbrengst' : 'Earnings'}
          </p>
          <p className="mt-1 text-base font-semibold text-emerald-700 dark:text-emerald-300">
            {tr.hook[lang]}
          </p>
        </div>

        <div
          className={`mt-auto flex items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs dark:border-slate-700 ${muted}`}
        >
          <span className="truncate">
            {tr.sources} {t.sourcesWord} &middot; {t.updated} {tr.freshness}
          </span>
          <Link
            href={`/trends/${tr.slug}`}
            className="flex-none font-semibold text-emerald-600 transition hover:translate-x-0.5 dark:text-emerald-400"
          >
            {t.open} &rarr;
          </Link>
        </div>
      </div>
    );
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <section className="max-w-3xl">
        <span className="inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
          {t.badge}
        </span>
        <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          {t.title}
        </h1>
        <p className={`mt-5 text-lg ${muted}`}>{t.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/trends"
            className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
          >
            {t.ctaPrimary}
          </Link>
          <Link
            href="#hoe"
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 dark:border-slate-600 dark:text-slate-200"
          >
            {t.ctaSecondary}
          </Link>
        </div>
      </section>

      <section id="hoe" className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">{t.howTitle}</h2>
        <p className={`mt-2 max-w-2xl ${muted}`}>{t.howIntro}</p>

        <div className="mt-6 grid gap-5 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-3">
            {t.how.map((h) => (
              <div key={h.n} className={card + ' flex-row'}>
                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    {h.n}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-lg font-semibold">{h.title}</p>
                      <span className="rounded bg-slate-500/15 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {h.level}
                      </span>
                    </div>
                    <p className={`mt-2 text-sm ${muted}`}>{h.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t.example}
            </p>
            <div className="mt-3">{cardView(trends[0])}</div>
            <p className={`mt-3 text-xs ${muted}`}>{t.exampleNote}</p>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">{t.topTitle}</h2>
        <p className={`mt-2 ${muted}`}>{t.topIntro}</p>
        <div className="mt-6 grid items-stretch gap-5 md:grid-cols-3">
          {trends.slice(1).map(cardView)}
        </div>
        <div className="mt-6">
          <Link
            href="/trends"
            className="inline-block rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 dark:border-slate-600 dark:text-slate-200"
          >
            {t.allCta} &rarr;
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-amber-500/50 bg-amber-500/10 p-6">
          <span className="text-amber-700 dark:text-amber-300">&#128274;</span>
          <div className="flex-1">
            <p className="font-semibold">{t.proTitle}</p>
            <p className={`mt-1 text-sm ${muted}`}>{t.proText}</p>
          </div>
          <Link
            href="/pricing"
            className="rounded-lg border border-amber-500/60 px-4 py-2 text-sm font-semibold text-amber-700 dark:border-amber-400/60 dark:text-amber-300"
          >
            {t.proCta}
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">{t.whyTitle}</h2>
        <div className="mt-6 grid items-stretch gap-5 md:grid-cols-3">
          {t.why.map((w) => (
            <div key={w.title} className={card}>
              <p className="text-lg font-semibold">{w.title}</p>
              <p className={`mt-2 text-sm ${muted}`}>{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-md shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none">
          <h2 className="text-2xl font-bold tracking-tight">{t.newsletterTitle}</h2>
          <p className={`mt-2 ${muted}`}>{t.newsletterText}</p>
          {sent ? (
            <p className="mt-5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              {t.newsletterDone}
            </p>
          ) : (
            <form
              className="mt-6 flex flex-wrap justify-center gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input
                type="email"
                required
                placeholder={t.newsletterPlaceholder}
                className="w-full max-w-xs rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600"
              >
                {t.newsletterCta}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
