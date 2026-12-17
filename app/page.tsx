'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';
type Theme = 'light' | 'dark' | 'system';

const trends = [
  {
    slug: 'gta-6-shorts',
    name: { nl: 'GTA 6 Shorts-content', en: 'GTA 6 Shorts content' },
    cat: { nl: 'Creators', en: 'Creators' },
    score: 92,
    growth: '+148%',
    exclusive: true,
  },
  {
    slug: 'ai-video-social',
    name: { nl: 'AI-video voor social media', en: 'AI video for social media' },
    cat: { nl: 'Technologie', en: 'Technology' },
    score: 88,
    growth: '+121%',
    exclusive: true,
  },
  {
    slug: 'refurbished',
    name: { nl: 'Refurbished elektronica', en: 'Refurbished electronics' },
    cat: { nl: 'E-commerce', en: 'E-commerce' },
    score: 79,
    growth: '+42%',
    exclusive: false,
  },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>('system');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const l = localStorage.getItem('tasis-lang') as Lang | null;
    const th = localStorage.getItem('tasis-theme') as Theme | null;
    if (l) setLang(l);
    if (th) setTheme(th);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem('tasis-lang', lang);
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

  const nl = lang === 'nl';
  const card =
    'block rounded-xl border border-slate-200 bg-white p-6 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900';
  const muted = 'text-slate-500 dark:text-slate-400';
  const btn =
    'rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700';
  const badgeGold =
    'rounded border border-amber-500/60 bg-amber-500/10 px-2 py-1 text-xs font-semibold tracking-wide text-amber-700 dark:border-amber-400/60 dark:text-amber-300';
  const badgeGreen =
    'rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6">
        <div>
          <p className="text-xl font-bold">Tasis</p>
          <p className={`text-sm ${muted}`}>
            {nl ? 'Zie wat morgen groeit.' : 'See what grows tomorrow.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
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
            <option value="light">{nl ? 'Licht' : 'Light'}</option>
            <option value="dark">{nl ? 'Donker' : 'Dark'}</option>
            <option value="system">{nl ? 'Systeem' : 'System'}</option>
          </select>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24">
        <section className="pt-10">
          <h1 className="text-4xl font-bold md:text-5xl">
            {nl
              ? 'Ontdek trends voordat ze mainstream worden.'
              : 'Spot trends before they go mainstream.'}
          </h1>
          <p className={`mt-6 max-w-2xl text-lg ${muted}`}>
            {nl
              ? 'Tasis brengt vroeg groeiende marktsignalen, commerciele kansen en het verdienmodel erachter samen.'
              : 'Tasis brings early market signals, commercial opportunities and the business model behind them together.'}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#trends"
              className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-white"
            >
              {nl ? 'Bekijk trends' : 'View trends'}
            </a>
            <a
              href="#"
              className="rounded-lg border border-slate-200 px-5 py-3 font-semibold dark:border-slate-700"
            >
              {nl ? 'Probeer gratis' : 'Try for free'}
            </a>
          </div>
          <p className={`mt-6 text-sm ${muted}`}>
            {nl
              ? 'Demo: alle getoonde cijfers zijn fictief en alleen ter illustratie.'
              : 'Demo: all figures shown are fictional and for illustration only.'}
          </p>
        </section>

        <section id="trends" className="mt-20">
          <h2 className="text-2xl font-bold">
            {nl ? 'Trending deze week' : 'Trending this week'}
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {trends.map((tr) => (
              <Link key={tr.slug} href={`/trends/${tr.slug}`} className={card}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs uppercase tracking-wide ${muted}`}>
                    {tr.cat[lang]}
                  </span>
                  {tr.exclusive ? (
                    <span className={badgeGold}>Pro</span>
                  ) : (
                    <span className={badgeGreen}>Free</span>
                  )}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{tr.name[lang]}</h3>
                <p className="mt-2 text-3xl font-bold">{tr.score}</p>
                <p className={`text-sm ${muted}`}>{tr.growth}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-bold">
            {nl ? 'Zo werkt het' : 'How it works'}
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-2xl font-bold text-emerald-500">1</p>
              <p className="mt-2 text-sm">
                {nl
                  ? 'Signalen verzamelen uit Europese bronnen, marktplaatsen en communities.'
                  : 'Signals collected from European sources, marketplaces and communities.'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-2xl font-bold text-emerald-500">2</p>
              <p className="mt-2 text-sm">
                {nl
                  ? 'Trends scoren op groei, versnelling, nieuwheid en betrouwbaarheid.'
                  : 'Trends scored on growth, acceleration, novelty and reliability.'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-2xl font-bold text-emerald-500">3</p>
              <p className="mt-2 text-sm">
                {nl
                  ? 'Per trend zie je het verdienmodel: businessmodel, kosten en opbrengstpotentieel.'
                  : 'Each trend shows the money side: business model, costs and earning potential.'}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
