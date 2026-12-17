'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'nl' | 'en';

type AdminTrend = {
  slug: string;
  name: string;
  cat: string;
  score: number;
  growth: string;
  phaseKey: 'emerging' | 'early' | 'growing' | 'saturated';
  exclusive: boolean;
  hook: string;
};

const empty: AdminTrend = {
  slug: '',
  name: '',
  cat: 'Creators',
  score: 75,
  growth: '+0%',
  phaseKey: 'early',
  exclusive: false,
  hook: '',
};

const cats = ['Creators', 'Technologie', 'E-commerce', 'Duurzaamheid', 'Wellness'];
const phases = [
  { key: 'emerging', label: 'Ontstaan' },
  { key: 'early', label: 'Vroege groei' },
  { key: 'growing', label: 'Groeiend' },
  { key: 'saturated', label: 'Verzadigd' },
] as const;

export default function AdminPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [items, setItems] = useState<AdminTrend[]>([]);
  const [form, setForm] = useState<AdminTrend>(empty);

  useEffect(() => {
    const saved = localStorage.getItem('tasis-lang') as Lang | null;
    if (saved) setLang(saved);
    const list = JSON.parse(localStorage.getItem('tasis-admin-trends') || '[]');
    setItems(list);
  }, []);

  const nl = lang === 'nl';
  const muted = 'text-slate-500 dark:text-slate-400';
  const field =
    'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100';
  const label = 'text-xs font-semibold uppercase tracking-wide ' + muted;
  const card =
    'rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900';

  function save(next: AdminTrend[]) {
    setItems(next);
    localStorage.setItem('tasis-admin-trends', JSON.stringify(next));
  }

  function makeSlug(value: string) {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    const slug = form.slug.trim() || makeSlug(form.name);
    const next = [...items.filter((i) => i.slug !== slug), { ...form, slug }];
    save(next);
    setForm(empty);
  }

  function remove(slug: string) {
    save(items.filter((i) => i.slug !== slug));
  }

  function edit(item: AdminTrend) {
    setForm(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        {nl ? 'Beheer' : 'Admin'}
      </h1>
      <p className={`mt-3 max-w-2xl ${muted}`}>
        {nl
          ? 'Voeg trends toe of wijzig ze. Wat je hier invult staat in deze browser; het verandert nog niet de code van de site.'
          : 'Add or edit trends. What you enter here lives in this browser; it does not change the site code yet.'}
      </p>

      <form onSubmit={submit} className={card + ' mt-8 grid gap-4 md:grid-cols-2'}>
        <div className="md:col-span-2">
          <label className={label}>{nl ? 'Naam van de kans' : 'Opportunity name'}</label>
          <input
            className={field + ' mt-1'}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder={nl ? 'Bijv. Geld verdienen aan de GTA 6-hype' : 'e.g. Making money from the GTA 6 hype'}
          />
        </div>

        <div className="md:col-span-2">
          <label className={label}>{nl ? 'Waar het geld zit' : 'Where the money is'}</label>
          <input
            className={field + ' mt-1'}
            value={form.hook}
            onChange={(e) => setForm({ ...form, hook: e.target.value })}
            placeholder={nl ? 'Bijv. EUR 200 tot 400 per video' : 'e.g. EUR 200 to 400 per video'}
          />
        </div>

        <div>
          <label className={label}>{nl ? 'Categorie' : 'Category'}</label>
          <select
            className={field + ' mt-1'}
            value={form.cat}
            onChange={(e) => setForm({ ...form, cat: e.target.value })}
          >
            {cats.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={label}>{nl ? 'Fase' : 'Phase'}</label>
          <select
            className={field + ' mt-1'}
            value={form.phaseKey}
            onChange={(e) =>
              setForm({ ...form, phaseKey: e.target.value as AdminTrend['phaseKey'] })
            }
          >
            {phases.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={label}>{nl ? 'Opportunity Score' : 'Opportunity Score'}</label>
          <input
            type="number"
            min={0}
            max={100}
            className={field + ' mt-1'}
            value={form.score}
            onChange={(e) => setForm({ ...form, score: Number(e.target.value) })}
          />
        </div>

        <div>
          <label className={label}>{nl ? 'Groei' : 'Growth'}</label>
          <input
            className={field + ' mt-1'}
            value={form.growth}
            onChange={(e) => setForm({ ...form, growth: e.target.value })}
            placeholder="+148%"
          />
        </div>

        <label className={`flex items-center gap-2 text-sm md:col-span-2 ${muted}`}>
          <input
            type="checkbox"
            checked={form.exclusive}
            onChange={(e) => setForm({ ...form, exclusive: e.target.checked })}
            className="h-4 w-4 accent-emerald-500"
          />
          {nl ? 'Premium kans, alleen voor Pro' : 'Premium opportunity, Pro only'}
        </label>

        <div className="flex gap-3 md:col-span-2">
          <button
            type="submit"
            className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
          >
            {nl ? 'Opslaan' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => setForm(empty)}
            className="rounded-xl border border-slate-300 px-6 py-3 font-semibold dark:border-slate-600"
          >
            {nl ? 'Wissen' : 'Clear'}
          </button>
        </div>
      </form>

      <section className="mt-12">
        <h2 className="text-xl font-bold">
          {nl ? `Toegevoegd (${items.length})` : `Added (${items.length})`}
        </h2>

        {items.length === 0 ? (
          <p className={`mt-4 text-sm ${muted}`}>
            {nl
              ? 'Nog niets toegevoegd. Wat je hier bewaart, blijft in deze browser staan.'
              : 'Nothing added yet. What you save here stays in this browser.'}
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            {items.map((i) => (
              <div key={i.slug} className={card}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{i.name}</p>
                    <p className={`text-sm ${muted}`}>
                      {i.cat} &middot; {phases.find((p) => p.key === i.phaseKey)?.label} &middot;
                      Score {i.score} &middot; {i.growth}
                      {i.exclusive ? ' · Pro' : ''}
                    </p>
                  </div>
                  <div className="flex gap-3 text-sm">
                    <button onClick={() => edit(i)} className="underline">
                      {nl ? 'Wijzigen' : 'Edit'}
                    </button>
                    <button
                      onClick={() => remove(i.slug)}
                      className="text-amber-600 underline dark:text-amber-400"
                    >
                      {nl ? 'Verwijderen' : 'Remove'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <p className={`mt-12 text-sm ${muted}`}>
        {nl ? 'Deze pagina is niet gelinkt in het menu.' : 'This page is not linked in the menu.'}{' '}
        {nl ? 'Bereik hem via' : 'Reach it at'}{' '}
        <Link href="/admin" className="underline">
          /admin
        </Link>
        .
      </p>
    </main>
  );
}
