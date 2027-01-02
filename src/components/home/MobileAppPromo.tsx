import {
  ArrowRight,
  ArrowUpRight,
  ListChecks,
  Map as MapIcon,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

const releasesUrl =
  'https://github.com/b0urbonn/bettermarinduque-mobileapp/releases';

const points = [
  { key: 'hotlines', Icon: Phone },
  { key: 'guides', Icon: ListChecks },
  { key: 'maps', Icon: MapIcon },
];

const screenshots = [
  { key: 'home', src: '/images/mobile-app/home.jpg' },
  { key: 'map', src: '/images/mobile-app/map.jpg' },
];

/** Introduces the Android app, with its beta download and the page about it. */
export default function MobileAppPromo() {
  const { t, i18n } = useTranslation();

  return (
    <section
      aria-labelledby="app-promo-heading"
      lang={i18n.resolvedLanguage}
      className="bg-primary-100 py-10 text-primary-950 sm:py-12"
    >
      <div className="portal-container grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div className="max-w-2xl">
          <h2 id="app-promo-heading" className="section-title">
            {t('appPromo.heading')}
          </h2>
          <p className="mt-2 text-gray-700">{t('appPromo.description')}</p>
          <ul className="mt-5 space-y-3">
            {points.map(({ key, Icon }) => (
              <li key={key} className="flex items-center gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center bg-white text-primary-700">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0 font-semibold">
                  {t(`appPromo.points.${key}`)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary max-sm:w-full"
            >
              {t('appPromo.get')}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <Link to="/mobile-app" className="btn btn-secondary max-sm:w-full">
              {t('appPromo.about')}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-700">{t('appPromo.note')}</p>
        </div>

        <div className="mx-auto grid w-full max-w-sm grid-cols-2 items-start gap-3 md:w-72 lg:w-96">
          {screenshots.map(({ key, src }) => (
            <img
              key={key}
              src={src}
              alt={t(`appPromo.alt.${key}`)}
              width={675}
              height={1200}
              loading="lazy"
              className="h-auto w-full min-w-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
