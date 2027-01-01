import { Ship } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useIslandWeather } from '../../lib/islandWeather';

const wavePath =
  'M0 20 Q 50 0 100 20 T 200 20 T 300 20 T 400 20 T 500 20 T 600 20 T 700 20 T 800 20 V 120 H 0 Z';

function Sea() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-52 max-sm:translate-y-8 overflow-hidden"
    >
      <svg
        viewBox="0 0 800 120"
        className="sea-wave absolute bottom-10 h-28 w-[200%] max-w-none fill-primary-400/50 [animation-duration:13s]"
        preserveAspectRatio="none"
      >
        <path d={wavePath} />
      </svg>
      <Ship
        size={84}
        strokeWidth={1.5}
        className="sea-ship absolute bottom-21 left-[52%] max-sm:left-[68%] fill-white text-primary-900"
      />
      <svg
        viewBox="0 0 800 120"
        className="sea-wave absolute -bottom-10 h-28 w-[200%] max-w-none fill-primary-600"
        preserveAspectRatio="none"
      >
        <path d={wavePath} />
      </svg>
    </div>
  );
}

/** Wave height on the ferry route, over an animated sea. */
export default function SeaNow() {
  const { t, i18n } = useTranslation();
  const weather = useIslandWeather();
  const locale = i18n.resolvedLanguage === 'fil' ? 'fil-PH' : 'en-PH';
  const metres = (value: number) =>
    `${value.toLocaleString(locale, { maximumFractionDigits: 1 })} m`;

  return (
    <div
      lang={i18n.resolvedLanguage}
      className="relative h-full min-h-80 overflow-hidden rounded-3xl bg-primary-100 p-5 sm:min-h-96 text-primary-950 sm:p-8"
    >
      <h3 className="text-xl font-bold">{t('today.seaTitle')}</h3>
      <p className="mt-2 text-5xl sm:mt-4 sm:text-6xl leading-none font-extrabold tracking-tight tabular-nums">
        {weather?.waves == null ? '–' : metres(weather.waves)}
      </p>
      <p className="mt-2 font-semibold">{t('today.waves')}</p>
      {weather?.wavesTomorrow != null && (
        <p className="mt-1 text-sm text-primary-900">
          {t('today.wavesTomorrow', {
            height: metres(weather.wavesTomorrow),
          })}
        </p>
      )}
      <Sea />
    </div>
  );
}
