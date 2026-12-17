'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Logo from '../components/Logo';

type Lang = 'nl' | 'en';

const ui = {
  nl: {
    kicker: 'Abonnementen',
    title: 'Begin gratis, upgrade als je geld wilt verdienen.',
    intro: 'Free laat zien wat er gebeurt. Pro laat zien hoe je eraan verdient.',
    soon: 'Binnenkort beschikbaar',
    start: 'Start gratis',
    vat: 'Prijzen zijn inclusief btw indien van toepassing.',
    whoFor: 'Voor wie',
    whatYouGet: 'Wat je krijgt',
    popular: 'Meest gekozen',
    compare: 'Vergelijk de abonnementen',
    feature: 'Functie',
    plans: [
      {
        name: 'Free',
        price: '€0',
        period: 'per maand',
        who: 'Voor wie wil zien wat er speelt.',
        what: [
          'Toegang tot het trenddashboard',
          'Bekende trends met Opportunity Score',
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
          'Bij elke trend een businessmodel en stappenplan',
          'Trendmeldingen en filters',
        ],
        gold: true,
      },
    ],
    rows: [
      { label: 'Trenddashboard', values: ['ja', 'ja', 'ja', 'ja'] },
      { label: 'Opportunity Score', values: ['ja', 'ja', 'ja', 'ja'] },
      { label: 'Bronnen en actualisatiedatum', values: ['nee', 'ja', 'ja', 'ja'] },
      { label: 'Favorieten opslaan', values: ['nee', 'ja', 'ja', 'ja'] },
      { label: 'Verdienmodel bij trends', values: ['nee', 'nee', 'bekende trends', 'alle trends'] },
      { label: 'Exclusieve kansen', values: ['nee', 'nee', 'twee per maand', 'onbeperkt'] },
      { label: 'Trendmeldingen', values: ['nee', 'nee', 'nee', 'ja'] },
      { label: 'Filters en sortering', values: ['basis', 'basis', 'ja', 'ja'] },
    ],
  },
  en: {
    kicker: 'Plans',
    title: 'Start free, upgrade when you want to earn.',
    intro: 'Free shows you what is happening. Pro shows you how to make money with it.',
    soon: 'Coming soon',
    start: 'Start free',
    vat: 'Prices include VAT where applicable.',
    whoFor: 'Who it is for',
    whatYouGet: 'What you get',
    popular: 'Most chosen',
    compare: 'Compare the plans',
    feature: 'Feature',
    plans: [
      {
        name: 'Free',
        price: '€0',
        period: 'per month',
        who: 'For anyone who wants to see what is trending.',
        what: [
          'Access to the trend dashboard',
          'Known trends with Opportunity Score',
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
          'A business model and playbook for every trend',
          'Trend alerts and filters',
        ],
        gold: true,
      },
    ],
    rows: [
      { label: 'Trend dashboard', values: ['yes', 'yes', 'yes', 'yes'] },
      { label: 'Opportunity Score', values: ['yes', 'yes', 'yes', 'yes'] },
      { label: 'Sources and last updated', values: ['no', 'yes', 'yes', 'yes'] },
      { label: 'Save favourites', values: ['no', 'yes', 'yes', 'yes'] },
      { label: 'Money side per trend', values: ['no', 'no', 'known trends', 'all trends'] },
      { label: 'Exclusive opportunities', values: ['no', 'no', 'two per month', 'unlimited'] },
      { label: 'Trend alerts', values: ['no', 'no', 'no', 'yes'] },
      { label: 'Filters and sorting', values: ['basic', 'basic', 'yes', 'yes'] },
    ],
  },
};

function cellClass(value: string) {
  if (value === 'ja' || value === 'yes') return 'text-emerald-600 dark:text-emerald-400';
  if (value === 'nee' || value === 'no') return 'text-slate-400 dark:text-slate-600';
  return 'text-slate-700 dark:text-slate-200';
}

export default function PricingPage() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const normal =
    'flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';
  const gold =
    'relative flex flex-col rounded-2xl border-2 border-amber-500/70 bg-gradient-to-b from-amber-500/5 to-transparent p-6 shadow-2xl shadow-amber-500/10 md:-mt-6 md:mb-6 dark:border-amber-400/60';

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center gap-3">
        <Logo size={32} />
        <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
          {t.kicker}
        </span>
      </div>

      <h1 className="mt-6 max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
        {t.title}
      </h1>
      <p className={`mt-4 max-w-2xl ${muted}`}>{t.intro}</p>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {t.plans.map((p) => (
          <div key={p.name} className={p.gold ? gold : normal}>
            {p.gold && (
              <span className="absolute -top-3 left-6 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                {t.popular}
              </span>
            )}

            <h2
              className={`text-lg font-bold ${
                p.gold ? 'text-amber-600 dark:text-amber-400' : ''
              }`}
            >
              {p.name}
            </h2>

            <p className="mt-4 text-3xl font-bold">
              {p.price}
              <span className={`ml-2 text-sm font-normal ${muted}`}>{p.period}</span>
            </p>

            <p className={`mt-4 text-xs uppercase tracking-wide ${muted}`}>{t.whoFor}</p>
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

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">{t.compare}</h2>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className={`px-4 py-3 ${muted}`}>{t.feature}</th>
                {t.plans.map((p) => (
                  <th
                    key={p.name}
                    className={`px-4 py-3 ${
                      p.gold ? 'text-amber-600 dark:text-amber-400' : ''
                    }`}
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr
                  key={row.label}
                  className="border-t border-slate-200 dark:border-slate-700"
                >
                  <td className="px-4 py-3 font-medium">{row.label}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className={`px-4 py-3 ${cellClass(v)}`}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className={`mt-10 text-sm ${muted}`}>{t.vat}</p>
    </main>
  );
}
