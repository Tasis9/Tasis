'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';
type Lang = 'nl' | 'en';

const text = {
  nl: {
    tagline: 'Zie wat morgen groeit.',
    title: 'Ontdek trends voordat ze mainstream worden.',
    intro:
      'Tasis brengt vroeg groeiende marktsignalen, commerciële kansen en betrouwbare trenddata samen.',
    trends: 'Bekijk trends',
    free: 'Probeer gratis',
    demo: 'Demo: alle getoonde cijfers zijn fictief en alleen ter illustratie.',
    how: 'Zo werkt het',
    pricing: 'Prijzen',
  },
  en: {
    tagline: 'See what grows tomorrow.',
    title: 'Spot trends before they go mainstream.',
    intro:
      'Tasis brings early market signals, commercial opportunities and reliable trend data together.',
    trends: 'View trends',
    free: 'Try for free',
    demo: 'Demo: all figures shown are fictional and for illustration only.',
    how: 'How it works',
    pricing: 'Pricing',
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>('nl');
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => {
    const savedLang = (localStorage.getItem('tasis-lang') as Lang) || 'nl';
    const savedTheme = (localStorage.getItem('tasis-theme') as Theme) || 'system';
    setLang(savedLang);
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem('tasis-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('tasis-theme', theme);
    const dark =
      theme === 'dark' ||
      (theme === 'system' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
  }, [theme]);

  const t = text[lang];

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xl font-bold">Tasis</p>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>{t.tagline}</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="rounded border px-2 py-1"
            style={{ borderColor: 'var(--border)', background: 'var(--card)' }}
          >
            <option value="nl">NL</option>
            <option value="en">EN</option>
          </select>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as Theme)}
            className="rounded border px-2 py-1"
            style={{ borderColor: 'var(--border)', background: 'var(--card)' }}
          >
            <option value="light">Licht</option>
            <option value="dark">Donker</option>
            <option value="system">Systeem</option>
          </select>
        </div>
      </header>

      <section className="mt-20">
        <h1 className="text-4xl font-bold md:text-5xl">{t.title}</h1>
        <p className="mt-6 max-w-2xl text-lg" style={{ color: 'var(--muted)' }}>
          {t.intro}
        </p>
        <div className="mt-8 flex gap-4">
          <button className="rounded-lg bg-accent px-5 py-3 font-semibold text-white">
            {t.trends}
          </button>
          <button
            className="rounded-lg border px-5 py-3 font-semibold"
            style={{ borderColor: 'var(--border)' }}
          >
            {t.free}
          </button>
        </div>
        <p className="mt-6 text-sm" style={{ color: 'var(--muted)' }}>{t.demo}</p>
      </section>
    </main>
  );
}
