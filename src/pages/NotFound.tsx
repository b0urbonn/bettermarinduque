import { ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHeader from '../components/ui/PageHeader';
import { mainNavigation } from '../data/navigation';

const sections = mainNavigation.filter(({ href }) => !href.startsWith('http'));

export default function NotFound() {
  const { t, i18n } = useTranslation();

  return (
    <div lang={i18n.resolvedLanguage}>
      <SEO
        title={t('notFound.title')}
        description={t('notFound.description')}
      />
      <PageHeader
        title={t('notFound.title')}
        description={t('notFound.description')}
        breadcrumbItems={[
          { label: t('navbar.home'), href: '/' },
          { label: '404' },
        ]}
      />
      <div className="portal-container py-16 sm:py-24">
        <p className="eyebrow">{t('notFound.eyebrow', 'Page not found')}</p>
        <h2 className="section-title mt-2">{t('notFound.popular')}</h2>
        <ul className="mt-8 grid gap-x-12 border-b border-gray-300 sm:grid-cols-2">
          {sections.map(({ label, href }) => (
            <li key={href} className="border-t border-gray-300">
              <Link
                to={href}
                className="flex min-h-18 items-center justify-between gap-4 py-4 font-display text-2xl font-bold text-primary-950 underline-offset-4 hover:underline"
              >
                {t(`navbar.${label.toLowerCase()}`, { defaultValue: label })}
                <ArrowRight
                  size={24}
                  className="shrink-0 text-primary-700"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link
            to="/services"
            className="portal-link inline-flex min-h-11 items-center gap-1.5 font-semibold"
          >
            <Search size={18} aria-hidden="true" />
            {t('notFound.searchHint')}
          </Link>
        </p>
      </div>
    </div>
  );
}
