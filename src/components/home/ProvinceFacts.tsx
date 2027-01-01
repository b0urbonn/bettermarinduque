import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  populationSource,
  provinceFacts,
  provincePSGC,
  socioEconomicProfile,
} from '../../data/province';

const facts = [
  {
    key: 'area',
    value: `${provinceFacts.area} km²`,
    label: 'Land area',
    note: 'An island province near the geographic center of the archipelago',
  },
  {
    key: 'peak',
    value: `${provinceFacts.highestElevation} m`,
    label: 'Mount Malindig',
    note: 'The highest point, a potentially active stratovolcano in Buenavista',
  },
  {
    key: 'founded',
    value: '1921',
    label: 'Founded as a province',
    note: 'Separated from Tayabas; founding day is celebrated every February 21',
  },
];

export default function ProvinceFacts() {
  const { t, i18n } = useTranslation();

  return (
    <section
      aria-labelledby="province-facts"
      lang={i18n.resolvedLanguage}
      className="portal-container py-16 sm:py-24"
    >
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow">{t('hero.factsEyebrow', 'The province')}</p>
          <h2 id="province-facts" className="section-title mt-2">
            {t('hero.aboutProvince')}
          </h2>
        </div>
        <div>
          <p lang="en" className="text-lg leading-relaxed text-gray-800">
            Marinduque is a heart-shaped island province in the MIMAROPA region,
            between Tayabas Bay and the Sibuyan Sea. Its six towns share a
            Tagalog dialect noted for archaic features, an economy built on
            coconut, rice, fishing, and handicrafts, and the Holy Week Moryonan
            that draws visitors every year.
          </p>
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <a
              href={populationSource}
              className="portal-link inline-flex min-h-11 items-center"
            >
              {t('hero.censusSource')}
            </a>
            <a
              href={provincePSGC}
              className="portal-link inline-flex min-h-11 items-center"
            >
              {t('hero.psgcSource')}
            </a>
            <a
              href={socioEconomicProfile}
              className="portal-link inline-flex min-h-11 items-center gap-1"
            >
              Socio-economic profile
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
      <dl lang="en" className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
        {facts.map(({ key, value, label, note }) => (
          <div
            key={key}
            className="flex flex-col border-t-2 border-primary-950 pt-5"
          >
            <dt className="font-semibold text-gray-800">{label}</dt>
            <dd className="mt-2 font-display text-5xl leading-none font-bold tracking-tight text-primary-950 tabular-nums lg:text-6xl">
              {value}
            </dd>
            <dd className="mt-4 text-sm leading-relaxed text-gray-700">
              {note}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
