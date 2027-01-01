import { BookOpen, House, MapPin, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';

const tabs = [
  { key: 'home', to: '/', Icon: House },
  { key: 'services', to: '/services', Icon: BookOpen },
  { key: 'towns', to: '/municipalities', Icon: MapPin },
  { key: 'hotlines', to: '/#hotlines', Icon: Phone },
];

/** Main destinations within thumb reach on phones and small tablets. */
export default function TabBar() {
  const { t, i18n } = useTranslation();
  const { pathname, hash } = useLocation();
  const atHotlines = pathname === '/' && hash === '#hotlines';

  return (
    <nav
      aria-label={t('navbar.quickNavigation')}
      lang={i18n.resolvedLanguage}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden print:hidden"
    >
      <ul className="grid grid-cols-4">
        {tabs.map(({ key, to, Icon }) => {
          const active =
            key === 'hotlines'
              ? atHotlines
              : key === 'home'
                ? pathname === '/' && !atHotlines
                : pathname.startsWith(to);
          return (
            <li key={key}>
              <Link
                to={to}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-sm font-semibold focus-visible:outline-offset-[-4px] ${
                  key === 'hotlines'
                    ? 'text-secondary-600'
                    : active
                      ? 'text-primary-700'
                      : 'text-gray-600'
                }`}
              >
                <span
                  className={`inline-flex h-7 w-14 items-center justify-center rounded-full transition-colors duration-200 ${
                    active
                      ? key === 'hotlines'
                        ? 'bg-secondary-100'
                        : 'bg-primary-100'
                      : ''
                  }`}
                >
                  <Icon size={21} aria-hidden="true" />
                </span>
                {t(`tabs.${key}`)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
