import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ExternalLink,
  FileText,
  HeartPulse,
  Home,
  MapPin,
  Phone,
  TriangleAlert,
  Users,
} from 'lucide-react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import OfficialCard from '../components/government/OfficialCard';
import IslandMap from '../components/home/IslandMap';
import MunicipalityGuide from '../components/home/MunicipalityGuide';
import { municipalities } from '../data/municipalities';
import { municipalityProfiles } from '../data/municipalityProfiles';
import { municipalBarangays } from '../data/municipalBarangays';
import {
  municipalityGuides,
  electedOfficialsDirectory,
  localGovernmentDirectory,
} from '../data/municipalityGuides';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SEO from '../components/SEO';
import MunicipalityPhoto, {
  MunicipalityPhotoCredit,
} from '../components/brand/MunicipalityPhoto';
import { municipalWebsites } from '../data/municipalityMedia';
import {
  populationSource,
  provincialWebsite,
  provincePSGC,
} from '../data/province';
import { telHref } from '../data/hotlines';
import { toneFor } from '../lib/tones';

const services = [
  {
    title: 'Business and permits',
    description:
      'Start with the municipal business permits office for local business permit questions.',
    to: '/services?category=business',
    Icon: FileText,
  },
  {
    title: 'Health services',
    description:
      'Ask the Rural Health Unit or Municipal Health Office about local consultations and health programs.',
    to: '/services?category=health-services',
    Icon: HeartPulse,
  },
  {
    title: 'Social welfare',
    description:
      'Ask the municipal social welfare office about assistance, eligibility, and supporting documents.',
    to: '/services?category=social-welfare',
    Icon: Users,
  },
  {
    title: 'Building and land use',
    description:
      'Ask the municipal engineering or planning office which permits and clearances apply.',
    to: '/services?category=housing-land-use',
    Icon: Home,
  },
];

