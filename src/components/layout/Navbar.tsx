import { useRef, useState } from 'react';
import { ArrowUpRight, Globe, Menu, Phone, Search, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { mainNavigation } from '../../data/navigation';
import { provincialWebsite } from '../../data/province';
import { useIslandWeather } from '../../lib/islandWeather';
import { isMeilisearchEnabled } from '../../lib/meilisearch';
import Logo from '../brand/Logo';

const linkBase =
  'inline-flex min-h-11 items-center gap-1 px-3 font-display text-sm font-medium transition-colors duration-150 lg:px-5';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { t, i18n } = useTranslation('common');

  const navigate = useNavigate();
  const weather = useIslandWeather();
  const locale = i18n.resolvedLanguage === 'fil' ? 'fil-PH' : 'en-PH';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:shadow-lg"
        onClick={event => {
          const main = document.getElementById('main-content');
          if (main) {
            event.preventDefault();
            setIsOpen(false);
            main.focus({ preventScroll: true });
            main.scrollIntoView({ block: 'start' });
          }
        }}
      >
        {t('navbar.skip')}
      </a>
      <div lang={i18n.resolvedLanguage}>
        <div className="bg-primary-700 text-white">
          <div className="portal-container flex min-h-9 flex-wrap items-center gap-x-3 gap-y-1 py-1.5 text-xs">
            <span className="sm:hidden">{t('navbar.noticeShort')}</span>
            <span className="max-sm:hidden">{t('navbar.notice')}</span>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className="bg-primary-900 px-2 py-0.5 font-semibold hover:bg-primary-950 focus-visible:outline-white max-sm:hidden"
            >
              {t('navbar.aboutUs')}
            </Link>
          </div>
        </div>
        <div className="portal-container">
          <div className="flex min-h-11 items-center justify-between gap-x-4 border-b border-gray-200 text-xs text-gray-700">
            <p className="divide-x divide-gray-300 max-lg:hidden">
              <span className="pr-3">
                {new Intl.DateTimeFormat(locale, {
                  dateStyle: 'full',
                  timeZone: 'Asia/Manila',
                }).format(new Date())}
              </span>
              {weather && (
                <span className="pl-3">
                  Boac{' '}
                  <span className="font-semibold tabular-nums">
                    {weather.temperature}°C
                  </span>
                </span>
              )}
            </p>
            <div className="flex flex-1 items-center justify-between gap-x-4 lg:flex-none lg:divide-x lg:divide-gray-300 lg:*:pr-4">
              <Link
                to="/#hotlines"
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-secondary-600 hover:underline lg:min-h-6"
              >
                <Phone size={14} aria-hidden="true" />
                {t('navbar.emergency')}
              </Link>
              <a
                href={provincialWebsite}
                className="inline-flex items-center gap-1 hover:text-primary-600 hover:underline max-lg:hidden"
              >
                {t('navbar.official')}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <label className="inline-flex items-center gap-1.5 lg:pr-0!">
                <Globe size={14} aria-hidden="true" />
                <span className="sr-only">{t('navbar.language')}</span>
                <select
                  value={i18n.resolvedLanguage === 'fil' ? 'fil' : 'en'}
                  onChange={event =>
                    void i18n.changeLanguage(event.target.value)
                  }
                  className="min-h-11 cursor-pointer bg-white pr-1 text-xs text-gray-900 lg:min-h-8 lg:border lg:border-gray-400 lg:px-2"
                >
                  <option value="en" lang="en">
                    English
                  </option>
                  <option value="fil" lang="fil">
                    Filipino
                  </option>
                </select>
              </label>
            </div>
          </div>
        </div>
      </div>
      {/* On wide screens the logo row scrolls away and the menu row stays. */}
      <header
        lang={i18n.resolvedLanguage}
        className="sticky top-0 z-50 border-b-2 border-primary-900 bg-white lg:-top-24"
        onKeyDown={event => {
          if (event.key === 'Escape' && isOpen) {
            setIsOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="portal-container">
          <div className="flex min-h-16 items-center justify-between gap-x-2 py-2 lg:h-24 lg:gap-x-6">
            <Link
              to="/"
              aria-label="BetterMarinduque home"
              onClick={() => setIsOpen(false)}
              className="inline-flex min-h-11 items-center gap-2.5 max-[359px]:gap-1.5"
            >
              <Logo className="h-11 w-auto max-[359px]:h-9 lg:h-15" />
              <span className="font-display text-xl leading-none font-extrabold tracking-tight text-primary-700 max-[359px]:text-base lg:text-2xl">
                Better<span className="max-sm:block">Marinduque</span>
              </span>
            </Link>
            <p className="eyebrow mr-auto max-w-90 border-l border-gray-300 pl-6 text-xs leading-snug max-xl:hidden">
              {t('navbar.tagline')}
            </p>
            <div className="flex items-center gap-3 max-lg:hidden">
              <form
                method="get"
                action="/services"
                role="search"
                aria-label={t('hero.searchLabel')}
                className="relative"
                onSubmit={event => {
                  event.preventDefault();
                  const q = String(
                    new FormData(event.currentTarget).get('q') ?? ''
                  ).trim();
                  void navigate(
                    q ? '/services?' + new URLSearchParams({ q }) : '/services'
                  );
                }}
              >
                <Search
                  size={17}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-600"
                />
                <input
                  type="search"
                  name="q"
                  aria-label={t('hero.searchLabel')}
                  placeholder={t('hero.searchLabel')}
                  className="field w-80 pl-10"
                />
              </form>
              <a
                href="tel:911"
                className="btn bg-secondary-500 text-white hover:bg-secondary-700"
              >
                <Phone size={16} aria-hidden="true" />
                {t('navbar.call911')}
              </a>
            </div>
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href="tel:911"
                aria-label={t('navbar.call911')}
                className="btn bg-secondary-500 px-3.5 text-white hover:bg-secondary-700 max-[359px]:px-3"
              >
                <Phone size={16} aria-hidden="true" />
                911
              </a>
              <button
                ref={menuButton}
                type="button"
                aria-controls="main-navigation"
                aria-expanded={isOpen}
                aria-label={t('navbar.menu')}
                className="inline-flex size-11 items-center justify-center border border-gray-400 bg-white text-gray-900 hover:bg-gray-50"
                onClick={() => setIsOpen(open => !open)}
              >
                {isOpen ? (
                  <X size={20} aria-hidden="true" />
                ) : (
                  <Menu size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
          <nav
            id="main-navigation"
            aria-label={t('navbar.mainNavigation', {
              defaultValue: 'Main navigation',
            })}
            className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col border-t border-gray-200 py-2 lg:flex lg:-ml-5 lg:h-12 lg:flex-row lg:border-0 lg:py-0`}
          >
            {mainNavigation.map(({ label, href }) =>
              href.startsWith('https://') ? (
                <a
                  key={href}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className={`${linkBase} text-gray-900 hover:bg-gray-50 hover:text-primary-600`}
                >
                  {t(`navbar.${label.toLowerCase()}`, { defaultValue: label })}
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="text-gray-500"
                  />
                </a>
              ) : (
                <NavLink
                  key={href}
                  to={href}
                  end={href === '/'}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `${linkBase} ${
                      isActive
                        ? 'bg-primary-100 text-primary-600'
                        : 'text-gray-900 hover:bg-gray-50 hover:text-primary-600'
                    }`
                  }
                >
                  {t(`navbar.${label.toLowerCase()}`, { defaultValue: label })}
                </NavLink>
              )
            )}
            {isMeilisearchEnabled && (
              <NavLink
                to="/search"
                aria-label="Search the portal"
                onClick={() => setIsOpen(false)}
                className={`${linkBase} text-gray-900 hover:bg-gray-50`}
              >
                <Search size={18} aria-hidden="true" />
                <span className="lg:sr-only">Search the portal</span>
              </NavLink>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}
