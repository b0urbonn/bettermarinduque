import {
  ArrowUpRight,
  Camera,
  ClipboardList,
  Download,
  HardHat,
  Landmark,
  LifeBuoy,
  Map as MapIcon,
  Phone,
  Ship,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHeader from '../components/ui/PageHeader';

const repository = 'https://github.com/b0urbonn/bettermarinduque-mobileapp';
const releases = `${repository}/releases`;
const ideaForm = 'https://forms.gle/2DnsDjZE5ajwi5BW9';
const privacyPage = '/app/privacy.html';

const screenshots = ['home', 'map', 'projects', 'hotlines'] as const;

const features = [
  { id: 'hotlines', Icon: Phone },
  { id: 'guides', Icon: ClipboardList },
  { id: 'maps', Icon: MapIcon },
  { id: 'projects', Icon: HardHat },
  { id: 'camera', Icon: Camera },
  { id: 'money', Icon: Landmark },
  { id: 'travel', Icon: Ship },
  { id: 'urgent', Icon: LifeBuoy },
] as const;

const connections = ['saved', 'signal', 'internet'] as const;

const steps = ['download', 'open', 'later'] as const;

export default function MobileApp() {
  const { t, i18n } = useTranslation();

  return (
    <div lang={i18n.resolvedLanguage}>
      <SEO
        title={t('mobileApp.title')}
        description={t('mobileApp.description')}
      />
      <PageHeader
        eyebrow={t('mobileApp.eyebrow')}
        title={t('mobileApp.title')}
        description={t('mobileApp.description')}
        breadcrumbItems={[
          { label: t('navbar.home'), href: '/' },
          { label: t('mobileApp.breadcrumb') },
        ]}
        actions={
          <a href="#download" className="btn btn-light">
            <Download size={18} aria-hidden="true" />
            {t('mobileApp.getBeta')}
          </a>
        }
      />
      <div className="portal-container space-y-16 py-14 sm:space-y-20 sm:py-20">
        <section aria-labelledby="app-screens-heading">
          <h2 id="app-screens-heading" className="section-title">
            {t('mobileApp.screens.heading')}
          </h2>
          <ul className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {screenshots.map(name => (
              <li key={name}>
                <img
                  src={`/images/mobile-app/${name}.jpg`}
                  alt={t(`mobileApp.screens.${name}`)}
                  width={675}
                  height={1200}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="app-features-heading">
          <h2 id="app-features-heading" className="section-title">
            {t('mobileApp.features.heading')}
          </h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ id, Icon }) => (
              <li key={id} className="card p-6">
                <span className="icon-tile">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-bold text-primary-950">
                  {t(`mobileApp.features.${id}.title`)}
                </h3>
                <p className="mt-2 text-gray-700">
                  {t(`mobileApp.features.${id}.text`)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="app-offline-heading">
          <h2 id="app-offline-heading" className="section-title">
            {t('mobileApp.offline.heading')}
          </h2>
          <ul className="mt-7 grid gap-4 md:grid-cols-3">
            {connections.map(id => (
              <li key={id} className="border-t-4 border-primary-600 pt-4">
                <h3 className="text-xl font-bold text-primary-950">
                  {t(`mobileApp.offline.${id}.title`)}
                </h3>
                <p className="mt-1 text-gray-700">
                  {t(`mobileApp.offline.${id}.text`)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="download" aria-labelledby="app-download-heading">
          <h2 id="app-download-heading" className="section-title">
            {t('mobileApp.install.heading')}
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-gray-700">
            {t('mobileApp.install.intro')}
          </p>
          <ol className="mt-7 max-w-3xl space-y-4">
            {steps.map((id, index) => (
              <li key={id} className="flex items-start gap-4">
                <span aria-hidden="true" className="icon-tile font-bold">
                  {index + 1}
                </span>
                <p className="min-w-0 pt-1.5">{t(`mobileApp.install.${id}`)}</p>
              </li>
            ))}
          </ol>
          <a
            href={releases}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-7 max-sm:w-full"
          >
            {t('mobileApp.install.button')}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </section>

        <section
          aria-labelledby="app-notice-heading"
          className="bg-primary-100 p-5 text-primary-950 sm:p-8"
        >
          <h2 id="app-notice-heading" className="section-title">
            {t('mobileApp.notice.heading')}
          </h2>
          <p className="mt-3 max-w-3xl">{t('mobileApp.notice.text')}</p>
          <p className="mt-2 font-bold">{t('mobileApp.notice.emergency')}</p>
          <a href="tel:911" className="btn btn-primary mt-5 max-sm:w-full">
            <Phone size={18} aria-hidden="true" />
            {t('navbar.call911')}
          </a>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            <li>
              <a
                href={privacyPage}
                className="portal-link inline-flex min-h-11 items-center font-semibold"
              >
                {t('mobileApp.links.privacy')}
              </a>
            </li>
            <li>
              <a
                href={repository}
                target="_blank"
                rel="noopener noreferrer"
                className="portal-link inline-flex min-h-11 items-center font-semibold"
              >
                {t('mobileApp.links.source')}
              </a>
            </li>
            <li>
              <a
                href={ideaForm}
                target="_blank"
                rel="noopener noreferrer"
                className="portal-link inline-flex min-h-11 items-center font-semibold"
              >
                {t('mobileApp.links.idea')}
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