function SectionHeading({
  id,
  eyebrow,
  children,
}: {
  id: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-6">
      {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
      <h2 id={id} className="section-title">
        {children}
      </h2>
    </div>
  );
}

export default function MunicipalityPage() {
  const { slug } = useParams();
  const town = municipalities.find(item => item.slug === slug);
  if (!town) return <Navigate to="/municipalities" replace />;
  return <TownContent key={town.slug} town={town} />;
}

function TownContent({ town }: { town: (typeof municipalities)[number] }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const nav = useRef<HTMLElement>(null);

  const profile = municipalityProfiles[town.slug];
  const guide = municipalityGuides[town.slug];
  const website = municipalWebsites[town.slug];
  const largestBarangays = [...municipalBarangays[town.code]]
    .sort((a, b) => b[2] - a[2])
    .slice(0, 3);
  const sections = [
    { id: `overview-${town.slug}`, label: 'Overview' },
    { id: `government-${town.slug}`, label: 'Local government' },
    { id: `services-${town.slug}`, label: 'Services and offices' },
    { id: `visit-${town.slug}`, label: 'Getting there' },
    { id: `town-guide-${town.slug}`, label: 'Contacts and places' },
    { id: `barangays-${town.slug}`, label: 'Barangay directory' },
    { id: `online-${town.slug}`, label: 'Websites' },
    { id: `sources-${town.slug}`, label: 'Sources' },
  ];
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(`${town.name}, Marinduque, Philippines`);
  const density = Math.round(
    Number(town.population.replace(/,/g, '')) / town.area
  );

  const [activeSection, setActiveSection] = useState(sections[0].id);
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the current section visible in the row, which scrolls on phones.
  useEffect(() => {
    const row = nav.current;
    const current = row?.querySelector('[aria-current]');
    if (!row || !current) return;
    row.scrollLeft +=
      current.getBoundingClientRect().left -
      row.getBoundingClientRect().left -
      24;
  }, [activeSection]);

  const facts = [
    { label: '2024 population', value: town.population },
    { label: 'Barangays', value: town.barangays },
    { label: 'Land area', value: `${town.area.toFixed(2)} km²` },
    { label: 'Income class', value: town.incomeClass },
    { label: 'Board district', value: profile.boardDistrict },
  ];

  return (
    <div lang={i18n.resolvedLanguage}>
      <SEO title={town.name} description={town.description} />
      <header className="portal-container pt-6 sm:pt-8">
        <Breadcrumbs
          items={[
            { label: t('navbar.home'), href: '/' },
            { label: t('navbar.municipalities'), href: '/municipalities' },
            { label: town.name },
          ]}
        />
      </header>
      <div className="mt-4 px-2 sm:px-4">
        <div className="relative isolate h-[clamp(24rem,64vh,38rem)] overflow-hidden rounded-3xl bg-primary-900 text-white">
          <MunicipalityPhoto
            key={town.slug}
            slug={town.slug}
            priority
            slideshow
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary-950/90 via-primary-950/50 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0">
            <div className="portal-container hero-rise pb-16 md:pb-20">
              <p className="text-lg font-semibold text-accent-300">
                {town.slug === 'boac' ? 'Provincial capital' : 'Municipality'} ·
                Marinduque
              </p>
              <h1 className="text-[clamp(3.25rem,10vw,7rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
                {town.name}
              </h1>
              {town.slug !== 'boac' && (
                <p
                  lang="en"
                  className="mt-4 max-w-xl text-xl leading-snug font-semibold"
                >
                  {town.tagline}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="portal-container">
        <p className="mt-2 text-xs leading-relaxed text-gray-600">
          <MunicipalityPhotoCredit slug={town.slug} slideshow />
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {facts.map(fact => (
            <div
              key={fact.label}
              className="card p-4 max-sm:last:col-span-2 sm:p-5"
            >
              <dt className="text-sm text-gray-700">{fact.label}</dt>
              <dd className="text-2xl font-extrabold tracking-tight text-primary-950 sm:text-3xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 grid items-center gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <p
            lang="en"
            className="max-w-2xl text-xl leading-relaxed text-gray-900"
          >
            {town.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={telHref(guide.municipalOffice)}
              className="btn btn-primary min-h-13"
            >
              <Phone size={18} aria-hidden="true" />
              Municipal hall ·{' '}
              <span className="whitespace-nowrap">{guide.municipalOffice}</span>
            </a>
            <a href={mapsUrl} className="btn btn-secondary min-h-13">
              <MapPin size={18} aria-hidden="true" />
              Google Maps
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div>
        <div className="sticky top-16 z-20 mt-8 bg-white/95 py-2 shadow-xs">
          <nav
            ref={nav}
            lang="en"
            aria-label={`${town.name} page sections`}
            className="portal-container scroll-row flex gap-1"
          >
            {sections.map(section => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={activeSection === section.id ? 'true' : undefined}
                className={`inline-flex min-h-11 shrink-0 items-center rounded-xl px-4 text-sm font-semibold transition-colors duration-150 focus-visible:-outline-offset-2 ${
                  activeSection === section.id
                    ? 'bg-primary-700 text-white'
                    : 'text-gray-700 hover:bg-primary-50 hover:text-primary-900'
                }`}
              >
                {section.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="portal-container py-10 sm:py-14">
          <div
            lang="en"
            className="min-w-0 space-y-11 sm:space-y-20 [&_[id]]:scroll-mt-36!"
          >
            <section
              id={`overview-${town.slug}`}
              aria-labelledby="overview-heading"
            >
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div>
                  <SectionHeading id="overview-heading" eyebrow="Overview">
                    About {town.name}
                  </SectionHeading>
                  <div className="max-w-prose space-y-4 text-lg leading-relaxed text-gray-700">
                    {profile.introduction.map(paragraph => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <ul
                    aria-label="Town highlights"
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {profile.highlights.map(highlight => (
                      <li key={highlight} className="chip px-3 py-1">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <figure className="rounded-3xl bg-linear-to-br from-primary-800 to-primary-950 p-5 text-white sm:p-8">
                  <IslandMap
                    selected={town.slug}
                    onSelect={slug => void navigate(`/municipalities/${slug}`)}
                  />
                  <figcaption className="mt-3 text-center text-sm">
                    <strong>{town.name} in Marinduque</strong> · About{' '}
                    {density.toLocaleString('en-PH')} people per km²
                  </figcaption>
                </figure>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-primary-950">
                  Largest barangays by population
                </h3>
                <ol className="mt-4 grid gap-3 sm:grid-cols-3">
                  {largestBarangays.map(([name, code, population], index) => (
                    <li key={code} className="card flex items-center gap-4 p-4">
                      <span
                        className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full text-xl font-extrabold ${toneFor(index)}`}
                      >
                        {index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-lg font-bold text-primary-950">
                          {name}
                        </span>
                        <span className="block text-sm tabular-nums text-gray-600">
                          {population.toLocaleString('en-PH')} residents
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <a
                    href={`#barangays-${town.slug}`}
                    className="portal-link inline-flex min-h-10 items-center gap-1.5 font-semibold"
                  >
                    Browse all {town.barangays} barangays
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                  <span className="text-xs text-gray-600">
                    Population as of July 1, 2024 ·{' '}
                    <a href={populationSource} className="portal-link">
                      PSA
                    </a>{' '}
                    ·{' '}
                    <a
                      href={`${provincialWebsite}/municipal/`}
                      className="portal-link"
                    >
                      Provincial profiles
                    </a>
                  </span>
                </div>
              </div>
            </section>
            <section
              id={`government-${town.slug}`}
              aria-labelledby="government-heading"
            >
              <SectionHeading id="government-heading" eyebrow="2025–2028 term">
                Local government
              </SectionHeading>
              <div className="grid gap-4 md:grid-cols-3">
                <OfficialCard
                  large
                  heading="h3"
                  role="Mayor"
                  prefix="Hon."
                  name={town.mayor}
                />
                <OfficialCard
                  large
                  heading="h3"
                  tone={1}
                  role="Vice mayor"
                  prefix="Hon."
                  name={town.viceMayor}
                />
                <div className="card flex flex-col p-6">
                  <span
                    className={`inline-flex size-18 items-center justify-center rounded-full ${toneFor(2)}`}
                  >
                    <Building2 size={30} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-2xl leading-tight font-bold text-primary-950">
                    {town.name} Municipal Government
                  </h3>
                  {profile.municipalHall && (
                    <p className="mt-1 text-base text-gray-700">
                      {profile.municipalHall}
                    </p>
                  )}
                  <a
                    href={telHref(guide.municipalOffice)}
                    className="btn btn-primary mt-4 self-start"
                  >
                    <Phone size={17} aria-hidden="true" />
                    {guide.municipalOffice}
                  </a>
                  <p className="mt-2 text-sm text-gray-600">
                    Directory number. Verify before relying on it.
                  </p>
                </div>
              </div>
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600">
                <span>
                  PSGC{' '}
                  <span className="font-mono font-semibold text-gray-900">
                    {town.code}
                  </span>
                </span>
                <a
                  href={electedOfficialsDirectory}
                  className="portal-link inline-flex min-h-10 items-center gap-1"
                >
                  DILG elected officials directory
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </p>
            </section>
            <section
              id={`services-${town.slug}`}
              aria-labelledby="services-heading"
            >
              <SectionHeading id="services-heading" eyebrow="Where to go">
                Services and offices
              </SectionHeading>
              <p className="mb-6 max-w-prose text-gray-700">
                General guidance for Philippine municipal services. Confirm
                current requirements, fees, and office hours with {town.name}{' '}
                Municipal Hall or the office concerned.
              </p>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {services.map(({ title, description, to, Icon }, index) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="card card-hover group grid h-full grid-cols-[auto_1fr] content-start gap-x-4 p-4 sm:flex sm:flex-col sm:p-5"
                    >
                      <span
                        className={`row-span-2 inline-flex size-12 items-center justify-center rounded-2xl sm:size-14 ${toneFor(index)}`}
                      >
                        <Icon size={28} aria-hidden="true" />
                      </span>
                      <span className="text-xl leading-tight font-bold text-primary-950 sm:mt-4">
                        {title}
                      </span>
                      <span className="mt-1 flex-1 text-base text-gray-700 sm:mt-2">
                        {description}
                      </span>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline max-sm:hidden">
                        Read service guides
                        <ArrowRight
                          size={16}
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-3xl bg-sand-100 p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-primary-950">
                  At the barangay hall
                </h3>
                <p className="mt-2 max-w-prose text-gray-700">
                  Your barangay is the first stop for everyday documents and
                  community concerns. Ask the barangay secretary or the punong
                  barangay about:
                </p>
                <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 text-gray-700">
                  {[
                    'Barangay clearance or business clearance endorsement',
                    'Certificate of residency or certificate of indigency',
                    'Blotter entries and community mediation (Katarungang Pambarangay)',
                  ].map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  href={`#barangays-${town.slug}`}
                  className="portal-link mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold"
                >
                  Find your barangay in the {town.name} directory
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </section>
            <section id={`visit-${town.slug}`} aria-labelledby="visit-heading">
              <SectionHeading id="visit-heading" eyebrow="Plan a visit">
                Getting there and planning
              </SectionHeading>
              <p className="max-w-prose text-lg leading-relaxed text-gray-700">
                {profile.access}
              </p>
              <div className="mt-6 flex max-w-3xl gap-3 rounded-2xl bg-accent-50 p-5">
                <TriangleAlert
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-accent-700"
                />
                <div>
                  <h3 className="font-bold text-gray-900">Before you visit</h3>
                  <p className="mt-1 text-gray-700">{profile.visitorNote}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={mapsUrl} className="btn btn-primary">
                  <MapPin size={16} aria-hidden="true" />
                  Open {town.name} on Google Maps
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <Link to="/visit" className="btn btn-secondary">
                  Getting to Marinduque
                </Link>
              </div>
            </section>
            <MunicipalityGuide
              key={town.slug}
              name={town.name}
              slug={town.slug}
              code={town.code}
              sectionId={`town-guide-${town.slug}`}
              expanded
            />
            <section
              id={`online-${town.slug}`}
              aria-labelledby="online-heading"
            >
              <SectionHeading id="online-heading" eyebrow="Online">
                Websites and government directories
              </SectionHeading>
              <ul className="grid gap-4 sm:grid-cols-2">
                {website && (
                  <li className="card p-5">
                    <a
                      href={website.url}
                      className="inline-flex min-h-10 items-center gap-2 font-semibold text-primary-800 hover:underline"
                    >
                      {town.name} · {website.label}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    {website.note && (
                      <p className="text-sm text-gray-700">{website.note}</p>
                    )}
                    <a
                      href={website.sourceUrl}
                      className="portal-link mt-2 inline-block text-xs"
                    >
                      Website listing source
                    </a>
                  </li>
                )}
                {[
                  {
                    href: localGovernmentDirectory,
                    title: 'DILG local government directory',
                    body: 'Published municipal office phone numbers and email addresses.',
                  },
                  {
                    href: `${provincialWebsite}/municipal/`,
                    title: 'Provincial municipality profiles',
                    body: 'Municipal information from the Province of Marinduque.',
                  },
                  {
                    href: `https://psa.gov.ph/classification/psgc/barangays/${town.code}`,
                    title: `PSA · ${town.name}`,
                    body: 'Official barangay names and geographic codes.',
                  },
                ].map(({ href, title, body }) => (
                  <li key={href} className="card p-5">
                    <a
                      href={href}
                      className="inline-flex min-h-10 items-center gap-2 font-semibold text-primary-800 hover:underline"
                    >
                      {title}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    <p className="text-sm text-gray-700">{body}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section
              id={`sources-${town.slug}`}
              aria-labelledby="sources-heading"
            >
              <h2
                id="sources-heading"
                className="font-display text-2xl font-bold tracking-[-0.025em] text-primary-950"
              >
                Sources and references
              </h2>
              <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                {[
                  {
                    href: populationSource,
                    label: 'PSA · 2024 population counts',
                  },
                  {
                    href: `https://psa.gov.ph/classification/psgc/barangays/${town.code}`,
                    label: `PSA · ${town.name} barangay directory`,
                  },
                  {
                    href: provincePSGC,
                    label: 'PSA · Marinduque province profile',
                  },
                  {
                    href: localGovernmentDirectory,
                    label: 'DILG MIMAROPA · local government contacts',
                  },
                  {
                    href: `${provincialWebsite}/places-of-interest-and-contact-persons/`,
                    label: 'Provincial tourism · places of interest',
                  },
                ].map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} className="portal-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-gray-600">
                Map boundaries: NAMRIA and PSA via OCHA COD-AB, simplified by{' '}
                <a
                  href="https://github.com/faeldon/philippines-json-maps"
                  className="portal-link"
                >
                  Philippines JSON Maps
                </a>{' '}
                ·{' '}
                <a
                  href="https://creativecommons.org/licenses/by/3.0/igo/"
                  className="portal-link"
                >
                  CC BY 3.0 IGO
                </a>
                . For general reference.
              </p>
            </section>
            <nav aria-label="Other municipalities">
              <h2 className="section-title">Explore other municipalities</h2>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
                {municipalities
                  .filter(item => item.slug !== town.slug)
                  .map(item => (
                    <li key={item.slug}>
                      <Link
                        to={`/municipalities/${item.slug}`}
                        className="group block rounded-xl"
                      >
                        <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-primary-900">
                          <span className="absolute inset-0">
                            <MunicipalityPhoto slug={item.slug} />
                          </span>
                        </span>
                        <span className="mt-2 flex items-center gap-1.5 font-display text-lg font-bold text-primary-950 group-hover:underline">
                          {item.name}
                          <ArrowRight size={16} aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
