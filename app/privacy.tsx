'use client';

import { useEffect, useState } from 'react';

type Lang = 'nl' | 'en';

const ui = {
  nl: {
    title: 'Privacyverklaring',
    updated: 'Laatst bijgewerkt: 17 december 2026',
    intro: 'Deze verklaring legt uit welke gegevens Tasis Europe verwerkt, waarom, en welke rechten je hebt.',
    sections: [
      {
        h: 'Welke gegevens wij verwerken',
        p: [
          'Als je de nieuwsbrief aanmeldt, bewaren wij je e-mailadres.',
          'Als je een account aanmaakt, bewaren wij je e-mailadres, je weergavenaam en je abonnementsstatus.',
          'Wij bewaren welke trends je als favoriet markeert, zodat je die terugziet.',
          'Wij verzamelen geen betaalkaartgegevens. Betalingen lopen via een aparte betaalprovider.',
        ],
      },
      {
        h: 'Waarom wij dit doen',
        p: [
          'Om je toegang te geven tot je account en je favorieten.',
          'Om je de nieuwsbrief te sturen als je je daarvoor hebt aangemeld.',
          'Om te kunnen zien hoe de site wordt gebruikt, zodat wij hem kunnen verbeteren.',
        ],
      },
      {
        h: 'Hoe lang wij gegevens bewaren',
        p: [
          'Je accountgegevens bewaren wij zolang je account bestaat.',
          'Meld je je af voor de nieuwsbrief, dan verwijderen wij je e-mailadres.',
          'Verwijder je je account, dan verwijderen wij je gegevens binnen dertig dagen.',
        ],
      },
      {
        h: 'Delen met anderen',
        p: [
          'Wij verkopen je gegevens niet.',
          'Wij delen gegevens alleen met partijen die nodig zijn om de site te laten werken, zoals hosting en e-mailverzending.',
          'Met die partijen maken wij afspraken over hoe zij met je gegevens omgaan.',
        ],
      },
      {
        h: 'Jouw rechten',
        p: [
          'Je kunt opvragen welke gegevens wij van je hebben.',
          'Je kunt vragen om correctie of verwijdering.',
          'Je kunt je afmelden voor de nieuwsbrief met de link onderaan elke e-mail.',
          'Wil je iets laten aanpassen, mail dan naar info@tasis.eu.',
        ],
      },
      {
        h: 'Cookies',
        p: [
          'Wij gebruiken geen advertentiecookies.',
          'Wij bewaren je taalkeuze en themakeuze lokaal in je browser, niet op onze servers.',
        ],
      },
    ],
    disclaimer:
      'Let op: dit is een vereenvoudigde privacyverklaring voor een platform in ontwikkeling. Laat hem controleren door een jurist voordat je echt gebruikersgegevens gaat verwerken.',
  },
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: 17 December 2026',
    intro: 'This policy explains which data Tasis Europe processes, why, and what rights you have.',
    sections: [
      {
        h: 'What data we process',
        p: [
          'If you sign up for the newsletter, we store your email address.',
          'If you create an account, we store your email address, display name and subscription status.',
          'We store which trends you mark as favourites, so you see them again.',
          'We do not collect card details. Payments run through a separate payment provider.',
        ],
      },
      {
        h: 'Why we do this',
        p: [
          'To give you access to your account and your favourites.',
          'To send you the newsletter if you signed up for it.',
          'To see how the site is used, so we can improve it.',
        ],
      },
      {
        h: 'How long we keep data',
        p: [
          'We keep your account data for as long as your account exists.',
          'If you unsubscribe, we delete your email address.',
          'If you delete your account, we delete your data within thirty days.',
        ],
      },
      {
        h: 'Sharing with others',
        p: [
          'We do not sell your data.',
          'We only share data with parties needed to run the site, such as hosting and email delivery.',
          'We make agreements with those parties about how they handle your data.',
        ],
      },
      {
        h: 'Your rights',
        p: [
          'You can request which data we hold about you.',
          'You can ask for correction or deletion.',
          'You can unsubscribe from the newsletter with the link at the bottom of every email.',
          'To change anything, email info@tasis.eu.',
        ],
      },
      {
        h: 'Cookies',
        p: [
          'We do not use advertising cookies.',
          'We store your language and theme choice locally in your browser, not on our servers.',
        ],
      },
    ],
    disclaimer:
      'Note: this is a simplified privacy policy for a platform in development. Have it reviewed by a legal professional before you start processing real user data.',
  },
};

export default function PrivacyPage() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const t = ui[lang];
  const muted = 'text-slate-500 dark:text-slate-400';

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t.title}</h1>
      <p className={`mt-2 text-sm ${muted}`}>{t.updated}</p>
      <p className={`mt-6 ${muted}`}>{t.intro}</p>

      <div className="mt-10 space-y-8">
        {t.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-bold">{s.h}</h2>
            <ul className="mt-3 space-y-2">
              {s.p.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />
                  <span className="text-sm">{p}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className={`mt-12 rounded-xl border border-slate-200 p-4 text-sm dark:border-slate-700 ${muted}`}>
        {t.disclaimer}
      </p>
    </main>
  );
}
