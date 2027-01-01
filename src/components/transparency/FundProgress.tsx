import { useState } from 'react';
import type { FundTracker } from '../../data/transparency';
import {
  formatMoney,
  fundTotals,
  inflowColors as colors,
} from '../../lib/transparencyFormat';

/**
 * One bar for the whole fund: money already received, then each payment still
 * to come. Every block is a button so its amount can be read by touch or
 * keyboard as well as by hovering.
 */
export default function FundProgress({
  tracker,
  labels = { received: 'Received', scheduled: 'Still scheduled' },
}: {
  tracker: FundTracker;
  labels?: Record<keyof typeof colors, string>;
}) {
  const payments = tracker.inflows.filter(
    (entry): entry is typeof entry & { status: keyof typeof colors } =>
      entry.status in colors
  );
  const [active, setActive] = useState<number>();
  const totals = fundTotals(tracker);
  const whole = totals.received + totals.scheduled;
  const money = (amount: number) => formatMoney(amount, tracker.currency);
  const share = (amount: number) => `${Math.round((amount / whole) * 100)}%`;
  const shown = active === undefined ? undefined : payments[active];

  return (
    <figure>
      <figcaption className="text-lg font-bold text-primary-950">
        {money(totals.received)} of {money(whole)} received so far
      </figcaption>
      <div
        className="mt-3 flex h-7 gap-0.5"
        onMouseLeave={() => setActive(undefined)}
      >
        {payments.map((payment, index) => (
          <button
            key={payment.label}
            type="button"
            aria-label={`${payment.label}: ${money(payment.amount)}, ${payment.status}, ${share(payment.amount)} of payments`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(undefined)}
            onClick={() => setActive(index)}
            className={`relative min-w-0 rounded-sm px-2 text-left text-sm font-bold transition-opacity duration-150 before:absolute before:inset-x-0 before:-inset-y-2 ${
              payment.status === 'received' ? 'text-white' : 'text-gray-950'
            } ${active !== undefined && active !== index ? 'opacity-55' : ''}`}
            style={{
              flex: `${payment.amount} 1 0%`,
              backgroundColor: colors[payment.status],
            }}
          >
            <span className="max-sm:hidden">{money(payment.amount)}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 min-h-6 text-sm text-gray-700">
        {shown ? (
          <>
            <strong className="text-gray-950">{money(shown.amount)}</strong> ·{' '}
            {shown.label}, {shown.status}
          </>
        ) : (
          'Point at or tap a block to see the payment.'
        )}
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
        {(['received', 'scheduled'] as const).map(status => (
          <li key={status} className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="size-4 rounded-sm"
              style={{ backgroundColor: colors[status] }}
            />
            <span className="text-gray-800">
              {labels[status]}{' '}
              <strong className="text-gray-950">{money(totals[status])}</strong>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
