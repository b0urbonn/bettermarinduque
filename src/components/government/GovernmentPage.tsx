import type { ReactNode } from 'react';
import { Building2, Landmark, Network, Scale } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';
import { governmentPaths } from '../../data/governmentDirectory';
import malindig from '../../assets/mount-malindig-small.jpg';
import SEO from '../SEO';
import PageHeader from '../ui/PageHeader';

const navigation = [
  { key: 'overview', Icon: Network },
  { key: 'offices', Icon: Building2 },
  { key: 'executive', Icon: Landmark },
  { key: 'legislative', Icon: Scale },
] as const;

export default function GovernmentPage({
  title,
  description,
  term,
  actions,
  children,
}: {
  title: string;
  description: string;
  term?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { t, i18n } = useTranslation();

  return (
    <div lang={i18n.resolvedLanguage} className="bg-sand-50">
      <SEO title={title} description={description} />
      <PageHeader
        title={title}
        description={description}
        actions={actions}
        photo={malindig}
        eyebrow={
          <>
            {t('government.province')}
            {term && <span className="text-white/85"> · {term}</span>}
          </>
        }
      />
      <nav
        aria-label={t('government.navigation')}
        className="portal-container mt-4 flex gap-2 max-sm:scroll-row"
      >
        {navigation.map(({ key, Icon }) => (
          <NavLink
            end
            key={key}
            to={governmentPaths[key]}
            className={({ isActive }) =>
              `inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors duration-150 focus-visible:-outline-offset-2 ${
                isActive
                  ? 'bg-primary-700 text-white'
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary-900'
              }`
            }
          >
            <Icon size={18} className="shrink-0" aria-hidden="true" />
            {t(`government.nav.${key}`)}
          </NavLink>
        ))}
      </nav>
      {children}
    </div>
  );
}
