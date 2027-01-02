import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import QuickTasks from '../home/QuickTasks';
import SiteSearch from '../home/SiteSearch';

const popularServices = [
  { label: 'business', to: '/services?category=business' },
  { label: 'health', to: '/services?category=health-services' },
  { label: 'scholarships', to: '/services?q=scholarships' },
];

export default function Hero() {
  const { t, i18n } = useTranslation();

  return (
    <section
      aria-labelledby="home-heading"
      lang={i18n.resolvedLanguage}
      className="bg-primary-700 text-white"
    >
      <div className="portal-container grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="eyebrow text-white/85">{t('hero.eyebrow')}</p>
          <h1
            id="home-heading"
            className="mt-3 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl"
          >
            {t('hero.heading')}
          </h1>
          <p className="mt-4 max-w-xl text-white/85">{t('hero.subtitle')}</p>
          <div className="relative z-20 mt-7">
            <SiteSearch />
          </div>
          <ul
            aria-label={t('hero.popular')}
            className="mt-5 flex flex-wrap gap-2"
          >
            {popularServices.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-flex min-h-11 items-center border border-white/35 bg-white/12 px-4 text-sm font-medium transition-colors hover:bg-white hover:text-primary-900 focus-visible:outline-white"
                >
                  {t(`hero.topics.${label}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <QuickTasks />
      </div>
    </section>
  );
}
