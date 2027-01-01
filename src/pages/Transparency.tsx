import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useParams } from 'react-router';
import { ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { Banner } from '@bettergov/kapwa/banner';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import PageHeader from '../components/ui/PageHeader';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { contactMailto } from '../data/navigation';
import DisclosureView from '../components/transparency/DisclosureView';
import FundProgress from '../components/transparency/FundProgress';
import FundTrackerView from '../components/transparency/FundTrackerView';
import NationalBudgetView from '../components/transparency/NationalBudgetView';
import { contentIcons } from '../lib/contentIcons';
import { toneFor } from '../lib/tones';
import {
  disclosureTopics,
  getFundTracker,
  transparencyIndex,
} from '../data/transparency';
import {
  formatMoney,
  formatPartialDate,
  fundTotals,
} from '../lib/transparencyFormat';

const SUGGEST_URL = `${contactMailto}?subject=Suggest%20a%20record`;
const topics = [...transparencyIndex.trackers, ...disclosureTopics];
const levelHeadings = {
  provincial: 'Provincial records',
  municipal: 'Municipal and barangay records',
  national: 'National records',
};
const levels = Object.keys(levelHeadings);
const levelOf = (topic: Topic) => topic.level ?? 'provincial';
const records = [...disclosureTopics].sort(
  (a, b) => levels.indexOf(levelOf(a)) - levels.indexOf(levelOf(b))
);

type Topic = (typeof topics)[number];

function TopicCard({ topic, tone }: { topic: Topic; tone: number }) {
  const Icon = contentIcons[topic.icon] ?? FileText;
  return (
    <Link
      to={`/transparency/${topic.slug}`}
      className="card card-hover group flex h-full flex-col p-5 sm:p-6"
    >
      <span
        className={`inline-flex size-12 items-center sm:size-14 justify-center rounded-2xl ${toneFor(tone)}`}
      >
        <Icon size={28} aria-hidden="true" />
      </span>
      <span className="mt-3 text-sm font-semibold text-primary-700 sm:mt-5">
        {levelHeadings[levelOf(topic)]}
      </span>
      <span className="text-2xl leading-tight font-bold text-primary-950 group-hover:underline">
        {topic.name}
      </span>
      <span className="mt-2 flex-1 text-base text-gray-700">
        {topic.description}
      </span>
      <span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary-700 max-sm:hidden">
        See the records
        <ArrowRight
          size={18}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}

function FeaturedTracker({ topic }: { topic: Topic }) {
  const tracker = getFundTracker(topic.slug);
  if (!tracker) return null;
  const totals = fundTotals(tracker);
  return (
    <article className="card grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
      <div>
        <h3 className="text-2xl leading-tight font-bold text-primary-950">
          {topic.name}
        </h3>
        <p className="mt-3 text-6xl leading-none font-extrabold tracking-tight text-primary-950 sm:text-7xl">
          {formatMoney(tracker.total, tracker.currency)}
        </p>
        <p className="mt-4 text-gray-700">{topic.description}</p>
      </div>
      <div className="flex flex-col justify-between gap-6">
        <FundProgress tracker={tracker} />
        <p className="rounded-2xl bg-sand-100 p-4 text-lg text-gray-800">
          Spent:{' '}
          <strong className="text-primary-950">
            {totals.spent
              ? formatMoney(totals.spent, tracker.currency)
              : 'No report'}
          </strong>
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            to={`/transparency/${topic.slug}`}
            className="btn btn-primary min-h-12"
          >
            Follow this fund
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <span className="text-sm text-gray-600">
            Updated {formatPartialDate(tracker.lastUpdated)}
          </span>
        </div>
      </div>
    </article>
  );
}

function TransparencyNavigation() {
  const nav = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  // On phones the tabs scroll sideways; bring the current one into view.
  useEffect(() => {
    const current = nav.current?.querySelector('[aria-current="page"]');
    if (!nav.current || !current) return;
    nav.current.scrollLeft +=
      current.getBoundingClientRect().left -
      nav.current.getBoundingClientRect().left;
  }, [pathname]);

  const items = [
    { label: 'Overview', href: '/transparency' },
    ...topics.map(topic => ({
      label: topic.name,
      href: `/transparency/${topic.slug}`,
    })),
  ];

  return (
    <div className="bg-white pb-2">
      <nav
        ref={nav}
        aria-label="Transparency navigation"
        className="portal-container scroll-row flex gap-2"
      >
        {items.map(({ label, href }) => (
          <NavLink
            key={href}
            to={href}
            end
            className={({ isActive }) =>
              `inline-flex min-h-11 shrink-0 items-center rounded-xl px-4 text-sm font-semibold transition-colors duration-150 focus-visible:-outline-offset-2 ${isActive ? 'bg-primary-700 text-white' : 'text-gray-700 hover:bg-primary-50 hover:text-primary-900'}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

function TransparencyHub() {
  return (
    <>
      <SEO
        title="Transparency"
        description="Explore Marinduque's public funds, budgets, procurement, infrastructure projects, and audit reports."
        keywords="Marinduque transparency, Marcopper settlement, budget, procurement, infrastructure, audit"
      />
      <TransparencyNavigation />
      <PageHeader
        title="Transparency portal"
        description="Follow public money in Marinduque. Browse fund trackers and selected records on local finances, contracts, infrastructure, and audits."
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Transparency' },
        ]}
      />
      <Section>
        <h2 className="section-title">Where the money is now</h2>
        <div className="mt-6 space-y-4 sm:mt-8">
          {transparencyIndex.trackers.map(topic => (
            <FeaturedTracker key={topic.slug} topic={topic} />
          ))}
        </div>
      </Section>
      <Section className="pt-0 md:pt-0">
        <h2 className="section-title">Explore public records</h2>
        <ul className="mt-6 grid gap-4 sm:mt-8 md:grid-cols-2 lg:grid-cols-3">
          {records.map((topic, index) => (
            <li key={topic.slug}>
              <TopicCard topic={topic} tone={index} />
            </li>
          ))}
        </ul>
      </Section>
      <section
        aria-labelledby="official-sources-heading"
        className="px-2 sm:px-4"
      >
        <div className="rounded-3xl bg-primary-800 py-12 text-white sm:py-16">
          <div className="portal-container">
            <h2
              id="official-sources-heading"
              className="section-title text-white"
            >
              Official sources
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {transparencyIndex.officialSources.map(s => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full rounded-2xl bg-white/10 p-5 transition-colors duration-200 hover:bg-white/20 focus-visible:outline-white"
                  >
                    <span className="flex items-start justify-between gap-4 text-lg leading-snug font-bold group-hover:underline">
                      {s.name}
                      <ExternalLink
                        className="mt-1 size-4 shrink-0"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 block text-base text-white/90">
                      {s.description}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Section>
        <h2 className="section-title">Request or share a record</h2>
        <p className="mt-4 mb-6 max-w-3xl text-gray-700">
          For a local record, contact the office that holds it with the document
          name, year, and project or reference number if available. If you have
          a public document that belongs here, share the source link with us.
        </p>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <a
            href="https://marinduque.gov.ph/contact-us/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Provincial office contacts
            <ExternalLink size={15} aria-hidden="true" />
          </a>
          <a href={SUGGEST_URL} className="btn btn-secondary">
            Suggest a record by email
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </Section>
    </>
  );
}

export default function Transparency() {
  const { slug } = useParams();
  if (!slug) return <TransparencyHub />;

  const topic = disclosureTopics.find(topic => topic.slug === slug);
  if (topic?.slug === 'national-budget') {
    return (
      <>
        <SEO title={topic.name} description={topic.description} />
        <TransparencyNavigation />
        <PageHeader
          title={topic.name}
          description={topic.description}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Transparency', href: '/transparency' },
            { label: topic.name },
          ]}
        />
        <NationalBudgetView />
      </>
    );
  }
  if (topic) {
    return (
      <>
        <SEO title={topic.name} description={topic.description} />
        <TransparencyNavigation />
        <PageHeader
          title={topic.name}
          description={topic.description}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Transparency', href: '/transparency' },
            { label: topic.name },
          ]}
        />
        <DisclosureView topic={topic} />
      </>
    );
  }

  const tracker = getFundTracker(slug);
  if (!tracker) {
    return (
      <Section className="p-3 mb-12">
        <Breadcrumbs className="mb-8" />
        <Banner
          type="error"
          title="Transparency page not found"
          description="Browse the Transparency portal for available records and trackers."
          icon
        />
      </Section>
    );
  }

  return (
    <>
      <SEO
        title={tracker.title}
        description={tracker.summary}
        keywords={`Marinduque transparency, ${tracker.title}, public funds, local government`}
      />
      <TransparencyNavigation />
      <PageHeader
        title={tracker.title}
        description={`Where the money is, where it is going, and what is still not public. Last updated ${formatPartialDate(tracker.lastUpdated)}.`}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Transparency', href: '/transparency' },
          { label: tracker.title },
        ]}
      />
      <FundTrackerView slug={slug} tracker={tracker} />
    </>
  );
}
