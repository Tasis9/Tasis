'use client';

import { useEffect, useState } from 'react';

type Lang = 'nl' | 'en';

const ui = {
  nl: {
    title: 'Algemene voorwaarden',
    updated: 'Laatst bijgewerkt: 17 december 2026',
    intro: 'Deze voorwaarden gelden voor het gebruik van Tasis Europe.',
    sections: [
      {
        h: 'Wat Tasis is',
        p: [
          'Tasis Europe brengt signalen van opkomende trends bij elkaar en laat zien hoe je daar geld mee kunt verdienen.',
          'Wij leveren informatie, geen garantie op resultaat.',
        ],
      },
      {
        h: 'Wat je van ons mag verwachten',
        p: [
          'Wij werken onze gegevens regelmatig bij en noemen waar mogelijk onze bronnen.',
          'Wij zijn bereikbaar via info@tasis.eu voor vragen en klachten.',
        ],
      },
      {
        h: 'Wat wij niet beloven',
        p: [
          'Bedragen en percentages zijn schattingen en bandbreedtes, geen garantie.',
          'Wat jij verdient hangt af van je eigen inzet, je markt en je uitvoering.',
          'Wij zijn niet aansprakelijk voor beslissingen die je op basis van onze informatie neemt.',
        ],
      },
      {
        h: 'Abonnementen en betaling',
        p: [
          'Er zijn op dit moment geen betalingen actief. Zodra die er zijn, vermelden wij prijzen inclusief btw waar dat geldt.',
          'Je kunt je abonnement op elk moment opzeggen. Je houdt toegang tot het einde van de betaalde periode.',
        ],
      },
      {
        h: 'Gebruik van de site',
        p: [
          'Je mag de inhoud voor eigen gebruik raadplegen.',
          'Je mag onze teksten en analyses niet doorverkopen of als eigen werk presenteren.',
          'Misbruik, zoals geautomatiseerd uitlezen van de site, is niet toegestaan.',
        ],
      },
      {
        h: 'Wijzigingen',
        p: [
          'Wij kunnen deze voorwaarden aanpassen als het platform verandert.',
          'De datum bovenaan laat zien wanneer dat voor het laatst is gebeurd.',
        ],
      },
    ],
    disclaimer:
      'Let op: dit is een vereenvoudigde set voorwaarden voor een platform in ontwikkeling. Laat hem controleren door een jurist voordat je echt abonnementen gaat verkopen.',
  },
  en: {
    title: 'Terms of service',
    updated: 'Last updated: 17 December 2026',
    intro: 'These terms apply to the use of Tasis Europe.',
    sections: [
      {
        h: 'What Tasis is',
        p: [
          'Tasis Europe brings together signals of emerging trends and shows how you can make money with them.',
          'We provide information, not a guarantee of results.',
        ],
      },
      {
        h: 'What you can expect from us',
        p: [
          'We update our data regularly and name our sources wherever possible.',
          'You can reach us at info@tasis.eu with questions and complaints.',
        ],
      },
      {
        h: 'What we do not promise',
        p: [
          'Amounts and percentages are estimates and ranges, not a guarantee.',
          'What you earn depends on your own effort, your market and your execution.',
          'We are not liable for decisions you make based on our information.',
        ],
      },
      {
        h: 'Plans and payment',
        p: [
          'No payments are active at this time. Once they are, we list prices including VAT where applicable.',
          'You can cancel your plan at any time. You keep access until the end of the paid period.',
        ],
      },
      {
        h: 'Use of the site',
        p: [
          'You may consult the content for your own use.',
          'You may not resell our texts and analyses or present them as your own work.',
          'Abuse, such as automated scraping of the site, is not allowed.',
        ],
      },
      {
        h: 'Changes',
        p: [
          'We may adjust these terms as the platform changes.',
          'The date at the top shows when that last happened.',
        ],
      },
    ],
    disclaimer:
      'Note: this is a simplified set of terms for a platform in development. Have it reviewed by a legal professional before you start selling subscriptions.',
  },
};

export default function TermsPage() {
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
