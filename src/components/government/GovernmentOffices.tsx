import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Briefcase,
  HardHat,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Map,
  MapPin,
  Palmtree,
  PawPrint,
  ReceiptText,
  Search,
  TreePine,
  Wheat,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import {
  officeDirectory,
  provincialOffices,
} from '../../data/governmentDirectory';
import {
  localGovernmentDirectory,
  municipalityGuides,
} from '../../data/municipalityGuides';
import { citizenCharter } from '../../data/province';
import { MailLink, PhoneLink } from './ContactLinks';
import TownMap from '../brand/TownMap';
import { municipalities } from '../../data/municipalities';
import { toneFor } from '../../lib/tones';
import DirectorySection from './DirectorySection';
import GovernmentPage from './GovernmentPage';

const officeIcons: Partial<Record<string, LucideIcon>> = {
  governor: Landmark,
  health: HeartPulse,
  welfare: HeartHandshake,
  engineering: HardHat,
  employment: Briefcase,
  veterinary: PawPrint,
  planning: Map,
  treasury: Banknote,
  assessment: ReceiptText,
  agriculture: Wheat,
  tourism: Palmtree,
  environment: TreePine,
};

export default function GovernmentOffices() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const offices = provincialOffices
    .map((office, index) => ({
      ...office,
      tone: toneFor(index),
      name: t(`government.office.${office.key}.name`),
      description: t(`government.office.${office.key}.description`),
    }))
    .filter(({ name, description, key }) => {
      const text = `${name} ${description} ${key}`.toLowerCase();
      return words.every(word => text.includes(word));
    });

  return (
    <GovernmentPage
      title={t('government.officesTitle')}
      description={t('government.officesDescription')}
      actions={
        <Link to="#municipal-offices" className="btn btn-on-dark">
          <MapPin size={18} aria-hidden="true" />
          {t('government.links.towns.title')}
        </Link>
      }
    >
      <div className="portal-container space-y-16 py-14 lg:space-y-24 lg:py-20">
        <DirectorySection
          headingId="provincial-offices-heading"
          eyebrow={t('government.provincialEyebrow', 'Provincial')}
          title={t('government.provincialOffices')}
          description={t('government.officeIntro')}
          aside={
            <a
              href={officeDirectory}
              className="portal-link inline-flex min-h-11 items-center gap-1 font-semibold"
            >
              {t('government.fullDirectory')}{' '}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          }
        >
          <div
            role="search"
            aria-label={t('government.searchOffices')}
            className="max-w-2xl"
          >
            <label
              htmlFor="provincial-office-search"
              className="block font-semibold text-primary-950"
            >
              {t('government.searchOffices')}
            </label>
            <div className="relative mt-2">
              <Search
                size={20}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-500"
                aria-hidden="true"
              />
              <input
                id="provincial-office-search"
                type="search"
                value={query}
                placeholder={t('government.officePlaceholder')}
                onChange={event => setQuery(event.target.value)}
                className="field min-h-14 pl-11 text-lg"
              />
            </div>
            <p role="status" className="mt-2 text-sm text-gray-700">
              {t('government.officeCount', { count: offices.length })}
            </p>
          </div>
          {offices.length === 0 ? (
            <p className="mt-5 border-t border-gray-300 py-5 text-gray-700">
              {t('government.noOffices')}
            </p>
          ) : (
            <ul
              role="list"
              className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {offices.map(({ key, name, description, phone, email, tone }) => {
                const Icon = officeIcons[key] ?? Landmark;
                return (
                  <li key={key} className="card flex flex-col p-5">
                    <span
                      className={`inline-flex size-12 items-center justify-center rounded-xl ${tone}`}
                    >
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-xl leading-snug font-bold text-primary-950">
                      {name}
                    </h3>
                    <p className="mt-1 flex-1 text-base text-gray-700">
                      {description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {phone && <PhoneLink number={phone} />}
                      <MailLink email={email} name={name} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </DirectorySection>

        <DirectorySection
          id="municipal-offices"
          headingId="municipal-offices-heading"
          eyebrow={t('levels.municipal')}
          title={t('government.links.towns.title')}
          description={t('government.municipalIntro')}
          aside={
            <a
              href={localGovernmentDirectory}
              className="portal-link inline-flex min-h-11 items-center gap-1 font-semibold"
            >
              {t('government.municipalSource')}{' '}
              <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" />
            </a>
          }
        >
          <ul
            role="list"
            className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {municipalities.map(town => (
              <li
                key={town.slug}
                className="card flex gap-4 p-5 max-[359px]:flex-col"
              >
                <TownMap code={town.code} className="size-20" />
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-primary-950">
                    {town.name}
                  </h3>
                  <div className="mt-2 flex flex-col items-start gap-1">
                    <PhoneLink
                      number={municipalityGuides[town.slug].municipalOffice}
                    />
                    <Link
                      to={`/municipalities/${town.slug}`}
                      className="portal-link inline-flex min-h-11 items-center gap-1.5 font-semibold"
                    >
                      {t('towns.openGuide')}{' '}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </DirectorySection>

        <section
          aria-labelledby="government-service-help"
          className="rounded-3xl bg-primary-800 p-6 text-white sm:p-10"
        >
          <h2
            id="government-service-help"
            className="text-3xl leading-tight font-extrabold tracking-tight"
          >
            {t('government.serviceHelp')}
          </h2>
          <p className="mt-2 text-lg text-white/90">
            {t('government.links.charter.description')}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/services" className="btn btn-light">
              {t('government.serviceGuides')}{' '}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href={citizenCharter} className="btn btn-on-dark">
              {t('government.links.charter.title')}{' '}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </GovernmentPage>
  );
}
