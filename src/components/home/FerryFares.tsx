import { ArrowUpRight, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  ferryBooking,
  ferryFares,
  ferryFaresFrom,
  ferryPorts,
  ferrySource,
} from '../../data/ferry';
import { telHref } from '../../data/hotlines';

export default function FerryFares() {
  const { t, i18n } = useTranslation();
  const from = new Intl.DateTimeFormat(
    i18n.resolvedLanguage === 'fil' ? 'fil-PH' : 'en-PH',
    { dateStyle: 'long' }
  ).format(new Date(`${ferryFaresFrom}T00:00`));

  return (
    <div lang={i18n.resolvedLanguage} className="flex h-full flex-col">
      <h3 className="text-xl font-bold text-primary-950">
        {t('today.ferryTitle')}
      </h3>
      <dl className="mt-3 grid grid-cols-2 gap-2 sm:block sm:divide-y sm:divide-gray-100">
        {ferryFares.map(({ key, amount }) => (
          <div
            key={key}
            className="flex flex-wrap items-center justify-between gap-x-2 rounded-xl max-sm:bg-sand-100 max-sm:px-3 py-2"
          >
            <dt className="text-gray-700">{t(`today.fares.${key}`)}</dt>
            <dd className="text-xl font-bold text-primary-950 tabular-nums">
              ₱{amount}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm text-gray-600">
        {t('today.ferryNote', { date: from })}{' '}
        <a href={ferrySource} className="portal-link">
          Starhorse
        </a>
      </p>
      <div className="mt-auto grid gap-2 pt-4">
        {ferryPorts.map(({ name, number }) => (
          <a
            key={number}
            href={telHref(number)}
            className="flex min-h-12 items-center flex-wrap justify-between gap-x-3 rounded-xl bg-primary-50 px-4 text-sm text-primary-800 hover:bg-primary-100"
          >
            <span className="inline-flex items-center gap-2 font-semibold">
              <Phone size={16} aria-hidden="true" />
              {name}
            </span>
            <span className="font-bold whitespace-nowrap tabular-nums">
              {number}
            </span>
          </a>
        ))}
        <a href={ferryBooking} className="btn btn-primary">
          {t('today.book')}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
