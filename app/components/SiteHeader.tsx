'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

type Lang = 'nl' | 'en';
type Theme = 'light' | 'dark';

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

export default function SiteHeader() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [ready, setReady] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const l = localStorage.getItem('tasis-lang') as Lang | null;
    const th = localStorage.getItem('tasis-theme') as Theme | null;
    if (l) setLang(l);
    if (th) setTheme(th);
    setReady(true);

    // luister naar een taalwissel uit een ander onderdeel
    const onLang = (e: Event) => {
      const next = (e as CustomEvent).detail as Lang;
      if (next === 'nl' || next === 'en') setLang(next);
    };
    window.addEventListener('tasis-lang-change', onLang);
    return () => window.removeEventListener('tasis-lang-change', onLang);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem('tasis-lang', lang);
  }, [lang, ready]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem('tasis-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme, ready]);

  const changeLang = (next: Lang) => {
    setLang(next);
    localStorage.setItem('tasis-lang', next);
    window.dispatchEvent(new CustomEvent('tasis-lang-change', { detail: next }));
  };

  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const select =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100';
  const iconBtn =
    'flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-600 dark:text-slate-300 dark:hover:border-amber-400 dark:hover:text-amber-400';

  const links = [
    { href: '/', label: 'Home' },
    { href: '/trends', label: 'Trends' },
    { href: '/favorites', label: nl ? 'Favorieten' : 'Favourites' },
    { href: '/pricing', label: nl ? 'Prijzen' : 'Pricing' },
    { href: '/about-us', label: nl ? 'Over ons' : 'About us' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Logo size={34} className="dark:hidden" />
          <Logo size={34} className="hidden dark:block" gold />

          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight">
              Tasis{' '}
              <span className="font-light text-sky-600 dark:font-normal dark:text-amber-300">
                Europe
              </span>
            </span>
            <span className={`text-xs ${muted}`}>
              {nl ? 'Zie wat morgen groeit.' : 'See what grows tomorrow.'}
            </span>
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-5 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                path === l.href
                  ? 'font-semibold text-emerald-600 dark:text-amber-300'
                  : 'text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-amber-300'
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-500 dark:border-slate-600 dark:text-slate-200 dark:hover:border-amber-400"
          >
            {nl ? 'Inloggen' : 'Sign in'}
          </Link>

          <select
            aria-label="Language"
            value={lang}
            onChange={(e) => changeLang(e.target.value as Lang)}
            className={select}
          >
            <option value="nl">NL</option>
            <option value="en">EN</option>
          </select>

          <button
            type="button"
            aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={theme === 'dark' ? iconBtn + ' border-amber-400/60 text-amber-300' : iconBtn}
          >
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
