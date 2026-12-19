'use client';

import { useState } from 'react';
import { toolUrl } from '../theme';

type Tool = {
  job: string;
  name: string;
  free: string;
  paid: string;
  detail: string;
  source?: { label: string; url: string };
};

type Props = {
  tools: Tool[];
  nl: boolean;
  title: string;
  moreLabel: string;
};

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={open ? 'rotate-180 transition' : 'transition'}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function ToolList({ tools, nl, title, moreLabel }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const card =
    'rounded-2xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none';
  const muted = 'text-slate-500 dark:text-slate-400';
  const label = 'text-xs font-semibold uppercase tracking-wide ' + muted;

  return (
    <div>
      <p className={label}>{title}</p>

      <div className="mt-3 grid gap-3">
        {tools.map((tool, i) => {
          const open = openIndex === i;
          return (
            <div key={tool.job} className={card}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className={label}>{tool.job}</p>
                  {tool.source ? (
                    <a
                      href={toolUrl(tool.source.url)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-base font-semibold text-emerald-600 underline decoration-emerald-500/40 underline-offset-2 transition hover:decoration-emerald-500 dark:text-emerald-400"
                    >
                      {tool.name}
                    </a>
                  ) : (
                    <p className="mt-1 text-base font-semibold">{tool.name}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    open
                      ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                      : 'border-slate-300 text-slate-600 hover:border-emerald-500 dark:border-slate-600 dark:text-slate-300'
                  }`}
                  aria-expanded={open}
                >
                  {open ? (nl ? 'Minder' : 'Less') : moreLabel}
                  <Chevron open={open} />
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                    {nl ? 'Gratis' : 'Free'}
                  </p>
                  <p className="mt-1 text-sm">{tool.free}</p>
                </div>
                <div className="rounded-xl border border-slate-300 bg-slate-50 p-3 dark:border-slate-600 dark:bg-slate-800">
                  <p className={label}>{nl ? 'Betaald' : 'Paid'}</p>
                  <p className="mt-1 text-sm">{tool.paid}</p>
                </div>
              </div>

              {open && (
                <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-700">
                  <p className={label}>{nl ? 'Wat je ermee doet' : 'What you do with it'}</p>
                  <p className="mt-1 text-sm">{tool.detail}</p>

                  {tool.source && (
                    <p className={`mt-3 text-xs ${muted}`}>
                      {nl ? 'Prijs en voorwaarden' : 'Price and terms'}:{' '}
                      <a
                        className="text-emerald-600 underline dark:text-emerald-400"
                        href={toolUrl(tool.source.url)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {tool.source.label}
                      </a>
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
