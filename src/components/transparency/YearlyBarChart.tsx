import { cn } from '../../lib/utils';

export interface YearDatum {
  label: string;
  amount: number;
  /** No inflow entry exists for this year. */
  empty?: boolean;
  /** Every entry this year is proposed/scheduled, not yet enacted. */
  proposed?: boolean;
}

export default function YearlyBarChart({
  data,
  title,
  formatValue,
}: {
  data: YearDatum[];
  title: string;
  formatValue: (n: number) => string;
}) {
  const max = Math.max(0, ...data.map(d => d.amount));
  const hasProposed = data.some(d => d.proposed && d.amount > 0);
  const hasEmpty = data.some(d => d.empty);

  return (
    <figure>
      <figcaption className="font-display text-xl font-bold text-primary-950">
        {title}
      </figcaption>
      {(hasProposed || hasEmpty) && (
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-700">
          <span className="inline-flex items-center gap-2">
            <span className="size-3 rounded-sm bg-primary-700" />
            Enacted / received
          </span>
          {hasProposed && (
            <span className="inline-flex items-center gap-2">
              <span className="size-3 rounded-sm bg-primary-400" />
              Proposed, not yet law
            </span>
          )}
          {hasEmpty && <span>None: no items</span>}
        </div>
      )}
      <ul className="mt-4">
        {data.map(d => (
          <li
            key={d.label}
            className="grid grid-cols-[4.5rem_1fr_5.5rem] items-center gap-3 py-1.5 text-sm tabular-nums"
          >
            <span className="text-gray-700">{d.label}</span>
            <span
              className="block h-5 border-l border-gray-400"
              aria-hidden="true"
            >
              {d.amount > 0 && (
                <span
                  className={cn(
                    'block h-full rounded-r',
                    d.proposed ? 'bg-primary-400' : 'bg-primary-700'
                  )}
                  style={{
                    width: `${Math.max((d.amount / max) * 100, 1.5)}%`,
                  }}
                />
              )}
            </span>
            <span
              className={cn(
                'text-right',
                d.amount > 0 ? 'font-semibold text-gray-900' : 'text-gray-600'
              )}
            >
              {d.amount > 0 ? formatValue(d.amount) : 'None'}
              {d.proposed && d.amount > 0 && (
                <span className="sr-only"> (proposed)</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
