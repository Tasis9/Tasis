'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';
type Theme = 'light' | 'dark' | 'system';

const text = {
  nl: {
    tagline: 'Zie wat morgen groeit.',
    title: 'Ontdek trends voordat ze mainstream worden.',
    intro:
      'Tasis brengt vroeg groeiende marktsignalen, commerciele kansen en het verdienmodel erachter samen.',
    trends: 'Bekijk trends',
    free: 'Probeer gratis',
    demo: 'Demo: alle getoonde cijfers zijn fictief en alleen ter illustratie.',
    heading: 'Trending deze week',
    how: 'Zo werkt het',
    step1: 'Signalen verzamelen uit Europese bronnen, marktplaatsen en communities.',
    step2: 'Trends scoren op groei, versnelling, nieuwheid en betrouwbaarheid.',
    step3: 'Per trend zie je het verdienmodel: businessmodel, kosten en opbrengstpotentieel.',
    light: 'Licht',
    dark: 'Donker',
    system: 'Systeem',
    exclusive: 'Exclusief',
  },
  en: {
    tagline: 'See what grows tomorrow.',
    title: 'Spot trends before they go mainstream.',
    intro:
      'Tasis brings early market signals, commercial opportunities and the business model behind them together.',
    trends: 'View trends',
    free: 'Try for free',
    demo: 'Demo: all figures shown are fictional and for illustration only.',
    heading: 'Trending this week',
    how: 'How it works',
    step1: 'Signals collected from European sources, marketplaces and communities.',
    step2: 'Trends scored on growth, acceleration, novelty and reliability.',
    step3: 'Each trend shows the money side: business model, costs and earning potential.',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    exclusive: 'Exclusive',
  },
};

const trends = [
  {
    slug: 'gta-6-shorts',
    name: { nl: 'GTA 6 Shorts-content', en: 'GTA 6 Shorts content' },
    cat: { nl: 'Creators', en: 'Creators' },
    score: 92,
    growth: '+148%',
    phase: { nl: 'Vroege groei', en: 'Early growth' },
    exclusive: true,
  },
  {
    slug: 'gta-6-shorts',
    name: { nl: 'AI-video voor social media', en: 'AI video for social media' },
    cat: { nl: 'Technologie', en: 'Technology' },
    score: 88,
    growth: '+121%',
    phase: { nl: 'Groeiend', en: 'Growing' },
    exclusive: true,
  },
  {
    slug: 'gta-6-shorts',
    name: { nl: 'Refurbished elektronica', en: 'Refurbished electronics' },
    cat: { nl: 'E-commerce', en: 'E-commerce' },
    score: 79,
    growth: '+42%',
    phase: { nl: 'Bekend', en: 'Known' },
    exclusive: false,
  },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>('system');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('tasis-lang') as Lang | null;
    const savedTheme = localStorage.getItem('tasis-theme') as Theme | null;
    if (savedLang) setLang(savedLang);
    if (savedTheme) setTheme(savedTheme);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem('tasis-lang', lang);
    document.documentElement.lang = lang;
  }, [lang, ready]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem('tasis-theme', theme);
    const dark =
      theme === 'dark' ||
      (theme === 'system' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
  }, [theme, ready]);

  const t = text[lang];
  const card =
    'rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';
  const muted = 'text-slate-500 dark:text-slate-400';
  const btn =
    'rounded-lg border border-slate-200 px-5 py-3 font-semibold dark:border-slate-700';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6">
        <div>
          <p className="text-xl font-bold">Tasis</p>
          <p className={`text-sm ${muted}`}>{t.tagline}</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <select
            aria-label="Language"
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className={btn}
          >
            <option value="nl">NL</option>
            <option value="en">EN</option>
          </select>
          <select
            aria-label="Theme"
            value={theme}
            onChange={(e) => setTheme(e.target.value as Theme)}
            className={btn}
          >
            <option value="light">{t.light}</option>
            <option value="dark">{t.dark}</option>
            <option value="system">{t.system}</option>
          </select>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24">
        <section className="pt-10">
          <h1 className="text-4xl font-bold md:text-5xl">{t.title}</h1>
          <p className={`mt-6 max-w-2xl text-lg ${muted}`}>{t.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#trends"
              className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-white"
            >
              {t.trends}
            </a>
            <a href="#" className={btn}>
              {t.free}
            </a>
          </div>
          <p className={`mt-6 text-sm ${muted}`}>{t.demo}</p>
        </section>

        <section id="trends" className="mt-20">
          <h2 className="text-2xl font-bold">{t.heading}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {trends.map((tr) => (
              <Link
                key={tr.name.en}
                href={`/trends/${tr.slug}`}
                className={card + ' block hover:border-emerald-500'}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs uppercase tracking-wide ${muted}`}>
                    {tr.cat[lang]}
                  </span>
                  {tr.exclusive && (
                    <span className="rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white">
                      {t.exclusive}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{tr.name[lang]}</h3>
                <p className="mt-2 text-3xl font-bold">{tr.score}</p>
                <p className={`text-sm ${muted}`}>
                  {tr.growth} · {tr.phase[lang]}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-bold">{t.how}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className={card}>
              <p className="text-2xl font-bold text-emerald-500">1</p>
              <p className="mt-2 text-sm">{t.step1}</p>
            </div>
            <div className={card}>
              <p className="text-2xl font-bold text-emerald-500">2</p>
              <p className="mt-2 text-sm">{t.step2}</p>
            </div>
            <div className={card}>
              <p className="text-2xl font-bold text-emerald-500">3</p>
              <p className="mt-2 text-sm">{t.step3}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

