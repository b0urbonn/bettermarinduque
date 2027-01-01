import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import Section from '../ui/Section';
import type { FundTracker, LedgerEntry } from '../../data/transparency';
import { contactMailto } from '../../data/navigation';
import {
  formatMoney,
  formatPartialDate,
  fundTotals,
  inflowColors,
} from '../../lib/transparencyFormat';
import { cn } from '../../lib/utils';
import AmountBar from './AmountBar';
import FundProgress from './FundProgress';
import YearlyBarChart from './YearlyBarChart';

const currencyNames: Record<string, string> = {
  USD: 'US dollars',
  PHP: 'Philippine pesos',
};

const statusStyles: Record<LedgerEntry['status'], string> = {
  received: 'bg-success-50 text-success-700 border-success-200',
  scheduled: 'bg-gray-50 text-gray-700 border-gray-200',
  disputed: 'bg-accent-50 text-accent-800 border-accent-300',
  spent: 'bg-sand-100 text-gray-800 border-gray-300',
  allocated: 'bg-primary-50 text-primary-700 border-primary-100',
};

function StatusBadge({ status }: { status: LedgerEntry['status'] }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold capitalize',
        statusStyles[status]
      )}
    >
      {status}
    </span>
  );
}

function Citations({
  ids,
  order,
}: {
  ids: string[];
  order: Record<string, number>;
}) {
  return (
    <span className="ml-1 whitespace-nowrap">
      {ids
        .filter(id => id in order)
        .map(id => (
          <a
            key={id}
            href={`#source-${id}`}
            className="align-super text-xs font-semibold text-primary-700 hover:underline mr-0.5"
          >
            [{order[id]}]
          </a>
        ))}
    </span>
  );
}

const TIMELINE_PREVIEW_COUNT = 6;

