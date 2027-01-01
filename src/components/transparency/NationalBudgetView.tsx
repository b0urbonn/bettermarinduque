import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { nationalBudget } from '../../data/transparency';
import {
  BICAM_URL,
  DISTRICT_URL,
  PORTAL_URL,
  TOWNS,
  loadDistrict,
  loadProjects,
  type BudgetData,
  type DistrictInfo,
} from '../../lib/budgetApi';
import { formatMoney } from '../../lib/transparencyFormat';
import Section from '../ui/Section';
import AmountBar from './AmountBar';
import YearlyBarChart from './YearlyBarChart';

const pesos = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  maximumFractionDigits: 0,
});

const NO_TOWN = '_none';
const ITEMS_PREVIEW = 10;
const CONGRESSES: [string, number[]][] = [
  ['18th Congress', [2020, 2021, 2022]],
  ['19th Congress', [2023, 2024, 2025]],
  ['20th Congress', [2026]],
];

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | {
      status: 'ready';
      data: BudgetData;
      district: DistrictInfo | null;
    };

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="card p-5 sm:p-6">
      <dt className="text-sm text-gray-700">{label}</dt>
      <dd className="mt-1 text-3xl leading-tight font-extrabold tracking-tight wrap-anywhere text-primary-950 lg:text-4xl">
        {value}
      </dd>
      {sub && <dd className="mt-1 text-sm text-gray-600">{sub}</dd>}
    </div>
  );
}

const townRow =
  'card group flex h-full flex-wrap items-center justify-between gap-x-4 gap-y-3 p-5';

function TownCells({
  name,
  rows,
  amount,
  maximum,
}: {
  name: string;
  rows: number;
  amount: number;
  maximum: number;
}) {
  return (
    <>
      <span>
        <span className="block font-display text-xl font-bold group-hover:underline">
          {name}
          <ExternalLink
            className="mb-0.5 ml-2 inline size-4 text-gray-500"
            aria-hidden="true"
          />
        </span>
        <span className="block text-sm text-gray-700">
          {rows} {rows === 1 ? 'project' : 'projects'}
        </span>
      </span>
      <span className="font-display text-2xl font-bold tabular-nums">
        {rows ? formatMoney(amount, 'PHP') : '—'}
      </span>
      <span className="block w-full">
        <AmountBar amount={amount} maximum={maximum} className="h-3" />
      </span>
    </>
  );
}

export default function NationalBudgetView() {
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    Promise.all([loadProjects(), loadDistrict().catch(() => null)]).then(
      ([data, district]) =>
        live && setState({ status: 'ready', data, district }),
      (error: unknown) =>
        live &&
        setState({
          status: 'error',
          message: error instanceof Error ? error.message : String(error),
        })
    );
    return () => {
      live = false;
    };
  }, [attempt]);

  return (
    <>
      {state.status === 'loading' && (
        <Section>
          <p className="text-sm text-gray-700" role="status">
            Loading live figures from the BetterGov.ph Budget API…
          </p>
        </Section>
      )}
      {state.status === 'error' && (
        <Section>
          <p className="text-sm text-gray-900">
            <strong>Could not load the live budget data.</strong>{' '}
            {state.message}
          </p>
          <button
            type="button"
            onClick={() => {
              setState({ status: 'loading' });
              setAttempt(n => n + 1);
            }}
            className="btn btn-secondary mt-4"
          >
            Try again
          </button>
        </Section>
      )}
      {state.status === 'ready' && (
        <LiveView live={state.data} district={state.district} />
      )}
    </>
  );
}

