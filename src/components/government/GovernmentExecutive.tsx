import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import leaders from '../../../content/government/departments/executive.json';
import {
  governmentPaths,
  officeDirectory,
} from '../../data/governmentDirectory';
import { provincialWebsite } from '../../data/province';
import { loadMarkdownContent } from '../../lib/markdownLoader';
import { ArticleSkeleton } from '../ui/LoadingSkeleton';
import OfficialCard from './OfficialCard';
import GovernmentPage from './GovernmentPage';

const positions = [
  { key: 'governor', name: leaders.GOVERNOR },
  { key: 'viceGovernor', name: leaders.VICE_GOVERNOR },
  { key: 'representative', name: leaders.REPRESENTATIVE },
] as const;

export default function GovernmentExecutive() {
  const { t, i18n } = useTranslation();
  const [article, setArticle] = useState<string>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    void loadMarkdownContent('executive', 'departments', 'government')
      .then(({ content }) => {
        if (active) setArticle(content.replace(/^#[ \t]+[^\n]+\n*/, ''));
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <GovernmentPage
      title={t('government.executiveTitle')}
      description={t('government.executiveDescription')}
      term={`${leaders.YEAR_ELECTED}–2028`}
      actions={
        <a href={provincialWebsite + '/executive/'} className="btn btn-on-dark">
          {t('government.officialExecutive')}{' '}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      }
    >
      <div className="portal-container py-14 lg:py-20">
        <section aria-labelledby="government-leadership">
          <p className="eyebrow">
            {t('government.electedEyebrow', 'Leadership')}
          </p>
          <h2 id="government-leadership" className="section-title">
            {t('government.electedLeaders')}
          </h2>
          <ul
            role="list"
            className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3"
          >
            {positions.map(({ key, name }, index) => (
              <li key={key}>
                <OfficialCard
                  large
                  heading="h3"
                  tone={index}
                  role={t(`government.roles.${key}.title`)}
                  name={name}
                  description={t(`government.roles.${key}.description`)}
                />
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 grid items-start gap-12 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <article lang="en" className="min-w-0">
            {article !== undefined ? (
              <div className="prose prose-lg prose-gray max-w-none motion-safe:animate-fade-in prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-primary-950 prose-h2:mt-12 prose-h2:mb-3 prose-a:text-primary-700 prose-table:my-0 prose-th:py-3 prose-td:py-3 [&>:first-child]:mt-0">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    table: ({ children }) => (
                      <div
                        role="region"
                        aria-label="Municipal mayors and vice mayors"
                        tabIndex={0}
                        className="card overflow-x-auto px-5 py-2"
                      >
                        <table className="min-w-[25rem] text-left">
                          {children}
                        </table>
                      </div>
                    ),
                    th: ({ children }) => <th scope="col">{children}</th>,
                  }}
                >
                  {article}
                </ReactMarkdown>
              </div>
            ) : failed ? (
              <p lang={i18n.resolvedLanguage} role="status">
                {t('government.leadershipUnavailable')}
              </p>
            ) : (
              <div lang={i18n.resolvedLanguage}>
                <ArticleSkeleton label={t('government.leadershipLoading')} />
              </div>
            )}
          </article>

          <aside
            aria-labelledby="government-executive-resources"
            className="card p-6 lg:sticky lg:top-28"
          >
            <h2
              id="government-executive-resources"
              className="font-display text-2xl font-bold text-primary-950"
            >
              {t('government.capitol')}
            </h2>
            <p className="mt-2 text-gray-700">
              Capitol Compound, Brgy. Santol, Boac 4900
            </p>
            <ul
              role="list"
              className="mt-4 divide-y divide-gray-200 border-t border-gray-200"
            >
              <li>
                <a
                  href={officeDirectory}
                  className="portal-link inline-flex min-h-11 items-center gap-2 py-2 font-semibold"
                >
                  {t('government.fullDirectory')}{' '}
                  <ArrowUpRight
                    size={16}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <Link
                  to={governmentPaths.legislative}
                  className="portal-link inline-flex min-h-11 items-center gap-2 py-2 font-semibold"
                >
                  {t('government.legislative.link')}{' '}
                  <ArrowRight
                    size={16}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </GovernmentPage>
  );
}