export default function FundTrackerView({
  slug,
  tracker,
}: {
  slug: string;
  tracker: FundTracker;
}) {
  const [showAllTimeline, setShowAllTimeline] = useState(false);
  const visibleTimeline = showAllTimeline
    ? tracker.timeline
    : tracker.timeline.slice(0, TIMELINE_PREVIEW_COUNT);
  const { currency } = tracker;
  const money = (n: number) => formatMoney(n, currency);
  const totals = fundTotals(tracker);
  const labels = {
    total: 'Total fund',
    received: 'Received',
    scheduled: 'Scheduled',
    spent: 'Spent (officially reported)',
    disputed: 'Disputed claims',
    ...tracker.labels,
  };
  const sourceIds = Object.keys(tracker.sources);
  const order = Object.fromEntries(sourceIds.map((id, i) => [id, i + 1]));
  const largestPayment = Math.max(
    0,
    ...tracker.inflows.map(entry => entry.amount)
  );

  const yearTotals = new Map<number, { amount: number; received: boolean }>();
  for (const e of tracker.inflows) {
    const match = (e.date || e.due || '').match(/20\d{2}/);
    if (match) {
      const y = Number(match[0]);
      const entry = yearTotals.get(y) ?? { amount: 0, received: false };
      entry.amount += e.amount;
      if (e.status === 'received') entry.received = true;
      yearTotals.set(y, entry);
    }
  }
  const yearKeys = [...yearTotals.keys()].sort((a, b) => a - b);
  const yearlyData =
    yearKeys.length >= 2
      ? Array.from(
          { length: yearKeys[yearKeys.length - 1] - yearKeys[0] + 1 },
          (_, i) => {
            const y = yearKeys[0] + i;
            const entry = yearTotals.get(y);
            return {
              label: `FY ${y}`,
              amount: entry?.amount ?? 0,
              empty: entry === undefined,
              proposed: entry !== undefined && !entry.received,
            };
          }
        )
      : null;

  const stats = [
    {
      label: labels.spent,
      value: totals.spent ? money(totals.spent) : 'No report yet',
    },
    { label: labels.disputed, value: money(totals.disputed) },
  ];

  return (
    <>
      <Section>
        <div className="card grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <dl>
            <dt className="text-lg text-gray-700">{labels.total}</dt>
            <dd className="text-6xl leading-none font-extrabold tracking-tight text-primary-950 sm:text-8xl">
              {money(tracker.total)}
            </dd>
          </dl>
          <FundProgress
            tracker={tracker}
            labels={{ received: labels.received, scheduled: labels.scheduled }}
          />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
          {stats.map(s => (
            <div key={s.label} className="card p-4 sm:p-6">
              <dt className="text-sm text-gray-700">{s.label}</dt>
              <dd className="mt-1 text-2xl leading-tight font-extrabold tracking-tight text-primary-950 sm:text-4xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          <a href="#sources" className="portal-link font-semibold">
            Sources
          </a>
        </p>

        <div className="mt-12 grid items-start gap-x-16 gap-y-8 lg:grid-cols-2">
          <p className="text-lg leading-relaxed text-gray-800">
            {tracker.summary}
          </p>
          {tracker.summaryTl && (
            <div className="rounded-2xl bg-accent-50 p-6">
              <p className="font-semibold text-accent-800">Buod sa Tagalog</p>
              <p className="mt-1 text-gray-800" lang="tl">
                {tracker.summaryTl}
              </p>
            </div>
          )}
        </div>
        {yearlyData && (
          <div className="mt-12 max-w-4xl">
            <YearlyBarChart
              data={yearlyData}
              title="Tracked funding items per fiscal year"
              formatValue={n => money(n)}
            />
          </div>
        )}
      </Section>

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Money in</h2>
            <p className="mt-3 text-sm text-gray-700">
              Bars compare all entries on the same{' '}
              {currencyNames[currency] ?? currency} scale.
            </p>
            <ul className="mt-6 space-y-3">
              {tracker.inflows.map(e => (
                <li key={e.label} className="card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-gray-900">
                        {e.label}
                        <Citations ids={e.sources} order={order} />
                      </div>
                      <div className="mt-0.5 text-sm text-gray-600">
                        {e.date ? formatPartialDate(e.date) : e.due}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div
                        className="font-display text-2xl font-bold text-primary-950"
                        title={formatMoney(e.amount, currency, false)}
                      >
                        {money(e.amount)}
                      </div>
                      <StatusBadge status={e.status} />
                    </div>
                  </div>
                  <div className="mt-3">
                    <AmountBar
                      amount={e.amount}
                      maximum={largestPayment}
                      color={
                        e.status === 'scheduled'
                          ? inflowColors.scheduled
                          : inflowColors.received
                      }
                    />
                  </div>
                  {e.note && (
                    <p className="text-sm text-gray-600 mt-2">{e.note}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-14">
            <div>
              <h2 className="section-title">Money out</h2>
              {tracker.outflows.length === 0 ? (
                <div className="card mt-6 p-6">
                  <p className="font-display text-xl font-bold text-primary-950">
                    No official spending report has been published yet.
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Entries will be added here from appropriation ordinances, SP
                    resolutions, trust fund reports, or COA audits.
                  </p>
                </div>
              ) : (
                <ul className="mt-6 space-y-3">
                  {tracker.outflows.map(e => (
                    <li
                      key={e.label}
                      className="card flex justify-between gap-4 p-5"
                    >
                      <div>
                        <div className="font-semibold text-gray-900">
                          {e.label}
                          <Citations ids={e.sources} order={order} />
                        </div>
                        {e.note && (
                          <p className="text-sm text-gray-600 mt-1">{e.note}</p>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-display text-2xl font-bold text-primary-950">
                          {money(e.amount)}
                        </div>
                        <StatusBadge status={e.status} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {tracker.claims.length > 0 && (
              <div>
                <h2 className="section-title">Contested claims</h2>
                <ul className="mt-6 space-y-3">
                  {tracker.claims.map(e => (
                    <li key={e.label} className="card p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-semibold text-gray-900">
                          {e.label}
                          <Citations ids={e.sources} order={order} />
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-display text-2xl font-bold text-primary-950">
                            ~{money(e.amount)}
                          </div>
                          <StatusBadge status={e.status} />
                        </div>
                      </div>
                      {e.note && (
                        <p className="text-sm text-gray-600 mt-2">{e.note}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="section-title">Timeline</h2>
            <ol className="mt-8 border-l-2 border-primary-200 pl-7">
              {visibleTimeline.map(ev => (
                <li
                  key={`${ev.date}-${ev.title}`}
                  className="relative pb-8 last:pb-0 before:absolute before:top-1.5 before:-left-9 before:size-4 before:rounded-full before:border-3 before:border-white before:bg-primary-600"
                >
                  <time className="text-sm font-semibold text-primary-700">
                    {formatPartialDate(ev.date)}
                  </time>
                  <div>
                    <div className="mt-0.5 text-xl leading-snug font-bold text-primary-950">
                      {ev.title}
                      <Citations ids={ev.sources} order={order} />
                    </div>
                    {ev.description && (
                      <p className="mt-1.5 max-w-prose text-base text-gray-700">
                        {ev.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            {tracker.timeline.length > TIMELINE_PREVIEW_COUNT && (
              <button
                type="button"
                onClick={() => setShowAllTimeline(v => !v)}
                aria-expanded={showAllTimeline}
                className="portal-link mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-700"
              >
                {showAllTimeline
                  ? 'Show less'
                  : `Show all ${tracker.timeline.length} events`}
                {showAllTimeline ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>

          <aside>
            <h2 className="section-title">Not yet public</h2>
            <ul className="mt-6 space-y-3">
              {tracker.openQuestions.map(q => (
                <li
                  key={String(q)}
                  className="rounded-2xl bg-sand-100 p-4 text-gray-800"
                >
                  {String(q)}
                </li>
              ))}
            </ul>
            <a
              href={`${contactMailto}?subject=Suggest%20an%20update%20—%20${encodeURIComponent(slug)}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:underline"
            >
              Have an official document? Suggest an update
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </Section>

      <Section id="sources" className="scroll-mt-24 pt-0 md:pt-0">
        <h2 className="section-title">Sources</h2>
        <ol className="mt-6 border-b border-gray-300">
          {sourceIds.map(id => {
            const s = tracker.sources[id];
            return (
              <li
                key={id}
                id={`source-${id}`}
                className="flex scroll-mt-24 gap-3 border-t border-gray-300 py-4"
              >
                <span className="w-8 shrink-0 font-semibold text-gray-600">
                  [{order[id]}]
                </span>
                <span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary-800 underline underline-offset-2"
                  >
                    {s.title}
                  </a>
                  <span className="text-gray-600">
                    {' '}
                    — {s.publisher}
                    {s.date && `, ${formatPartialDate(s.date)}`}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 max-w-3xl text-sm text-gray-700">
          Compiled by the BetterMarinduque community from public news reports
          and official documents. This is not an official government record.
          Amounts are in {currencyNames[currency] ?? currency} as reported
          {currency === 'USD' && '; peso figures are as quoted in the sources'}.
          Last updated {formatPartialDate(tracker.lastUpdated)}.
        </p>
      </Section>
    </>
  );
}
