type Props = {
  phase: 'emerging' | 'early' | 'growing' | 'saturated';
  momentum?: string;
  nl?: boolean;
};

const steps = {
  nl: ['Ontstaan', 'Vroege groei', 'Groeiend', 'Verzadigd'],
  en: ['Emerging', 'Early growth', 'Growing', 'Saturated'],
};

const order = ['emerging', 'early', 'growing', 'saturated'] as const;

export default function PhaseBar({ phase, momentum, nl = false }: Props) {
  const idx = order.indexOf(phase);
  const labels = nl ? steps.nl : steps.en;

  const fillColor =
    idx === 0
      ? 'bg-sky-500'
      : idx === 1
      ? 'bg-emerald-500'
      : idx === 2
      ? 'bg-emerald-600'
      : 'bg-amber-500';

  const textColor =
    idx === 0
      ? 'text-sky-600 dark:text-sky-400'
      : idx === 1
      ? 'text-emerald-600 dark:text-emerald-400'
      : idx === 2
      ? 'text-emerald-700 dark:text-emerald-400'
      : 'text-amber-600 dark:text-amber-400';

  const width = ((idx + 1) / order.length) * 100;

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {nl ? 'Fase in de markt' : 'Market phase'}
        </p>
        <p className={`text-sm font-bold ${textColor}`}>{labels[idx]}</p>
      </div>

      <div className="relative mt-4">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className={`h-2.5 rounded-full ${fillColor}`}
            style={{ width: `${width}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between">
          {labels.map((label, i) => (
            <span
              key={label}
              className={
                i === idx
                  ? 'text-xs font-semibold ' + textColor
                  : 'text-xs text-slate-500 dark:text-slate-400'
              }
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {momentum && (
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          {momentum}
        </p>
      )}
    </div>
  );
}
