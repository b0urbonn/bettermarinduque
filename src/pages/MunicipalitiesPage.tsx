import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { municipalities } from '../data/municipalities';
import { provinceFacts } from '../data/province';
import PageHeader from '../components/ui/PageHeader';
import SEO from '../components/SEO';
import TownMap from '../components/brand/TownMap';
import SubmitPlace from '../components/home/SubmitPlace';
import MunicipalityPhoto, {
  MunicipalityPhotoCredit,
} from '../components/brand/MunicipalityPhoto';
import { municipalWebsites } from '../data/municipalityMedia';
import { localGovernmentDirectory } from '../data/municipalityGuides';

export default function MunicipalitiesPage() {
  const { t, i18n } = useTranslation();
  const title = t('towns.pageTitle');
  const description = t('towns.pageDescription');

  return (
    <div lang={i18n.resolvedLanguage}>
      <SEO title={title} description={description} />
      <PageHeader
        eyebrow={t('towns.eyebrow', 'Six towns')}
        title={title}
        description={description}
        breadcrumbItems={[
          { label: t('navbar.home'), href: '/' },
          { label: title },
        ]}
      />
      <div className="portal-container">
        <dl className="card relative z-10 mt-4 grid grid-cols-2 gap-x-6 gap-y-5 p-5 sm:grid-cols-4 sm:p-7 md:-mt-10">
          {[
            {
              label: t('hero.stats.population'),
              value: provinceFacts.population,
            },
            {
              label: t('hero.stats.municipalities'),
              value: provinceFacts.municipalities,
            },
            {
              label: t('hero.stats.barangays'),
              value: provinceFacts.barangays,
            },
            {
              label: t('towns.area', 'Land area'),
              value: `${provinceFacts.area} km²`,
            },
          ].map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm text-gray-600">{label}</dt>
              <dd className="text-3xl font-extrabold tracking-tight text-primary-950">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <ul className="portal-container grid gap-5 py-10 sm:py-14 md:grid-cols-2 lg:grid-cols-3">
        {municipalities.map(town => (
          <li
            key={town.slug}
            className="card card-hover flex flex-col overflow-hidden"
          >
            <Link
              to={`/municipalities/${town.slug}`}
              className="group flex flex-1 flex-col focus-visible:-outline-offset-4"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-primary-900">
                <div className="absolute inset-0 transition-transform duration-700 motion-safe:group-hover:scale-103">
                  <MunicipalityPhoto slug={town.slug} />
                </div>
              </div>
              <div className="flex items-start justify-between gap-4 px-5 pt-5">
                <div>
                  <p className="eyebrow">
                    {t(
                      town.slug === 'boac'
                        ? 'towns.capital'
                        : 'towns.municipality'
                    )}
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-primary-950 group-hover:underline">
                    {town.name}
                  </h2>
                </div>
                <TownMap
                  code={town.code}
                  name={town.name}
                  className="size-16"
                />
              </div>
              {town.slug !== 'boac' && (
                <p
                  lang="en"
                  className="mt-2 px-5 font-semibold text-primary-800"
                >
                  {town.tagline}
                </p>
              )}
              <p lang="en" className="mt-1 flex-1 px-5 text-base text-gray-700">
                {town.description}
              </p>
              <dl className="mx-5 mt-4 flex flex-wrap justify-between gap-x-4 gap-y-2 rounded-xl bg-sand-100 p-3">
                {[
                  {
                    label: t('hero.stats.population'),
                    value: town.population,
                  },
                  { label: t('hero.stats.barangays'), value: town.barangays },
                  { label: 'km²', value: town.area.toFixed(2) },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-sm text-gray-600">{label}</dt>
                    <dd className="text-lg font-extrabold text-primary-950">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <span className="btn btn-primary mx-5 mt-4">
                {t('towns.openGuide')}
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </Link>
            <a
              href={
                municipalWebsites[town.slug]?.url ?? localGovernmentDirectory
              }
              className="portal-link mx-5 mt-2 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold"
            >
              {municipalWebsites[town.slug]?.label ?? 'Government directory'}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <p className="px-5 pb-5 text-xs leading-relaxed text-gray-600">
              <MunicipalityPhotoCredit slug={town.slug} />
            </p>
          </li>
        ))}
      </ul>
      <div className="portal-container pb-8">
        <SubmitPlace />
      </div>
      <p
        lang="en"
        className="portal-container pb-12 text-xs leading-relaxed text-gray-600"
      >
        Population from the PSA 2024 Census (July 1, 2024). Each map highlights
        the town within Marinduque. Simplified boundaries from NAMRIA and PSA
        via OCHA COD-AB, prepared by{' '}
        <a
          href="https://github.com/faeldon/philippines-json-maps"
          className="portal-link"
        >
          Philippines JSON Maps
        </a>
        {' · '}
        <a
          href="https://creativecommons.org/licenses/by/3.0/igo/"
          className="portal-link"
        >
          CC BY 3.0 IGO
        </a>
        .
      </p>
    </div>
  );
}
