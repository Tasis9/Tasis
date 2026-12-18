                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`rounded px-2 py-1 text-xs font-semibold uppercase tracking-wide ${
                      catLabel[tr.cat.nl] ||
                      'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {tr.cat[lang]}
                  </span>

                  <div className="flex items-center gap-3">
                    <Link href={`/pricing?plan=${plan}`} className={planClass[plan]}>
                      {planLabel[plan][lang]}
                    </Link>
                    <div
                      className="flex h-14 w-14 flex-none items-center justify-center rounded-full border-4"
                      style={{ borderColor: tier.color, color: tier.color }}
                    >
                      <span className="text-lg font-bold">{tr.score}</span>
                    </div>
                  </div>
                </div>

                <p className="mt-2 text-right text-xs font-semibold" style={{ color: tier.color }}>
                  {phaseName}
                </p>
