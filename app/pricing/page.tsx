'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

const ui = {
  nl: {
    title: 'Prijzen',
    intro: 'Free laat zien wat er gebeurt. Pro laat zien hoe je eraan verdient.',
    soon: 'Binnenkort beschikbaar',
    start: 'Start gratis',
    vat: 'Prijzen zijn inclusief btw indien van toepassing.',
    whoFor: 'Voor wie',
    whatYouGet: 'Wat je krijgt',
    popular: 'Meest gekozen',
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
        gold: false,
      },
      {
        name: 'Starter Plus',
        price: '€6,99',
        period: 'per maand',
        who: 'Voor wie een paar kansen wil uitproberen.',
        what: [
          'Alles uit Starter',
          'Het verdienmodel bij bekende trends',
          'Twee premium kansen per maand',
        ],
        gold: false,
      },
      {
        name: 'Pro',
        price: '€12,99',
        period: 'per maand',
        who: 'Voor wie geld wil verdienen met trends.',
        what: [
          'Alles uit Starter Plus',
          'Alle exclusieve kansen zonder limiet',
          'Bij elke trend een businessmodel, startkosten en een stappenplan',
          'Trendmeldingen en filters',
        ],
        gold: true,
      },
    ],
  },
  en: {
    title: 'Pricing',
    intro: 'Free shows you what is happening. Pro shows you how to make money with it.',
    soon: 'Coming soon',
    start: 'Start free',
    vat: 'Prices include VAT where applicable.',
    whoFor: 'Who it is for',
    whatYouGet: 'What you get',
    popular: 'Most chosen',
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
        gold: false,
      },
      {
        name: 'Starter Plus',
        price: '€6.99',
        period: 'per month',
        who: 'For people who want to try a few opportunities.',
        what: [
          'Everything in Starter',
          'The money side of known trends',
          'Two premium opportunities per month',
        ],
        gold: false,
      },
      {
        name: 'Pro',
        price: '€12.99',
        period: 'per month',
        who: 'For people who want to make money with trends.',
        what: [
          'Everything in Starter Plus',
          'Every exclusive opportunity without a limit',
          'A business model, startup cost and playbook for every trend',
          'Trend alerts and filters',
        ],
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
  const normal =
    'flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900';
  const gold =
    'relative flex flex-col rounded-2xl border-2 border-amber-500/70 bg-white p-6 shadow-2xl shadow-amber-500/10 md:-mt-4 md:mb-4 dark:bg-slate-900';

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t.title}</h1>
      <p className={`mt-3 max-w-2xl ${muted}`}>{t.intro}</p>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {t.plans.map((p) => (
          <div key={p.name} className={p.gold ? gold : normal}>
            {p.gold && (
              <span className="absolute -top-3 left-6 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                {t.popular}
              </span>
            )}

            <h2 className={`text-lg font-bold ${p.gold ? 'text-amber-600 dark:text-amber-400' : ''}`}>
              {p.name}
            </h2>

            <p className="mt-4 text-3xl font-bold">
              {p.price}
              <span className={`ml-2 text-sm font-normal ${muted}`}>
                {p.period}
              </span>
            </p>

            <p className={`mt-4 text-xs uppercase tracking-wide ${muted}`}>
              {t.whoFor}
            </p>
            <p className="mt-1 text-sm font-medium">{p.who}</p>

            <p className={`mt-5 text-xs uppercase tracking-wide ${muted}`}>
              {t.whatYouGet}
            </p>
            <ul className="mt-2 space-y-2 text-sm">
              {p.what.map((w) => (
                <li key={w} className="flex gap-2">
                  <span className="text-emerald-500">&#10003;</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              {p.name === 'Free' ? (
                <Link
                  href="/trends"
                  className="block rounded-xl bg-emerald-500 px-4 py-3 text-center font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
                >
                  {t.start}
                </Link>
              ) : (
                <button
                  disabled
                  className={`w-full rounded-xl border px-4 py-3 font-semibold ${
                    p.gold
                      ? 'border-amber-500/70 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {t.soon}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className={`mt-10 text-sm ${muted}`}>{t.vat}</p>
    </main>
  );
}
