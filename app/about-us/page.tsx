'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

const ui = {
  nl: {
    kicker: 'Over Tasis',
    title: 'Wij zoeken de trends die de grote platforms missen.',
    intro:
      'Tasis is gebouwd voor ondernemers, creators en webshops in Europa. Niet voor grote merken met een eigen onderzoeksafdeling, maar voor mensen die zelf moeten beslissen waar ze hun tijd en geld in steken.',
    whyTitle: 'Waarom bij ons',
    why: [
      {
        h: 'Wij kijken naar Europa',
        p: 'De grote trendplatforms komen uit Amerika en dekken onze markt dun. Wij volgen Europese bronnen, marktplaatsen en communities, en laten zien wat hier speelt.',
      },
      {
        h: 'Wij laten het verdienmodel zien',
        p: 'Andere platforms tonen dat iets groeit. Bij Tasis zie je per kans hoe je er geld mee verdient: businessmodel, moeilijkheid, startkosten en een stappenplan.',
      },
      {
        h: 'Wij noemen onze bronnen',
        p: 'Bij elke kans staat waar de cijfers vandaan komen, met een link. Je kunt alles zelf natrekken in plaats van ons op ons woord te geloven.',
      },
      {
        h: 'Wij beloven niets wat we niet weten',
        p: 'Bedragen zijn bandbreedtes over de tijd, geen garantie. Waar iets onzeker is, zeggen we dat. Dat is prettiger dan een gouden berg die niet komt.',
      },
      {
        h: 'Wij zijn betaalbaar',
        p: 'Van gratis tot een paar tientjes per maand. Geen jaarcontract dat je vastzet voordat je weet of het werkt.',
      },
    ],
    howTitle: 'Hoe wij aan onze kansen komen',
    how: [
      'We volgen signalen uit zoekgedrag, marktplaatsen, webshops, communities en nieuws.',
      'We vergelijken groei over meerdere bronnen en laten losse pieken vallen.',
      'We scoren elke kans op groei, nieuwheid, bronspreiding en betrouwbaarheid.',
      'We werken per kans het verdienmodel uit, met de cijfers die er zijn.',
    ],
    ctaTitle: 'Klaar om te kijken wat er aankomt?',
    ctaText:
      'Begin gratis met het dashboard. Wil je het volledige verdienmodel bij elke kans, dan zit dat in Pro.',
    ctaFree: 'Bekijk trends',
    ctaPricing: 'Bekijk abonnementen',
    note: 'Alle getoonde cijfers op deze site zijn demodata en schattingen, bedoeld om richting te geven.',
  },
  en: {
    kicker: 'About Tasis',
    title: 'We find the trends the big platforms miss.',
    intro:
      'Tasis is built for entrepreneurs, creators and webshops in Europe. Not for large brands with a research team, but for people who have to decide themselves where their time and money go.',
    whyTitle: 'Why choose us',
    why: [
      {
        h: 'We look at Europe',
        p: 'The big trend platforms come from the US and cover our market thinly. We follow European sources, marketplaces and communities, and show what is happening here.',
      },
      {
        h: 'We show the money side',
        p: 'Other platforms show that something is growing. At Tasis you see how to make money with it: business model, difficulty, startup cost and a playbook.',
      },
      {
        h: 'We name our sources',
        p: 'Every opportunity lists where the numbers come from, with a link. You can check it all yourself instead of taking our word for it.',
      },
      {
        h: 'We promise nothing we do not know',
        p: 'Amounts are ranges over time, not a guarantee. Where something is uncertain, we say so. That beats a golden mountain that never arrives.',
      },
      {
        h: 'We stay affordable',
        p: 'From free to a few tens per month. No annual contract that locks you in before you know whether it works.',
      },
    ],
    howTitle: 'How we find our opportunities',
    how: [
      'We follow signals from search behaviour, marketplaces, webshops, communities and news.',
      'We compare growth across several sources and drop one-off spikes.',
      'We score each opportunity on growth, novelty, source spread and reliability.',
      'We work out the money side per opportunity, with the numbers that exist.',
    ],
    ctaTitle: 'Ready to see what is coming?',
    ctaText:
      'Start free with the dashboard. If you want the full business model for every opportunity, that is in Pro.',
    ctaFree: 'View trends',
    ctaPricing: 'View plans',
    note: 'All figures shown on this site are demo data and estimates, meant to give direction.',
  },
};

export default function AboutUsPage() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
        {t.kicker}
      </p>
      <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
        {t.title}
      </h1>
      <p className={`mt-5 text-lg ${muted}`}>{t.intro}</p>

      <section className="mt-14">
        <h2 className="text-2xl font-bold">{t.whyTitle}</h2>
        <div className="mt-6 space-y-5">
          {t.why.map((w, i) => (
            <div key={w.h} className={card}>
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold">{w.h}</h3>
              </div>
              <p className={`mt-3 text-sm ${muted}`}>{w.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold">{t.howTitle}</h2>
        <ul className="mt-4 space-y-3">
          {t.how.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="text-emerald-500">&#10003;</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-6">
          <h2 className="text-xl font-bold">{t.ctaTitle}</h2>
          <p className={`mt-3 text-sm ${muted}`}>{t.ctaText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/trends"
              className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-white"
            >
              {t.ctaFree}
            </Link>
            <Link
              href="/pricing"
              className="rounded-lg border border-slate-300 px-5 py-3 font-semibold dark:border-slate-600"
            >
              {t.ctaPricing}
            </Link>
          </div>
        </div>
      </section>

      <p className={`mt-12 text-sm ${muted}`}>{t.note}</p>
    </main>
  );
}
