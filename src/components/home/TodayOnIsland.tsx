import {
  ArrowUpRight,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  Moon,
  Sun,
  Wind,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useIslandWeather, type Sky } from '../../lib/islandWeather';
import FerryFares from './FerryFares';
import SeaNow from './SeaNow';

const skyIcons: Record<Sky, typeof Sun> = {
  clear: Sun,
  cloudy: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  storm: CloudLightning,
};

export default function TodayOnIsland() {
  const { t, i18n } = useTranslation();
  const weather = useIslandWeather();
  const locale = i18n.resolvedLanguage === 'fil' ? 'fil-PH' : 'en-PH';
  const SkyIcon =
    weather?.sky === 'clear' && !weather.isDay
      ? Moon
      : skyIcons[weather?.sky ?? 'cloudy'];
  const pending = weather === undefined;

  return (
    <section
      aria-labelledby="today-heading"
      lang={i18n.resolvedLanguage}
      className="portal-container py-10 sm:py-24"
    >
      <h2 id="today-heading" className="section-title">
        {t('today.heading')}
      </h2>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-[1.15fr_1fr_1fr]">
        <div
          aria-busy={pending}
          className="reveal relative flex flex-col overflow-hidden rounded-3xl bg-linear-to-br from-primary-600 to-primary-800 p-5 sm:min-h-96 text-white sm:p-8"
        >
          <SkyIcon
            aria-hidden="true"
            strokeWidth={1.25}
            className={`sky-float absolute -top-4 -right-6 size-40 sm:size-52 fill-current ${
              weather?.sky === 'clear' ? 'text-accent-300' : 'text-white/20'
            }`}
          />
          <h3 className="text-xl font-bold">{t('today.weatherTitle')}</h3>
          {weather ? (
            <>
              <p className="mt-2 text-7xl sm:mt-4 sm:text-8xl leading-none font-extrabold tracking-tighter tabular-nums">
                {weather.temperature}°
              </p>
              <p className="mt-2 text-xl font-semibold">
                {t(`today.sky.${weather.sky}`)}
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-white/90">
                <Wind size={18} aria-hidden="true" />
                {t('today.wind', { speed: weather.wind })}
              </p>
              <ul className="mt-auto grid grid-cols-3 gap-2 pt-4 sm:pt-6">
                {weather.days.map(({ date, sky, high, rain }) => {
                  const Icon = skyIcons[sky];
                  return (
                    <li key={date} className="rounded-2xl bg-white/12 p-3">
                      <p className="text-sm font-semibold capitalize">
                        {new Intl.DateTimeFormat(locale, {
                          weekday: 'short',
                        }).format(new Date(`${date}T00:00`))}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-xl font-bold tabular-nums">
                        <Icon size={20} aria-hidden="true" />
                        {high}°
                      </p>
                      <p className="text-xs text-white/90">
                        {t('today.rain', { percent: rain })}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p role="status" className="mt-6 max-w-52 text-lg text-white/90">
              {t(pending ? 'today.loading' : 'today.unavailable')}
            </p>
          )}
        </div>

        <div className="reveal">
          <SeaNow />
        </div>

        <div className="reveal card p-5 sm:p-8">
          <FerryFares />
        </div>
      </div>
      <p className="mt-5 max-w-4xl text-sm text-gray-600">
        {t('today.caution')}{' '}
        <a
          href="https://www.pagasa.dost.gov.ph/"
          className="portal-link inline-flex items-center gap-1 font-semibold"
        >
          {t('today.pagasa')}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>{' '}
        ·{' '}
        <a href="https://open-meteo.com/" className="portal-link">
          Open-Meteo
        </a>{' '}
        (
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          className="portal-link"
        >
          CC BY 4.0
        </a>
        )
      </p>
    </section>
  );
}
