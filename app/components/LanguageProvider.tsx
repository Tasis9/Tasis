'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'nl' | 'en';

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  nl: boolean;
};

const LanguageContext = createContext<Ctx>({
  lang: 'en',
  setLang: () => {},
  nl: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved === 'nl' || saved === 'en') setLangState(saved);
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem('tasis-lang', next);
    document.documentElement.lang = next;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, nl: lang === 'nl' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
