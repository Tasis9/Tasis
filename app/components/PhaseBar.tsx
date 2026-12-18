type Props = {
  phase: 'emerging' | 'early' | 'growing' | 'saturated';
  momentum?: string;
  nl?: boolean;
};

const labels = {
  nl: ['Koploper', 'Nu instappen', 'Volop kans', 'Te laat voor instap'],
  en: ['Front runner', 'Enter now', 'Wide open', 'Too late to enter'],
};

const order = ['emerging', 'early', 'growing', 'saturated'] as const;

export default function PhaseBar({ phase, momentum, nl = false }: Props) {
  const idx = order.indexOf(phase);
  const steps = nl ? labels.nl : labels.en;

  const fill =
    idx === 0
      ? 'bg-sky-500'
      : idx === 1
      ? 'bg-emerald-500'
      : idx === 2
      ? 'bg-amber-500'
      : 'bg-slate-400 dark:bg-slate-600';

  const text =
    idx === 0
      ? 'text-sky-600 dark:text-sky-400'
      : idx === 1
      ? 'text-emerald-600 dark:text-emerald-400'
      : idx === 2
      ? 'text-amber-600 dark:text-amber-400'
      : 'text-slate-500 dark:text-slate-400';

  const verdict =
    idx === 0
      ? nl
        ? 'Nog bijna niemand actief. Wie hier begint, bouwt voorsprong op zonder concurrentie.'
        : 'Almost nobody is active yet. Starting here builds a lead with no competition.'
      : idx === 1
      ? nl
        ? 'De vraag groeit en het aanbod is nog klein. Dit is meestal het gunstigste moment.'
        : 'Demand is growing and supply is still small. This is usually the best moment.'
      : idx === 2
      ? nl
        ? 'De markt groeit, maar er komt concurrentie bij. Onderscheid jezelf of kies een deelmarkt.'
        : 'The market is growing, but competition is arriving. Differentiate or pick a sub-market.'
      : nl
      ? 'De ruimte is grotendeels bezet. Alleen kansrijk met een eigen draai of lagere kosten.'
      : 'Most of the room is taken. Only worthwhile with your own angle or lower costs.';

  const width = ((idx + 1) / order.length) * 100;

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {nl ? 'Kans in de markt' : 'Where the market is'}
        </p>
        <p className={`text-sm font-bold ${text}`}>{steps[idx]}</p>
      </div>

      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div className={`h-2.5 rounded-full ${fill}`} style={{ width: `${width}%` }} />
      </div>

      <div className="mt-3 flex justify-between gap-2">
        {steps.map((s, i) => (
          <span
            key={s}
            className={
              i === idx
                ? `text-xs font-semibold ${text}`
                : 'text-xs text-slate-400 dark:text-slate-500'
            }
          >
            {s}
          </span>
        ))}
      </div>

      <p className={`mt-4 text-sm font-medium ${text}`}>{verdict}</p>

      {momentum && (
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{momentum}</p>
      )}
    </div>
  );
}
