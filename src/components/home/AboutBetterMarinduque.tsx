import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import {
  contactEmail,
  contactMailto,
  placeFormUrl,
  contributorsUrl,
  repoUrl,
} from '../../data/navigation';
import { provincialWebsite } from '../../data/province';
import SEO from '../SEO';
import PageHeader from '../ui/PageHeader';

const portalLinks = [
  {
    label: 'Service guides',
    to: '/services',
    description: 'Find out what to bring and which office to contact.',
  },
  {
    label: 'Transparency',
    to: '/transparency',
    description: 'Follow public funds and read the records behind the figures.',
  },
  {
    label: 'Government directory',
    to: '/government',
    description: 'Find provincial departments and elected officials.',
  },
  {
    label: 'Municipalities',
    to: '/municipalities',
    description: 'Explore Marinduque’s six towns.',
  },
];

export default function AboutBetterMarinduque() {
  return (
    <div lang="en">
      <SEO
        title="About"
        description="Learn how BetterMarinduque organizes public information, where its data comes from, and how to contribute."
      />
      <PageHeader
        eyebrow="For the people of Marinduque"
        title="About BetterMarinduque"
        description="BetterMarinduque is a community-run civic information portal independent of the provincial and municipal governments. It helps residents find public services, look up local offices, explore their municipalities, and follow public spending."
        breadcrumbItems={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />
      <div className="portal-container py-16 sm:py-24">
        <section className="grid gap-5 border-t border-gray-300 py-10 first:border-t-0 first:pt-0 last:pb-0 sm:py-14 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <h2 className="text-3xl leading-tight font-bold text-primary-950">
            BetterGov.ph and BetterLGU
          </h2>
          <div>
            <p className="max-w-3xl leading-relaxed text-gray-800">
              The BetterLGU directory by BetterGov.ph connects people with
              community-run portals across the Philippines. BetterMarinduque
              shares that goal by making public information easier to find and
              check for people in Marinduque.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
              <a
                href="https://bettergov.ph/"
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                BetterGov.ph <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href="https://lgu.bettergov.ph/"
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                BetterLGU directory{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="grid gap-5 border-t border-gray-300 py-10 first:border-t-0 first:pt-0 last:pb-0 sm:py-14 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <h2 className="text-3xl leading-tight font-bold text-primary-950">
            Role of the portal
          </h2>
          <div>
            <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
              <div>
                <h3 className="text-2xl font-bold text-primary-950">
                  What we do
                </h3>
                <p className="mt-2 leading-relaxed text-gray-800">
                  We organize public information into service guides,
                  directories, maps, population figures, and public spending
                  records. We link to source material so you can check what the
                  figures cover and see where records are missing.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary-950">
                  Our limits
                </h3>
                <p className="mt-2 leading-relaxed text-gray-800">
                  Government offices are responsible for issuing official
                  records and handling applications, payments, complaints, and
                  emergencies. Contact the responsible office directly for those
                  requests and confirm current requirements, fees, and office
                  hours with them.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 border-t border-gray-300 py-10 first:border-t-0 first:pt-0 last:pb-0 sm:py-14 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <h2 className="text-3xl leading-tight font-bold text-primary-950">
            Where the information comes from
          </h2>
          <div>
            <p className="max-w-3xl leading-relaxed text-gray-800">
              We use provincial and national government publications for office
              and service information, Philippine Statistics Authority releases
              for population figures, and public documents and news reports for
              transparency coverage.
            </p>
            <p className="mt-5 max-w-3xl leading-relaxed text-gray-800">
              Selected national budget and infrastructure records come through
              BetterGov.ph, which brings together data from sources such as the
              Department of Budget and Management, the House of Representatives,
              and the Department of Public Works and Highways. The Transparency
              Portal links each record to its source and identifies the budget
              stage or type of amount shown.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
              <Link
                to="/transparency"
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                Explore the data and sources{' '}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href="https://data.bettergov.ph/"
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                BetterGov.ph Open Data{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={provincialWebsite}
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                Official Marinduque website{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="grid gap-5 border-t border-gray-300 py-10 first:border-t-0 first:pt-0 last:pb-0 sm:py-14 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <h2 className="text-3xl leading-tight font-bold text-primary-950">
            Take part
          </h2>
          <div>
            <p className="max-w-3xl leading-relaxed text-gray-800">
              Help improve the portal by reporting outdated information,
              suggesting reliable sources, improving explanations, or
              contributing code. For corrections, include the page link and a
              supporting source if you have one. Email us for website feedback,
              or contribute directly on GitHub.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
              <a
                href={placeFormUrl}
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                Submit a place for the map{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={contactMailto}
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                {contactEmail} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={`${contactMailto}?subject=Correction`}
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                Report a correction{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={repoUrl}
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                Source code on GitHub{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={contributorsUrl}
                className="portal-link inline-flex min-h-11 items-center gap-1"
              >
                Contributors <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="grid gap-5 border-t border-gray-300 py-10 first:border-t-0 first:pt-0 last:pb-0 sm:py-14 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <h2 className="text-3xl leading-tight font-bold text-primary-950">
            Explore the portal
          </h2>
          <div>
            <ul className="border-b border-gray-300">
              {portalLinks.map(({ label, to, description }) => (
                <li key={to} className="border-t border-gray-300">
                  <Link
                    to={to}
                    className="group flex items-center justify-between gap-6 py-6"
                  >
                    <span>
                      <span className="block font-display text-2xl font-bold text-primary-950 underline-offset-4 group-hover:underline">
                        {label}
                      </span>
                      <span className="mt-1 block leading-relaxed text-gray-700">
                        {description}
                      </span>
                    </span>
                    <ArrowRight
                      size={24}
                      className="shrink-0 text-primary-700"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
