import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import PhoneDisclosure from '../ui/PhoneDisclosure';
import { municipalities } from '../../data/municipalities';
import { municipalWebsites } from '../../data/municipalityMedia';
import {
  nationalServices,
  provincialServices,
  type OnlineService,
} from '../../data/onlineServices';

function ServiceLink({ name, description, url }: OnlineService) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover group flex h-full flex-col p-5"
    >
      <span className="flex items-start justify-between gap-2 font-display text-lg leading-snug font-bold text-primary-950 underline-offset-4 group-hover:underline">
        {name}
        <ArrowUpRight
          size={20}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-gray-500 group-hover:text-primary-700 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
      <span className="mt-1.5 block flex-1 text-sm leading-relaxed text-gray-700">
        {description}
      </span>
    </a>
  );
}

export default function OnlineServices() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="online-services-heading"
      className="mt-16 sm:mt-24"
    >
      <p className="eyebrow">{t('services.online.eyebrow')}</p>
      <h2 id="online-services-heading" className="section-title mt-2">
        {t('services.online.heading')}
      </h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">
        {t('services.online.description')}
      </p>

      <PhoneDisclosure
        className="mt-4 md:mt-10"
        title={
          <h3 className="text-2xl font-bold text-primary-950">
            {t('levels.provincial')}
          </h3>
        }
      >
        <ul lang="en" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {provincialServices.map(service => (
            <li key={service.url}>
              <ServiceLink {...service} />
            </li>
          ))}
        </ul>
      </PhoneDisclosure>

      <PhoneDisclosure
        className="mt-4 md:mt-10"
        title={
          <h3 className="text-2xl font-bold text-primary-950">
            {t('levels.municipal')}
          </h3>
        }
      >
        <p className="mt-2 text-sm text-gray-700">
          {t('services.online.municipalNote')}
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {municipalities.map(town => {
            const website = municipalWebsites[town.slug];
            return (
              <li key={town.slug}>
                {website ? (
                  <ServiceLink
                    name={`${town.name} — ${website.label}`}
                    description={website.note ?? t('services.online.townSite')}
                    url={website.url}
                  />
                ) : (
                  <Link
                    to={`/municipalities/${town.slug}`}
                    className="card card-hover group flex h-full flex-col p-5"
                  >
                    <span className="flex items-start justify-between gap-2 font-display text-lg leading-snug font-bold text-primary-950 underline-offset-4 group-hover:underline">
                      {town.name}
                      <ArrowRight
                        size={20}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-gray-500 group-hover:text-primary-700 transition-[transform,color] duration-200 group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="mt-1.5 block flex-1 text-sm leading-relaxed text-gray-700">
                      {t('services.online.townGuide')}
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </PhoneDisclosure>

      <h3 className="mt-12 font-display text-2xl font-bold text-primary-950">
        {t('levels.barangay')}
      </h3>
      <div className="card mt-4 max-w-3xl p-5">
        <p className="text-sm leading-relaxed text-gray-700">
          {t('services.online.barangayNote')}
        </p>
        <Link
          to="/municipalities"
          className="portal-link mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
        >
          {t('services.online.findBarangay')}
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <PhoneDisclosure
        className="mt-4 md:mt-10"
        title={
          <h3 className="text-2xl font-bold text-primary-950">
            {t('levels.national')}
          </h3>
        }
      >
        <ul lang="en" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nationalServices.map(service => (
            <li key={service.url}>
              <ServiceLink {...service} />
            </li>
          ))}
        </ul>
      </PhoneDisclosure>
    </section>
  );
}
