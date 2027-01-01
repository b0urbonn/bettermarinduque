import { FileText, Landmark, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

const tasks = [
  {
    key: 'emergency',
    to: '/#hotlines',
    Icon: Phone,
    tile: 'bg-secondary-500 text-white',
  },
  {
    key: 'town',
    to: '/municipalities',
    Icon: MapPin,
    tile: 'bg-land text-primary-950',
  },
  {
    key: 'offices',
    to: '/government',
    Icon: Landmark,
    tile: 'bg-primary-600 text-white',
  },
  {
    key: 'funds',
    to: '/transparency',
    Icon: FileText,
    tile: 'bg-accent-300 text-primary-950',
  },
];

export default function QuickTasks() {
  const { t, i18n } = useTranslation();

  return (
    <section
      aria-labelledby="quick-tasks-heading"
      lang={i18n.resolvedLanguage}
      className="portal-container relative z-10 -mt-16"
    >
      <h2 id="quick-tasks-heading" className="sr-only">
        {t('quickTasks.heading')}
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tasks.map(({ key, to, Icon, tile }) => (
          <li key={key}>
            <Link
              to={to}
              className="card card-hover group flex h-full flex-col gap-4 p-4 sm:p-6"
            >
              <span
                className={`inline-flex size-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${tile}`}
              >
                <Icon size={24} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg leading-tight font-bold text-primary-950 sm:text-xl">
                  {t(`quickTasks.${key}.title`)}
                </span>
                <span className="mt-1 block text-sm text-gray-600 max-sm:hidden">
                  {t(`quickTasks.${key}.description`)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
