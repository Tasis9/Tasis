'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Lang = 'nl' | 'en';
type Theme = 'light' | 'dark' | 'system';

export default function SiteHeader() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>('system');
  const [ready, setReady] = useState(false);
  const path = usePathname();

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
  const muted = 'text-slate-500 dark:text-slate-400';
  const btn =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100';

  const links = [
    { href: '/', label: 'Home' },
    { href: '/trends', label: nl ? 'Trends' : 'Trends' },
    { href: '/pricing', label: nl ? 'Prijzen' : 'Pricing' },
    { href: '/about', label: nl ? 'Werkwijze' : 'How it works' },
  ];

  return (
    <header className="border-b border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-xl font-bold">
            Tasis{' '}
            <span className="font-light text-emerald-600 dark:text-emerald-400">
              Europe
            </span>
          </span>
          <span className={`text-xs ${muted}`}>
            {nl ? 'Zie wat morgen groeit.' : 'See what grows tomorrow.'}
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-5 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                path === l.href
                  ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400'
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>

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
      </div>
    </header>
  );
}
