'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

export default function SiteFooter() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);

    const onLang = (e: Event) => {
      const next = (e as CustomEvent).detail as Lang;
      if (next === 'nl' || next === 'en') setLang(next);
    };
    window.addEventListener('tasis-lang-change', onLang);
    return () => window.removeEventListener('tasis-lang-change', onLang);
  }, []);

  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const link =
    'text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-amber-300';

  const pages = [
    { href: '/trends', label: 'Trends' },
    { href: '/pricing', label: nl ? 'Prijzen' : 'Pricing' },
    { href: '/about', label: nl ? 'Werkwijze' : 'How it works' },
    { href: '/about-us', label: nl ? 'Over ons' : 'About us' },
  ];

  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold">
              Tasis{' '}
              <span className="font-light text-sky-600 dark:font-normal dark:text-amber-300">
                Europe
              </span>
            </p>
            <p className={`mt-2 text-sm ${muted}`}>
              {nl ? 'Zie wat morgen groeit.' : 'See what grows tomorrow.'}
            </p>
            <p className={`mt-4 text-sm ${muted}`}>
              {nl
                ? 'Vroeg groeiende marktsignalen uit Europa, met het verdienmodel erbij.'
                : 'Early market signals from Europe, with the business model attached.'}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide">
              {nl ? 'Paginas' : 'Pages'}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={link}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide">
              {nl ? 'Contact en regels' : 'Contact and terms'}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="mailto:info@tasis.eu" className={link}>
                  info@tasis.eu
                </a>
              </li>
              <li>
                <Link href="/privacy" className={link}>
                  {nl ? 'Privacyverklaring' : 'Privacy policy'}
                </Link>
              </li>
              <li>
                <Link href="/terms" className={link}>
                  {nl ? 'Algemene voorwaarden' : 'Terms of service'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={`mt-10 border-t border-slate-200 pt-6 text-xs dark:border-slate-800 ${muted}`}>
          <p>
            {nl
              ? 'Alle getoonde cijfers zijn demodata en schattingen, bedoeld om richting te geven en niet als garantie op inkomsten.'
              : 'All figures shown are demo data and estimates, meant to give direction and not as a guarantee of income.'}
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} Tasis Europe.{' '}
            {nl ? 'Alle rechten voorbehouden.' : 'All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
