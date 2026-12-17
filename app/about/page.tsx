'use client';

import { useEffect, useState } from 'react';

type Lang = 'nl' | 'en';

const ui = {
  nl: {
    title: 'Hoe Tasis werkt',
    intro: 'Van ruw signaal naar een kans waar je geld mee kunt verdienen.',
    stepsTitle: 'In drie stappen',
    steps: [
      {
        n: '1',
        h: 'Signalen verzamelen',
        p: 'We volgen Europese bronnen: marktplaatsen, webshops, communities, zoekgedrag en nieuws. Niet alles tegelijk, maar gericht per sector.',
      },
      {
        n: '2',
        h: 'Trends scoren',
        p: 'Elke trend krijgt een score van 0 tot 100 op groei, versnelling, nieuwheid, bronspreiding en betrouwbaarheid. Alleen wat sterk genoeg is komt in de radar.',
      },
      {
        n: '3',
        h: 'Verdienmodel uitwerken',
        p: 'Per kans beschrijven we hoe je eraan verdient: businessmodel, moeilijkheid, startkosten, tijd tot je eerste euro en een stappenplan.',
      },
    ],
    whyTitle: 'Waarom Tasis anders is',
    why: [
      'De meeste trendplatforms zijn Amerikaans en richten zich op grote merken. Tasis kijkt naar Europa en naar de kleine ondernemer.',
      'Andere platforms laten zien dat iets groeit. Tasis laat zien hoe je er geld mee verdient.',
      'Bij elke kans staat een bron, zodat je zelf kunt controleren of het klopt.',
      'Bedragen zijn bandbreedtes over de tijd, geen belofte. Wat je haalt hangt af van je inzet.',
    ],
    noteTitle: 'Wat je moet weten',
    note: 'Alle getoonde cijfers zijn demodata en schattingen. Ze zijn bedoeld om richting te geven, niet als garantie op inkomsten. Waar een bron vermeld staat, kun je die zelf natrekken.',
  },
  en: {
    title: 'How Tasis works',
    intro: 'From a raw signal to an opportunity you can make money with.',
    stepsTitle: 'In three steps',
    steps: [
      {
        n: '1',
        h: 'Collecting signals',
        p: 'We follow European sources: marketplaces, webshops, communities, search behaviour and news. Not everything at once, but focused per sector.',
      },
      {
        n: '2',
        h: 'Scoring trends',
        p: 'Every trend gets a score from 0 to 100 on growth, acceleration, novelty, source spread and reliability. Only what is strong enough enters the radar.',
      },
      {
        n: '3',
        h: 'Building the money side',
        p: 'For every opportunity we describe how you earn with it: business model, difficulty, startup cost, time to your first euro and a playbook.',
      },
    ],
    whyTitle: 'Why Tasis is different',
    why: [
      'Most trend platforms are American and aimed at large brands. Tasis looks at Europe and at the small operator.',
      'Other platforms show that something is growing. Tasis shows how you make money with it.',
      'Every opportunity lists a source, so you can check whether it holds up.',
      'Amounts are ranges over time, not a promise. What you achieve depends on your effort.',
    ],
    noteTitle: 'What you should know',
    note: 'All figures shown are demo data and estimates. They are meant to give direction, not as a guarantee of income. Where a source is listed, you can verify it yourself.',
  },
};

export default function AboutPage() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const muted = 'text-slate-500 dark:text-slate-400';
  const card =
    'rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold">{t.title}</h1>
      <p className={`mt-3 max-w-2xl ${muted}`}>{t.intro}</p>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{t.stepsTitle}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {t.steps.map((s) => (
            <div key={s.n} className={card}>
              <p className="text-2xl font-bold text-emerald-500">{s.n}</p>
              <h3 className="mt-2 text-lg font-semibold">{s.h}</h3>
              <p className={`mt-2 text-sm ${muted}`}>{s.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{t.whyTitle}</h2>
        <ul className="mt-4 space-y-3">
          {t.why.map((w) => (
            <li key={w} className="flex gap-3">
              <span className="text-emerald-500">&#10003;</span>
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <div className="rounded-xl border border-slate-200 bg-slate-100 p-6 dark:border-slate-700 dark:bg-slate-900/60">
          <h2 className="text-lg font-bold">{t.noteTitle}</h2>
          <p className={`mt-2 text-sm ${muted}`}>{t.note}</p>
        </div>
      </section>
    </main>
  );
}
