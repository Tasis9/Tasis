'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Logo from '../components/Logo';
import { useLang } from '../components/LanguageProvider';

const ui = {
  nl: {
    kicker: 'Abonnementen',
    title: 'Begin gratis, upgrade als je geld wilt verdienen.',
    intro: 'Free laat zien wat er gebeurt. Pro laat zien hoe je eraan verdient.',
    soon: 'Binnenkort beschikbaar',
    start: 'Start gratis',
    chosen: 'Kies dit abonnement',
    vat: 'Prijzen zijn inclusief btw indien van toepassing.',
    whoFor: 'Voor wie',
    whatYouGet: 'Wat je krijgt',
    popular: 'Meest gekozen',
    compare: 'Vergelijk de abonnementen',
    feature: 'Functie',
    plans: [
      {
        name: 'Free',
        key: 'free',
        price: '€0',
        period: 'per maand',
        who: 'Voor wie wil zien wat er speelt.',
        what: [
          'Toegang tot het trenddashboard',
          'Volledige trend, altijd gratis',
          'Wekelijkse trendupdate',
        ],
        gold: false,
      },
      {
        name: 'Starter',
        key: 'starter',
        price: '€2,99',
        period: 'per maand',
        who: 'Voor wie trends volgt en zelf onderzoek doet.',
        what: [
          'Alles uit Free',
          'Het verdienmodel en het stappenplan',
          'Onbeperkt favorieten opslaan',
        ],
        gold: false,
      },
      {
        name: 'Starter Plus',
        key: 'starterPlus',
        price: '€6,99',
        period: 'per maand',
        who: 'Voor wie een paar kansen wil uitproberen.',
        what: [
          'Alles uit Starter',
          'De tools met de kosten per tool',
          'Gratis en betaalde opties naast elkaar',
        ],
        gold: false,
      },
      {
        name: 'Pro',
        key: 'pro',
        price: '€12,99',
        period: 'per maand',
        who: 'Voor wie geld wil verdienen met trends.',
        what: [
          'Alles uit Starter Plus',
          'Alle bronnen en cijfers erbij',
          'De volledige analyse per kans',
          'Trendmeldingen en filters',
        ],
        gold: true,
      },
    ],
    rows: [
      { label: 'Trenddashboard', values: ['ja', 'ja', 'ja', 'ja'] },
      { label: 'Opportunity Score', values: ['ja', 'ja', 'ja', 'ja'] },
      { label: 'Volledige trend en samenvatting', values: ['ja', 'ja', 'ja', 'ja'] },
      { label: 'Verdienmodel en stappenplan', values: ['nee', 'ja', 'ja', 'ja'] },
      { label: 'Tools met kosten per tool', values: ['nee', 'nee', 'ja', 'ja'] },
      { label: 'Bronnen en cijfers', values: ['nee', 'nee', 'nee', 'ja'] },
      { label: 'Favorieten opslaan', values: ['ja', 'ja', 'ja', 'ja'] },
      { label: 'Trendmeldingen', values: ['nee', 'nee', 'nee', 'ja'] },
    ],
  },
  en: {
    kicker: 'Plans',
    title: 'Start free, upgrade when you want to earn.',
    intro: 'Free shows you what is happening. Pro shows you how to make money with it.',
    soon: 'Coming soon',
    start: 'Start free',
    chosen: 'Choose this plan',
    vat: 'Prices include VAT where applicable.',
    whoFor: 'Who it is for',
    whatYouGet: 'What you get',
    popular: 'Most chosen',
    compare: 'Compare the plans',
    feature: 'Feature',
    plans: [
      {
        name: 'Free',
        key: 'free',
        price: '€0',
        period: 'per month',
        who: 'For anyone who wants to see what is trending.',
        what: [
          'Access to the trend dashboard',
          'Full trend, free forever',
          'Weekly trend update',
        ],
        gold: false,
      },
      {
        name: 'Starter',
        key: 'starter',
        price: '€2.99',
        period: 'per month',
        who: 'For people who follow trends and do their own research.',
        what: [
          'Everything in Free',
          'The money model and the playbook',
          'Unlimited favourites',
        ],
        gold: false,
      },
      {
        name: 'Starter Plus',
        key: 'starterPlus',
        price: '€6.99',
        period: 'per month',
        who: 'For people who want to try a few opportunities.',
        what: [
          'Everything in Starter',
          'The tools with what each costs',
          'Free and paid options side by side',
        ],
        gold: false,
      },
      {
        name: 'Pro',
        key: 'pro',
        price: '€12.99',
        period: 'per month',
        who: 'For people who want to make money with trends.',
        what: [
          'Everything in Starter Plus',
          'Every source and number included',
          'The full analysis per opportunity',
          'Trend alerts and filters',
        ],
        gold: true,
      },
    ],
    rows: [
      { label: 'Trend dashboard', values: ['yes', 'yes', 'yes', 'yes'] },
      { label: 'Opportunity Score', values: ['yes', 'yes', 'yes', 'yes'] },
      { label: 'Full trend and summary', values: ['yes', 'yes', 'yes', 'yes'] },
      { label: 'Money model and playbook', values: ['no', 'yes', 'yes', 'yes'] },
      { label: 'Tools with what each costs', values: ['no', 'no', 'yes', 'yes'] },
      { label: 'Sources and numbers', values: ['no', 'no', 'no', 'yes'] },
      { label: 'Save favourites', values: ['yes', 'yes', 'yes', 'yes'] },
      { label: 'Trend alerts', values: ['no', 'no', 'no', 'yes'] },
    ],
  },
};

function cellClass(value: string) {
  if (value === 'ja' || value === 'yes') return 'text-emerald-600 dark:text-emerald-400';
  if (value === 'nee' || value === 'no') return 'text-slate-400 dark:text-slate-600';
  return 'text-slate-700 dark:text-slate-200';
}

function PricingContent() {
  const { lang } = useLang();
  const params = useSearchParams();
  const wanted = params.get('plan');

  const t = ui[lang];
  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const normal =
    'flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';
  const gold =
    'relative flex flex-col rounded-2xl border-2 border-amber-500/70 bg-gradient-to-b from-amber-500/5 to-transparent p-6 shadow-2xl shadow-amber-500/10 md:-mt-6 md:mb-6 dark:border-amber-400/60';
  const ring =
    ' ring-2 ring-emerald-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-950';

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
        {t.plans.map((p) => {
          const chosen = wanted === p.key;
          return (
            <div
              key={p.name}
              className={(p.gold ? gold : normal) + (chosen ? ring : '')}
            >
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
                {p.key === 'free' ? (
                  <Link
                    href="/trends"
                    className="block rounded-xl bg-emerald-500 px-4 py-3 text-center font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
                  >
                    {t.start}
                  </Link>
                ) : (
                  <button
                    disabled={!chosen}
                    className={`w-full rounded-xl border px-4 py-3 font-semibold ${
                      chosen
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : p.gold
                        ? 'border-amber-500/70 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {chosen ? t.chosen : t.soon}
                  </button>
                )}
              </div>
            </div>
          );
        })}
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

export default function PricingPage() {
  return (
    <Suspense fallback={null}>
      <PricingContent />
    </Suspense>
  );
}