function LiveView({
  live,
  district,
}: {
  live: BudgetData;
  district: DistrictInfo | null;
}) {
  const projects = live.projects;
  const sums = useMemo(() => {
    let nep = 0;
    let house = 0;
    let bicam = 0;
    for (const p of projects) {
      nep += p.nep ?? 0;
      house += p.house ?? 0;
      bicam += p.bicam ?? 0;
    }
    return { nep, house, bicam };
  }, [projects]);

  const munCells = useMemo(() => {
    const cells = new Map<string, { rows: number; amount: number }>(
      TOWNS.map(t => [t, { rows: 0, amount: 0 }])
    );
    const untagged = { rows: 0, amount: 0 };
    for (const p of projects) {
      const amount = p.bicam ?? p.house ?? 0;
      if (!p.towns.length) {
        untagged.rows++;
        untagged.amount += amount;
      }
      for (const t of p.towns) {
        const c = cells.get(t);
        if (c) {
          c.rows++;
          c.amount += amount;
        }
      }
    }
    return { cells, untagged };
  }, [projects]);

  const munMax = Math.max(
    munCells.untagged.amount,
    ...[...munCells.cells.values()].map(cell => cell.amount)
  );

  const officeYears = useMemo(() => {
    if (!district) return [];
    const gaa = district.years
      .filter(y => y.stage === 'gaa')
      .sort((a, b) => a.fy - b.fy);
    const nep = district.years.find(y => y.fy === 2027 && y.stage === 'nep');
    const house = district.years.find(
      y => y.fy === 2027 && y.stage === 'hgab3'
    );
    return [
      ...gaa.map(y => ({ label: `FY ${y.fy} · Enacted (GAA)`, amount: y.php })),
      { label: 'FY 2027 · NEP', amount: nep?.php ?? null },
      {
        label: 'FY 2027 · House bill (named projects)',
        amount: house?.php ?? null,
      },
    ];
  }, [district]);
  const envelopeMax = Math.max(...officeYears.map(y => y.amount ?? 0), 1);

  const data = nationalBudget;
  const [year, setYear] = useState(
    data.yearly[data.yearly.length - 1]?.year ?? ''
  );
  const active = data.yearly.find(y => y.year === year);
  const [showAll, setShowAll] = useState(false);

  return (
    <>
      <Section>
        <dl className="grid gap-4 sm:grid-cols-2">
          <Stat
            label="FY 2027 lines found for Marinduque"
            value={String(projects.length)}
            sub="DPWH office, Central Office, farm-to-market roads, health facilities"
          />
          <Stat
            label="NEP proposal — these lines"
            value={formatMoney(sums.nep, 'PHP', false)}
            sub="The budget the President submits"
          />
          <Stat
            label="House bill — these lines"
            value={formatMoney(sums.house, 'PHP', false)}
            sub="Compared with the NEP, never added"
          />
          <Stat
            label="Bicam conference — these lines"
            value={live.bicam ? formatMoney(sums.bicam, 'PHP', false) : '—'}
            sub={
              live.bicam
                ? 'Work in progress, not law'
                : 'Figures unavailable; NEP and House unaffected'
            }
          />
        </dl>
        <p className="mt-10 max-w-3xl text-gray-700">
          Live figures from the{' '}
          <a
            href={DISTRICT_URL}
            className="font-semibold text-primary-800 underline underline-offset-2"
          >
            BetterGov.ph Budget API
            <ExternalLink className="mb-0.5 ml-1 inline h-3.5 w-3.5" />
          </a>{' '}
          — an independent, unofficial reading of published national budget
          documents. FY 2027 now runs from the NEP through the House bill, the
          Senate and the bicameral conference; all are versions of one budget,
          compared and never added. Appropriations (money authorized), not
          spending.
        </p>
        {district && (
          <p className="mt-4 max-w-3xl text-gray-700">
            {district.label}
            {district.representative && (
              <>
                {' '}
                · Representative{' '}
                {district.representativeUrl ? (
                  <a
                    href={district.representativeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary-800 underline underline-offset-2"
                  >
                    {district.representative}
                  </a>
                ) : (
                  district.representative
                )}
              </>
            )}{' '}
            · {district.officeName} ({district.tierText}).
          </p>
        )}
      </Section>

      <Section className="pt-0 md:pt-0">
        <h2 className="section-title">By municipality</h2>
        <p className="mt-4 mb-8 max-w-3xl text-gray-700">
          The documents record no municipality; a project is counted under a
          town when its title names it. Amounts are the bicam conference figure
          where it has the line, otherwise the House bill. Each count opens the
          town&rsquo;s project list in the budget portal.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {TOWNS.map(t => {
            const c = munCells.cells.get(t)!;
            return (
              <a
                key={t}
                href={`${PORTAL_URL}/?mun=${encodeURIComponent(t)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!c.rows}
                onClick={e => !c.rows && e.preventDefault()}
                className={`${townRow} ${c.rows ? 'text-primary-950' : 'text-gray-600'}`}
              >
                <TownCells
                  name={t}
                  rows={c.rows}
                  amount={c.amount}
                  maximum={munMax}
                />
              </a>
            );
          })}
          {munCells.untagged.rows > 0 && (
            <a
              href={`${PORTAL_URL}/?mun=${NO_TOWN}`}
              target="_blank"
              rel="noopener noreferrer"
              title="Projects whose title names none of the towns"
              className={`${townRow} text-primary-950`}
            >
              <TownCells
                name="No town named"
                rows={munCells.untagged.rows}
                amount={munCells.untagged.amount}
                maximum={munMax}
              />
            </a>
          )}
        </div>

        <div className="mt-6 grid items-start gap-x-12 gap-y-4 rounded-3xl bg-sand-100 p-6 sm:p-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-3xl">
            <p className="font-display text-2xl font-bold text-primary-950">
              Marinduque budget portal
            </p>
            <p className="mt-1 text-gray-700">
              Every FY 2027 line with NEP, House, Senate and bicam amounts,
              search, filters and CSV downloads; the enacted 2020–2026 budgets;
              and the source document for each figure — the full portal, on its
              own site.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-primary-800 lg:flex-col">
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-2"
            >
              2027 projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`${PORTAL_URL}/gaa`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-2"
            >
              Budgets 2020–2026
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`${PORTAL_URL}/about`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-2"
            >
              About the data
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Section>

      {district && officeYears.length > 0 && (
        <Section className="pt-0 md:pt-0">
          <h2 className="section-title">Office appropriations by year</h2>
          <p className="mt-4 mb-8 max-w-3xl text-gray-700">
            Total appropriations of the {district.officeName} per budget stage.
            The House bill covers named projects only, so it is smaller than the
            whole-office NEP figure.
          </p>
          <dl className="card divide-y divide-gray-200 px-5 sm:px-8">
            {officeYears.map(e => (
              <div
                key={e.label}
                className="grid items-center gap-x-8 gap-y-1 py-4 md:grid-cols-[1fr_16rem]"
              >
                <dt className="text-gray-700">{e.label}</dt>
                <dd className="font-display text-2xl font-bold text-primary-950 tabular-nums md:row-span-2 md:text-right">
                  {e.amount == null ? '—' : pesos.format(e.amount)}
                </dd>
                <dd>
                  <AmountBar amount={e.amount ?? 0} maximum={envelopeMax} />
                </dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-12 mb-5 font-display text-2xl font-bold text-primary-950">
            Enacted appropriations by Congress
          </h3>
          <ul className="grid gap-4 text-gray-700 lg:grid-cols-3">
            {CONGRESSES.map(([name, fys]) => {
              const total = fys.reduce(
                (a, fy) =>
                  a +
                  (district.years.find(y => y.fy === fy && y.stage === 'gaa')
                    ?.php ?? 0),
                0
              );
              if (!total) return null;
              return (
                <li key={name} className="card p-5 sm:p-6">
                  <strong className="block font-display text-3xl leading-tight font-bold tracking-tight text-primary-950">
                    {pesos.format(total)}
                  </strong>
                  {name} (GAA {fys[0]}–{fys[fys.length - 1]})
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      <Section className="pt-0 md:pt-0">
        <h2 className="section-title">
          Selected enacted items naming Marinduque
        </h2>
        <p className="mt-4 mb-8 max-w-3xl text-gray-700">
          A curated set of line items in the enacted General Appropriations Act
          whose names identify Marinduque or its towns, across all national
          agencies (FY 2020–2026). {data.asOf}.
        </p>
        <div className="card mb-10 p-5 sm:p-8">
          <YearlyBarChart
            data={data.yearly.map(y => ({
              label: `FY ${y.year}`,
              amount: y.total,
            }))}
            title="Total selected enacted items naming Marinduque per year"
            formatValue={n => formatMoney(n, 'PHP')}
          />
        </div>
        <div
          className="mb-4 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Fiscal year"
        >
          {data.yearly.map(y => (
            <button
              key={y.year}
              role="tab"
              aria-selected={year === y.year}
              onClick={() => setYear(y.year)}
              className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold ${
                year === y.year
                  ? 'border-primary-700 bg-primary-700 text-white'
                  : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-100'
              }`}
            >
              FY {y.year}
            </button>
          ))}
        </div>
        {active && (
          <div>
            <p className="mt-6 mb-5 text-gray-700">
              <strong className="block font-display text-4xl leading-tight font-bold tracking-tight text-primary-950 sm:text-5xl">
                {pesos.format(active.total)}
              </strong>{' '}
              across {active.items.length} line items in the FY {active.year}{' '}
              GAA naming Marinduque.
            </p>
            <table className="w-full text-left">
              <thead className="text-sm text-gray-700">
                <tr className="border-b-2 border-primary-950">
                  <th className="py-3 pr-4 font-semibold">
                    Line item and agency
                  </th>
                  <th className="py-3 text-right font-semibold">
                    Enacted amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {(showAll
                  ? active.items
                  : active.items.slice(0, ITEMS_PREVIEW)
                ).map(item => (
                  <tr
                    key={item.name}
                    className="border-b border-gray-300 align-top"
                  >
                    <td className="py-3 pr-4 text-gray-900 wrap-anywhere">
                      {item.name}
                      <span className="block text-sm text-gray-600">
                        {item.dept}
                      </span>
                    </td>
                    <td className="py-3 text-right font-semibold text-gray-900 tabular-nums">
                      {pesos.format(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="font-semibold text-primary-950">
                  <td className="py-4 pr-4">
                    Total naming Marinduque, FY {active.year}
                  </td>
                  <td className="py-4 text-right tabular-nums">
                    {pesos.format(active.total)}
                  </td>
                </tr>
              </tfoot>
            </table>
            {active.items.length > ITEMS_PREVIEW && (
              <button
                type="button"
                aria-expanded={showAll}
                onClick={() => setShowAll(!showAll)}
                className="btn btn-secondary mt-4"
              >
                {showAll
                  ? 'Show fewer items'
                  : `Show all ${active.items.length} items`}
              </button>
            )}
          </div>
        )}
      </Section>

      <Section className="pt-0 md:pt-0">
        <h2 className="section-title">Sources and caveats</h2>
        <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-5 text-gray-700">
          <li>
            FY 2027 figures load live from the BetterGov.ph Budget API on every
            visit; they run from the NEP and House Bill 10858 through the
            Senate&rsquo;s version and the bicameral conference. As of January
            1, 2027, the budget had not been signed into law. Enacted figures
            come from DBM&rsquo;s published GAA volumes.
          </li>
          <li>
            The NEP, House bill, Senate and bicam amounts are versions of one
            budget — compare them, never add them. A bicam amount is the
            conference&rsquo;s work in progress until the committee report is
            out and both chambers ratify it.
          </li>
          <li>
            The API places DPWH money by office and finds other lines by name.
            The municipality counts read the town from the title too — matched,
            not surveyed. A few lines kept out as namesakes (a Buenavista
            barangay in Palawan and in Romblon, an unverifiable Buenavista
            irrigation line) are published in the portal&rsquo;s About page.
          </li>
          <li>
            BetterGov.ph cautions that insertion/deletion labels are provisional
            comparisons between documents, not findings of wrongdoing.
          </li>
        </ul>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          <li className="card p-5">
            <a
              href={PORTAL_URL}
              className="inline-flex items-center gap-2 font-semibold text-primary-800 underline underline-offset-2"
            >
              Marinduque budget portal
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-1 text-gray-700">
              The dedicated site: every line, filters, CSV, source pages, and
              how each figure was found.
            </p>
          </li>
          <li className="card p-5">
            <a
              href={DISTRICT_URL}
              className="inline-flex items-center gap-2 font-semibold text-primary-800 underline underline-offset-2"
            >
              BetterGov.ph — Marinduque, Lone District
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-1 text-gray-700">
              District card: office envelope, FY 2027 comparison, methodology.
            </p>
          </li>
          <li className="card p-5">
            <a
              href={BICAM_URL}
              className="inline-flex items-center gap-2 font-semibold text-primary-800 underline underline-offset-2"
            >
              BetterGov.ph — FY 2027 bicameral conference
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-1 text-gray-700">
              Department-by-department conference amounts as they stand.
            </p>
          </li>
          <li className="card p-5">
            <a
              href="https://budget.bettergov.ph/hgab/2027/methodology"
              className="inline-flex items-center gap-2 font-semibold text-primary-800 underline underline-offset-2"
            >
              BetterGov.ph methodology and disclaimer
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-1 text-gray-700">
              How the budget-version comparison was built and how to read it.
            </p>
          </li>
        </ul>
      </Section>
    </>
  );
}
