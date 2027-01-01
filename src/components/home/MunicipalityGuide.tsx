import { Fragment, useState } from 'react';
import { useSearchParams } from 'react-router';
import { ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react';
import { municipalBarangays } from '../../data/municipalBarangays';
import {
  barangayOfficialsSource,
  punongBarangays,
} from '../../data/barangayOfficials';
import {
  electedOfficialsDirectory,
  festivalSource,
  localGovernmentDirectory,
  municipalityGuides,
} from '../../data/municipalityGuides';
import { emergencyDirectory } from '../../data/province';
import type { barangayCouncils } from '../../data/barangayCouncils';

type Councils = typeof barangayCouncils;

function CouncilPanel({
  council,
}: {
  council: Councils[string][string] | undefined;
}) {
  if (!council) {
    return (
      <p className="px-3 py-2 text-sm text-gray-600">
        No council officials on record.
      </p>
    );
  }
  const rows: { role: string; names: string[] }[] = [
    { role: 'Kagawads', names: council.members },
    { role: 'SK chairperson', names: council.skChair ? [council.skChair] : [] },
    { role: 'SK members', names: council.skMembers },
    {
      role: 'Barangay secretary',
      names: council.secretary ? [council.secretary] : [],
    },
    {
      role: 'Barangay treasurer',
      names: council.treasurer ? [council.treasurer] : [],
    },
    {
      role: 'SK secretary',
      names: council.skSecretary ? [council.skSecretary] : [],
    },
    {
      role: 'SK treasurer',
      names: council.skTreasurer ? [council.skTreasurer] : [],
    },
  ].filter(row => row.names.length > 0);
  return (
    <dl className="grid gap-x-8 gap-y-3 py-3 sm:grid-cols-2">
      {rows.map(({ role, names }) => (
        <div key={role}>
          <dt className="text-sm font-semibold text-gray-600">{role}</dt>
          <dd className="mt-0.5">
            <ul className="space-y-0.5">
              {names.map(n => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}

interface MunicipalityGuideProps {
  name: string;
  slug: keyof typeof municipalityGuides;
  code: keyof typeof municipalBarangays;
  sectionId?: string;
  expanded?: boolean;
}

const populationFormat = new Intl.NumberFormat('en-PH');

export default function MunicipalityGuide({
  name,
  slug,
  code,
  sectionId = 'town-guide',
  expanded = false,
}: MunicipalityGuideProps) {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(() => params.get('barangay') ?? '');
  const [sortBy, setSortBy] = useState('name');
  const [openBarangay, setOpenBarangay] = useState<string>();
  const [councils, setCouncils] = useState<Councils>();
  const guide = municipalityGuides[slug];
  const barangays = municipalBarangays[code];
  const officials = punongBarangays[code] ?? {};

  function toggleBarangay(psgc: string) {
    if (!councils) {
      void import('../../data/barangayCouncils').then(module =>
        setCouncils(module.barangayCouncils)
      );
    }
    setOpenBarangay(openBarangay === psgc ? undefined : psgc);
  }
  const searchTerm = query.trim().toLowerCase();
  const matches = barangays
    .filter(
      ([barangay, psgc]) =>
        barangay.toLowerCase().includes(searchTerm) || psgc.includes(searchTerm)
    )
    .sort((a, b) =>
      sortBy === 'population' ? b[2] - a[2] : a[0].localeCompare(b[0])
    );
  const contacts = [
    { label: 'Municipal government', number: guide.municipalOffice },
    guide.localResponse,
    { label: 'Fire station', number: guide.fireStation },
  ];

  return (
    <section
      id={sectionId}
      lang="en"
      aria-labelledby={`town-guide-heading-${slug}`}
    >
      <h2 id={`town-guide-heading-${slug}`} className="section-title">
        {name} town guide
      </h2>
      <div className="mt-8 grid items-start gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div id={`contacts-${slug}`} className="card p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-primary-950">
            Local contacts
          </h3>
          <dl className="mt-3 divide-y divide-gray-200">
            {contacts.map(({ label, number }) => (
              <div
                key={label}
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5"
              >
                <dt>{label}</dt>
                <dd>
                  <a
                    href={`tel:+63${number.replace(/\D/g, '').slice(1)}`}
                    aria-label={`Call ${name} ${label}: ${number}`}
                    className="btn btn-primary px-4 whitespace-nowrap tabular-nums"
                  >
                    {number}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            Verify local numbers with the{' '}
            <a href={localGovernmentDirectory} className="portal-link">
              DILG directory
            </a>{' '}
            or the{' '}
            <a href={emergencyDirectory} className="portal-link">
              provincial emergency directory
            </a>
            . For an emergency, call{' '}
            <a href="tel:911" className="portal-link font-semibold">
              911
            </a>
            .
          </p>
        </div>
        <div id={`places-${slug}`} className="card p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-primary-950">
            Places and culture
          </h3>
          <ul className="mt-3 divide-y divide-gray-200">
            {guide.places.map(place => (
              <li key={place.name} className="py-4">
                <a
                  href={place.source}
                  className="portal-link inline-flex items-baseline gap-1 font-semibold"
                >
                  {place.name}{' '}
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                </a>
                <p className="mt-1 text-gray-700">{place.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-gray-700">
            Local celebration ·{' '}
            <a href={festivalSource} className="portal-link font-semibold">
              {guide.festival}
            </a>
          </p>
        </div>
      </div>
      <details
        id={`barangays-${slug}`}
        open={expanded}
        className="card group mt-4 px-5 pb-5 sm:px-7"
      >
        <summary className="relative flex cursor-pointer list-none flex-wrap items-baseline gap-x-3 pt-6 pr-9 pb-4 [&::-webkit-details-marker]:hidden">
          <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-primary-950 sm:text-3xl">
            Barangay directory
          </h3>
          <span className="text-gray-700">{barangays.length} barangays</span>
          <ChevronDown
            size={24}
            aria-hidden="true"
            className="absolute top-7 right-0 transition-transform duration-300 group-open:rotate-180"
          />
        </summary>
        <div className="details-body">
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <label
                htmlFor={`barangay-search-${slug}`}
                className="block text-sm font-semibold"
              >
                Search by barangay name or code
              </label>
              <input
                id={`barangay-search-${slug}`}
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value)}
                className="field mt-2"
              />
            </div>
            <div>
              <label
                htmlFor={`barangay-sort-${slug}`}
                className="block text-sm font-semibold"
              >
                Sort barangays
              </label>
              <select
                id={`barangay-sort-${slug}`}
                value={sortBy}
                onChange={event => setSortBy(event.target.value)}
                className="field mt-2"
              >
                <option value="name">Name · A to Z</option>
                <option value="population">Population · highest first</option>
              </select>
            </div>
          </div>
          <p role="status" className="mt-4 text-sm text-gray-700">
            {searchTerm
              ? `${matches.length} of ${barangays.length} barangays shown`
              : `${barangays.length} barangays`}
          </p>
          {matches.length > 0 ? (
            <div
              role="region"
              aria-label={`${name} barangay directory`}
              tabIndex={0}
              className="mt-3 max-h-96 sm:max-h-[34rem] overflow-auto border-b border-gray-300"
            >
              <table className="w-full text-left text-sm">
                <caption className="sr-only">
                  {name} barangays, their punong barangay, and 2024 census
                  populations
                </caption>
                <thead className="sticky top-0 z-10 bg-sand-100 text-primary-950">
                  <tr>
                    <th scope="col" className="px-2 py-2.5">
                      Barangay
                    </th>
                    <th scope="col" className="px-2 py-2.5">
                      Punong Barangay
                    </th>
                    <th scope="col" className="px-2 py-2.5">
                      PSGC code
                    </th>
                    <th scope="col" className="px-2 py-2.5 text-right">
                      2024 population
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {matches.map(([barangay, psgc, population]) => {
                    const open = openBarangay === psgc;
                    return (
                      <Fragment key={psgc}>
                        <tr className="transition-colors hover:bg-primary-50/60">
                          <th scope="row" className="px-2 py-2 font-medium">
                            <button
                              type="button"
                              aria-expanded={open}
                              onClick={() => toggleBarangay(psgc)}
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-sm text-left transition-colors hover:text-primary-700 hover:underline"
                            >
                              <ChevronRight
                                size={14}
                                aria-hidden="true"
                                className={`shrink-0 text-primary-700 transition-transform duration-200 ${
                                  open ? 'rotate-90' : ''
                                }`}
                              />
                              {barangay}
                            </button>
                          </th>
                          <td className="px-2 py-2">
                            {officials[psgc] ?? (
                              <span className="text-gray-500">
                                Not on record
                              </span>
                            )}
                          </td>
                          <td className="px-2 py-2 tabular-nums">{psgc}</td>
                          <td className="px-2 py-2 text-right tabular-nums">
                            {populationFormat.format(population)}
                          </td>
                        </tr>
                        {open && (
                          <tr>
                            <td
                              colSpan={4}
                              className="bg-sand-100 px-3 text-sm"
                            >
                              <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-200">
                                {councils ? (
                                  <CouncilPanel
                                    council={councils[code]?.[psgc]}
                                  />
                                ) : (
                                  <p className="py-2 text-gray-600">
                                    Loading council…
                                  </p>
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-3 text-sm text-gray-700">
              No barangay matches that name or code.
            </p>
          )}
          <p className="mt-4 text-sm text-gray-700">
            Census reference date is July 1, 2024.{' '}
            <a
              href={`https://psa.gov.ph/classification/psgc/barangays/${code}`}
              className="portal-link"
            >
              PSA barangay directory
            </a>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-700">
            Punong barangay names come from the{' '}
            <a href={barangayOfficialsSource} className="portal-link">
              DILG Barangay Officials Directory
            </a>{' '}
            (officials elected in 2023, now serving until the November 2028
            elections) and can change. For the full sanggunian — kagawads, SK
            chair, secretary, and treasurer — see the{' '}
            <a href={electedOfficialsDirectory} className="portal-link">
              DILG list of elected local officials
            </a>
            . Barangay hall phone numbers are not published — call the {name}{' '}
            municipal office and ask to be connected.
          </p>
        </div>
      </details>
    </section>
  );
}
