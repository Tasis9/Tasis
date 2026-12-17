'use client';

import { useEffect, useState } from 'react';

type Props = {
  trend: {
    slug: string;
    name: { nl: string; en: string };
    hook: { nl: string; en: string };
    cat: string;
    score: number;
    growth: string;
    exclusive: boolean;
  };
  nl?: boolean;
};

export default function SaveButton({ trend, nl = false }: Props) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('tasis-favorites') || '[]');
    setSaved(list.some((i: any) => i.slug === trend.slug));
  }, [trend.slug]);

  function toggle() {
    const list = JSON.parse(localStorage.getItem('tasis-favorites') || '[]');
    let next;
    if (saved) {
      next = list.filter((i: any) => i.slug !== trend.slug);
    } else {
      next = [...list, trend];
    }
    localStorage.setItem('tasis-favorites', JSON.stringify(next));
    setSaved(!saved);
  }

  return (
    <button
      onClick={toggle}
      className={
        saved
          ? 'rounded-xl border border-emerald-500 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400'
          : 'rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold transition hover:border-emerald-500 dark:border-slate-600'
      }
    >
      {saved
        ? nl
          ? 'Bewaard'
          : 'Saved'
        : nl
        ? 'Bewaren'
        : 'Save'}
    </button>
  );
}
