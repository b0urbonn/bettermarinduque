import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { municipalities } from '../../data/municipalities';
import {
  provincialBoard,
  provincialOffices,
} from '../../data/governmentDirectory';
import { municipalityGuides } from '../../data/municipalityGuides';
import leaders from '../../../content/government/departments/executive.json';
import { MailLink, PhoneLink } from './ContactLinks';
import TownMap from '../brand/TownMap';
import DirectorySection from './DirectorySection';
import OfficialCard from './OfficialCard';

export default function OfficialsDirectory() {
  const { t, i18n } = useTranslation();
  const hon = t('government.tree.hon');
  const governorOffice = provincialOffices.find(
    office => office.key === 'governor'
  );

  const executives = [
    {
      role: t('government.roles.governor.title'),
      name: leaders.GOVERNOR,
      description: t('government.roles.governor.description'),
      phone: governorOffice?.phone,
      email: governorOffice?.email,
    },
    {
      role: t('government.roles.viceGovernor.title'),
      name: leaders.VICE_GOVERNOR,
      description: t('government.roles.viceGovernor.description'),
    },
    {
      role: t('government.roles.representative.title'),
      name: leaders.REPRESENTATIVE,
      description: t('government.roles.representative.description'),
    },
  ];

  const boardMembers = provincialBoard.pages.filter(
    member => member.group !== 'presiding'
  );

  return (
    <section
      aria-labelledby="officials-directory-heading"
      lang={i18n.resolvedLanguage}
      className="bg-sand-100"
    >
      <div className="portal-container space-y-14 py-14 lg:space-y-20 lg:py-20">
        <div className="max-w-3xl">
          <p className="eyebrow">
            {t('government.directoryEyebrow', 'Who’s who')}
          </p>
          <h2 id="officials-directory-heading" className="section-title">
            {t('government.tree.heading')}
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            {t('government.tree.description')}
          </p>
        </div>

        <DirectorySection
          level={3}
          headingId="officials-executive"
          eyebrow={t('government.executive.branch')}
          title={t('government.tree.executiveTitle')}
          description={t('government.tree.executiveSub')}
        >
          <ul
            role="list"
            className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3"
          >
            {executives.map(
              ({ role, name, description, phone, email }, index) => (
                <li key={role}>
                  <OfficialCard
                    large
                    tone={index}
                    role={role}
                    prefix={hon}
                    name={name}
                    description={description}
                  >
                    {(phone || email) && (
                      <>
                        {phone && <PhoneLink number={phone} />}
                        {email && <MailLink email={email} name={name} />}
                      </>
                    )}
                  </OfficialCard>
                </li>
              )
            )}
          </ul>
        </DirectorySection>

        <DirectorySection
          level={3}
          headingId="officials-legislative"
          eyebrow={t('government.legislative.branch')}
          title={t('government.legislative.title')}
          description={t('government.tree.legislativeSub')}
        >
          <ul
            role="list"
            className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {boardMembers.map(({ name, description, group }) => (
              <li key={name}>
                <OfficialCard
                  tone={['district1', 'district2', 'exOfficio'].indexOf(group)}
                  prefix={hon}
                  name={name}
                  description={description}
                />
              </li>
            ))}
          </ul>
        </DirectorySection>

        <DirectorySection
          level={3}
          headingId="officials-municipal"
          eyebrow={t('levels.municipal')}
          title={t('government.tree.municipalTitle')}
          description={t('government.tree.municipalSub', {
            count: municipalities.length,
          })}
        >
          <ul
            role="list"
            className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {municipalities.map(town => (
              <li key={town.slug} className="card flex min-w-0 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-2xl font-extrabold tracking-tight text-primary-950">
                      {town.name}
                    </h4>
                    <p className="text-sm text-gray-700">
                      {town.slug === 'boac' && <>{t('towns.capital')} · </>}
                      {town.barangays} {t('hero.stats.barangays').toLowerCase()}
                    </p>
                  </div>
                  <TownMap code={town.code} className="size-16" />
                </div>
                <p className="mt-2 flex-1 text-lg">
                  <span className="text-gray-700">
                    {t('government.tree.mayor')}
                  </span>{' '}
                  <span className="font-bold text-primary-950">
                    {town.mayor}
                  </span>
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <PhoneLink
                    number={municipalityGuides[town.slug].municipalOffice}
                  />
                  <Link
                    to={`/municipalities/${town.slug}`}
                    className="btn btn-secondary px-4"
                  >
                    {t('towns.openGuide')}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </DirectorySection>
      </div>
    </section>
  );
}
