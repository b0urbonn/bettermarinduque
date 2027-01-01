import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Building2,
  Home,
  Landmark,
  MapPin,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { citizenCharter } from '../../data/province';
import {
  governmentPaths,
  localGovernmentCode,
} from '../../data/governmentDirectory';
import leaders from '../../../content/government/departments/executive.json';
import { toneFor } from '../../lib/tones';
import DirectorySection from './DirectorySection';
import GovernmentPage from './GovernmentPage';
import OfficialsDirectory from './OfficialsDirectory';

const branches = [
  {
    key: 'executive',
    roles: ['governor', 'departments'],
    leader: leaders.GOVERNOR,
  },
  {
    key: 'legislative',
    roles: ['viceGovernor', 'board'],
    leader: leaders.VICE_GOVERNOR,
  },
] as const;

const resources = [
  {
    key: 'offices',
    href: governmentPaths.offices,
    external: false,
    Icon: Building2,
  },
  {
    key: 'charter',
    href: citizenCharter,
    external: true,
    Icon: BookOpenCheck,
  },
  {
    key: 'towns',
    href: governmentPaths.offices + '#municipal-offices',
    external: false,
    Icon: MapPin,
  },
] as const;

const localLevels = [
  { key: 'provincial', href: '#government-structure', Icon: Landmark },
  { key: 'municipal', href: '/municipalities', Icon: Building2 },
  { key: 'barangay', href: '/municipalities', Icon: Home },
] as const;

export default function GovernmentOverview() {
  const { t } = useTranslation();

  return (
    <GovernmentPage
      title={t('government.title')}
      description={t('government.description')}
      actions={
        <Link to={governmentPaths.offices} className="btn btn-light">
          {t('government.findOffice')}
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      }
    >
      <div className="portal-container space-y-16 py-14 lg:space-y-24 lg:py-20">
        <DirectorySection
          headingId="government-levels"
          eyebrow={t('government.levels.eyebrow', 'Who governs')}
          title={t('government.levels.title')}
          description={t('government.levels.description')}
        >
          <ol className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
            {localLevels.map(({ key, href, Icon }, index) => (
              <li key={key}>
                <Link
                  to={href}
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <span
                    className={`inline-flex size-14 items-center justify-center rounded-2xl ${toneFor(index)}`}
                  >
                    <Icon size={28} aria-hidden="true" />
                  </span>
                  <span className="mt-5 text-3xl font-extrabold tracking-tight text-primary-950">
                    {t(`government.levels.${key}.count`)}
                  </span>
                  <span className="font-semibold text-primary-700">
                    {t(`levels.${key}`)}
                  </span>
                  <span className="mt-3 flex-1 text-base text-gray-700">
                    {t(`government.levels.${key}.description`)}
                  </span>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary-700 group-hover:underline">
                    {t(`government.levels.${key}.link`)}
                    <ArrowRight
                      size={17}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </DirectorySection>

        <DirectorySection
          headingId="government-structure"
          eyebrow={t('government.structureEyebrow', 'Organization')}
          title={t('government.structure')}
          description={t('government.structureDescription')}
          aside={
            <a
              href={localGovernmentCode}
              className="portal-link inline-flex min-h-11 items-center gap-1"
            >
              {t('government.source')}{' '}
              <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          }
        >
          <ul
            role="list"
            className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2"
          >
            {branches.map(({ key, roles, leader }) => (
              <li key={key} className="card flex min-w-0 flex-col p-6 sm:p-8">
                <p className="eyebrow">{t(`government.${key}.branch`)}</p>
                <h3 className="font-display text-2xl leading-tight font-bold text-primary-950">
                  {t(`government.${key}.title`)}
                </h3>
                <ul role="list" className="mt-5 flex-1 space-y-3">
                  {roles.map(role => (
                    <li key={role} className="rounded-2xl bg-sand-100 p-4">
                      <p className="font-semibold text-gray-900">
                        {t(`government.roles.${role}.title`)}
                      </p>
                      {role === roles[0] && (
                        <p className="text-xl font-bold text-primary-800">
                          {leader}
                        </p>
                      )}
                      <p className="mt-1 text-base text-gray-700">
                        {t(`government.roles.${role}.description`)}
                      </p>
                    </li>
                  ))}
                </ul>
                <Link
                  to={governmentPaths[key]}
                  className="btn btn-primary mt-5 self-start"
                >
                  {t(`government.${key}.link`)}
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </DirectorySection>

        <DirectorySection
          headingId="government-resources"
          title={t('government.resources')}
        >
          <ul
            role="list"
            className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3"
          >
            {resources.map(({ key, href, external, Icon }, index) => {
              const Arrow = external ? ArrowUpRight : ArrowRight;
              const content = (
                <>
                  <span
                    className={`inline-flex size-12 shrink-0 items-center justify-center rounded-xl ${toneFor(index + 1)}`}
                  >
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <span className="grow">
                    <span className="block text-xl font-bold text-primary-950 group-hover:underline">
                      {t(`government.links.${key}.title`)}
                    </span>
                    <span className="mt-1 block text-base text-gray-700">
                      {t(`government.links.${key}.description`)}
                    </span>
                  </span>
                  <Arrow
                    className="mt-1 size-5 shrink-0 text-primary-700"
                    aria-hidden="true"
                  />
                </>
              );
              const className =
                'card card-hover group flex h-full items-start gap-4 p-5';
              return (
                <li key={key}>
                  {external ? (
                    <a href={href} className={className}>
                      {content}
                    </a>
                  ) : (
                    <Link to={href} className={className}>
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </DirectorySection>
      </div>
      <OfficialsDirectory />
    </GovernmentPage>
  );
}
