import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { provincialBoard } from '../../data/governmentDirectory';
import { provincialWebsite } from '../../data/province';
import DirectorySection from './DirectorySection';
import OfficialCard from './OfficialCard';
import GovernmentPage from './GovernmentPage';

const groups = ['district1', 'district2', 'exOfficio'] as const;

export default function GovernmentBoard() {
  const { t } = useTranslation();
  const presiding = provincialBoard.pages.find(
    page => page.group === 'presiding'
  );

  return (
    <GovernmentPage
      title="Sangguniang Panlalawigan"
      description={t('government.boardDescription')}
      term="2025–2028"
      actions={
        <a
          href={provincialWebsite + '/legislative/'}
          className="btn btn-on-dark"
        >
          {t('government.officialRoster')}{' '}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      }
    >
      <div className="portal-container py-14 lg:py-20">
        {presiding && (
          <div className="max-w-xl">
            <OfficialCard
              large
              heading="h2"
              role={t('government.presidingOfficer')}
              name={presiding.name.replace(/^Vice Governor /, '')}
              description={t('government.roles.viceGovernor.description')}
            />
          </div>
        )}

        <nav
          aria-label={t('government.boardSections')}
          className="mt-8 flex flex-wrap gap-2"
        >
          {groups.map(group => (
            <Link
              key={group}
              to={`#board-${group}`}
              className="btn btn-secondary"
            >
              {t(`government.boardGroups.${group}.title`)}
            </Link>
          ))}
        </nav>

        <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-20">
          {groups.map((group, index) => (
            <DirectorySection
              key={group}
              id={`board-${group}`}
              headingId={`board-${group}-heading`}
              title={t(`government.boardGroups.${group}.title`)}
              description={t(`government.boardGroups.${group}.description`)}
            >
              <ul
                role="list"
                className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-3"
              >
                {provincialBoard.pages
                  .filter(page => page.group === group)
                  .map(member => (
                    <li key={member.name}>
                      <OfficialCard
                        heading="h3"
                        tone={index}
                        name={member.name}
                        description={
                          group === 'exOfficio' && (
                            <span lang="en">{member.description}</span>
                          )
                        }
                      />
                    </li>
                  ))}
              </ul>
            </DirectorySection>
          ))}
        </div>
      </div>
    </GovernmentPage>
  );
}
