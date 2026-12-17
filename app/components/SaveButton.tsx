'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../supabase';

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
  const [loggedIn, setLoggedIn] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      const { data } = await supabase.auth.getUser();
      if (!active) return;
      setLoggedIn(!!data.user);
      if (!data.user) return;

      const { data: rows } = await supabase
        .from('favorites')
        .select('trend_slug')
        .eq('trend_slug', trend.slug)
        .maybeSingle();

      if (active) setSaved(!!rows);
    }

    load();
    return () => {
      active = false;
    };
  }, [trend.slug]);

  async function toggle() {
    setBusy(true);
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      window.location.href = '/login';
      return;
    }

    if (saved) {
      await supabase
        .from('favorites')
        .delete()
        .eq('trend_slug', trend.slug)
        .eq('user_id', data.user.id);
      setSaved(false);
    } else {
      await supabase.from('favorites').insert({
        user_id: data.user.id,
        trend_slug: trend.slug,
        trend_name: trend.name.en,
        trend_cat: trend.cat,
        trend_score: trend.score,
        trend_hook: trend.hook.en,
      });
      setSaved(true);
    }
    setBusy(false);
  }

  const label = saved
    ? nl
      ? 'Bewaard'
      : 'Saved'
    : nl
    ? 'Bewaren'
    : 'Save';

  return (
    <button
      onClick={toggle}
      disabled={busy}
      className={
        saved
          ? 'rounded-xl border border-emerald-500 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400'
          : 'rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold transition hover:border-emerald-500 dark:border-slate-600'
      }
    >
      {busy ? (nl ? 'Bezig...' : 'Saving...') : label}
    </button>
  );
}
