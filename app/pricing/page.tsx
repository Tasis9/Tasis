'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

const ui = {
  nl: {
    title: 'Prijzen',
    intro: 'Free laat zien wat er gebeurt. Pro laat zien hoe je eraan verdient.',
    soon: 'Binnenkort beschikbaar',
    vat: 'Prijzen zijn inclusief btw indien van toepassing.',
    whatItIs: 'Waarvoor het is',
    whatYouGet: 'Wat je krijgt',
    whoFor: 'Voor wie',
    plans: [
      {
        name: 'Free',
        price: '€0',
        period: 'per maand',
        who: 'Voor wie wil zien wat er speelt.',
        what: [
          'Toegang tot het trenddashboard',
          'Bekende trends met score, groei en fase',
          'Wekelijkse trendupdate',
        ],
        for: 'Nieuwsgierige gebruikers en oriënteerders.',
        gold: false,
      },
      {
        name: 'Starter',
        price: '€2,99',
        period: 'per maand',
        who: 'Voor wie trends volgt en zelf onderzoek doet.',
        what: [
          'Alles uit Free',
          'Volledige trendinformatie en bronnen',
          'Onbeperkt favorieten opslaan',
        ],
        for: 'Mensen die trends willen volgen.',
        gold: false,
      },
      {
        name: 'Pro',
        price: '€12,99',
        period: 'per maand',
        who: 'Voor wie geld wil verdienen met trends.',
        what: [
          'Alles uit Starter',
          'Alle exclusieve kansen en premium trends',
          'Bij elke trend een businessmodel, startkosten en een stappenplan',
          'Trendmeldingen en filters',
        ],
        for: 'Ondernemers, creators en webshops.',
        gold: true,
      },
    ],
  },
  en: {
    title: 'Pricing',
    intro: 'Free shows you what is happening. Pro shows you how to make money with it.',
    soon: 'Coming soon',
    vat: 'Prices include VAT where applicable.',
    whatItIs: 'What it is',
    whatYouGet: 'What you get',
    whoFor: 'Who it is for',
    plans: [
      {
        name: 'Free',
        price: '€0',
        period: 'per month',
        who: 'For anyone who wants to see what is trending.',
        what: [
          'Access to the trend dashboard',
          'Known trends with score, growth and phase',
          'Weekly trend update',
        ],
        for: 'Curious users and explorers.',
        gold: false,
      },
      {
        name: 'Starter',
        price: '€2.99',
        period: 'per month',
        who: 'For people who follow trends and do their own research.',
        what: [
          'Everything in Free',
          'Full trend information and sources',
          'Unlimited favourites',
        ],
        for: 'People who follow trends.',
        gold: false,
      },
      {
        name: 'Pro',
        price: '€12.99',
        period: 'per month',
        who: 'For people who want to make money with trends.',
        what: [
          'Everything in Starter',
          'Every exclusive and premium opportunity',
          'A business model, startup cost and playbook for every trend',
          'Trend alerts and filters',
        ],
        for: 'Entrepreneurs, creators and webshops.',
        gold: true,
      },
    ],
  },
};

export default function PricingPage() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const muted = 'text-slate-500 dark:text-slate-400';
  const base =
    'rounded-xl border bg-white p-6 dark:bg-slate-900';
  const normal = `${base} border-slate-200 dark:border-slate-700`;
  const gold = `${base} border-amber-500/60 dark:border-amber-400/60`;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold">{t.title}</h1>
      <p className={`mt-3 max-w-2xl ${muted}`}>{t.intro}</p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {t.plans.map((p) => (
          <div key={p.name} className={p.gold ? gold : normal}>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold">{p.name}</h2>
              {p.gold && (
                <span className="rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300">
                  Premium
                </span>
              )}
            </div>

            <p className="mt-4 text-3xl font-bold">
              {p.price}
              <span className={`ml-2 text-sm font-normal ${muted}`}>
                {p.period}
              </span>
            </p>

            <p className={`mt-4 text-xs uppercase ${muted}`}>{t.whoFor}</p>
            <p className="mt-1 font-medium">{p.who}</p>

            <p className={`mt-5 text-xs uppercase ${muted}`}>{t.whatYouGet}</p>
            <ul className="mt-2 space-y-2 text-sm">
              {p.what.map((w) => (
                <li key={w} className="flex gap-2">
                  <span className="text-emerald-500">&#10003;</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>

            <p className={`mt-5 text-xs ${muted}`}>{p.for}</p>

            {p.name === 'Free' ? (
              <Link
                href="/trends"
                className="mt-6 block rounded-lg bg-emerald-500 px-4 py-3 text-center font-semibold text-white"
              >
                {lang === 'nl' ? 'Begin gratis' : 'Start free'}
              </Link>
            ) : (
              <button
                disabled
                className={`mt-6 w-full rounded-lg border px-4 py-3 font-semibold ${
                  p.gold
                    ? 'border-amber-500/60 text-amber-700 dark:border-amber-400/60 dark:text-amber-300'
                    : 'border-slate-300 dark:border-slate-600'
                }`}
              >
                {t.soon}
              </button>
            )}
          </div>
        ))}
      </div>

      <p className={`mt-8 text-sm ${muted}`}>{t.vat}</p>
    </main>
  );
}
