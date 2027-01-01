import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHeader from '../components/ui/PageHeader';
import {
  betterGovProjects,
  nearbyPortals,
  toolGroups,
} from '../data/betterGov';

const directory = 'https://lgu.bettergov.ph/';

export default function Tools() {
  const { t } = useTranslation();

  return (
    <div lang="en">
      <SEO
        title="BetterGov.ph tools"
        description="Free civic tools from BetterGov.ph: check scams, see flood hazards, follow the national budget, and look up laws and public records."
      />
      <PageHeader
        title="BetterGov.ph tools"
        description="Free websites from BetterGov.ph volunteers and partners that help you stay safe, follow public money, and look up laws."
        breadcrumbItems={[
          { label: t('navbar.home'), href: '/' },
          { label: 'BetterGov.ph tools' },
        ]}
      />
      <div className="portal-container space-y-16 py-14 sm:space-y-20 sm:py-20">
        {toolGroups.map(({ title, tools }) => (
          <section key={title} aria-label={title}>
            <h2 className="section-title">{title}</h2>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tools.map(({ name, url, description }) => (
                <li key={url}>
                  <a
                    href={url}
                    className="card card-hover group flex h-full flex-col p-6"
                  >
                    <span className="flex items-start justify-between gap-3 text-xl font-bold text-primary-950">
                      {name}
                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-primary-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                    <span className="mt-2 text-gray-700">{description}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section aria-labelledby="nearby-heading">
          <h2 id="nearby-heading" className="section-title">
            Portals near Marinduque
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-gray-700">
            Volunteers run similar sites for other places in MIMAROPA.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {nearbyPortals.map(({ name, url }) => (
              <li key={url}>
                <a href={url} className="btn btn-secondary">
                  {name}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <a href={directory} className="btn btn-primary">
                All BetterLGU portals
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </section>
        <p className="max-w-3xl text-gray-700">
          These sites are run separately from BetterMarinduque, so check their
          pages for sources and limits. See the{' '}
          <a href={betterGovProjects} className="portal-link">
            full list of BetterGov.ph projects
          </a>
          .
        </p>
      </div>
    </div>
  );
}
