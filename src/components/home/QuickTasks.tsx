import { ArrowRight, FileText, Landmark, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

const tasks = [
  { key: 'emergency', to: '/#hotlines', Icon: Phone },
  { key: 'town', to: '/municipalities', Icon: MapPin },
  { key: 'offices', to: '/government', Icon: Landmark },
  { key: 'funds', to: '/transparency', Icon: FileText },
];

const tile =
  'bg-white/12 text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-white';

/** Panel of quick links beside the home page search. */
export default function QuickTasks() {
  const { t } = useTranslation();

  return (
    <nav
      aria-labelledby="quick-tasks-heading"
      className="bg-white/12 p-4 sm:p-6"
    >
      <h2 id="quick-tasks-heading" className="text-xl font-bold sm:text-2xl">
        {t('quickTasks.heading')}
      </h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
        {tasks.map(({ key, to, Icon }) => (
          <li key={key}>
            <Link
              to={to}
              className={`${tile} flex h-full min-h-30 flex-col items-center justify-center gap-3 p-3 text-center font-medium`}
            >
              <span
                className={`inline-flex size-12 items-center justify-center rounded-full text-white ${key === 'emergency' ? 'bg-secondary-500' : 'bg-primary-500'}`}
              >
                <Icon size={22} aria-hidden="true" />
              </span>
              {t(`quickTasks.${key}.title`)}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        to="/services"
        className={`${tile} mt-3 flex min-h-13 items-center justify-center gap-2 px-4 text-center font-medium sm:mt-4`}
      >
        {t('services.viewAll')}
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </nav>
  );
}
