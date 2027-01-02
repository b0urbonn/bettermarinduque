import { ArrowUpRight, MapPinPlus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { placeFormUrl } from '../../data/navigation';

/** Invites residents to add a place to the map through a Google Form. */
export default function SubmitPlace({ className = '' }) {
  const { t, i18n } = useTranslation();

  return (
    <aside
      lang={i18n.resolvedLanguage}
      aria-labelledby="submit-place-heading"
      className={`flex flex-wrap items-center gap-x-5 gap-y-4 bg-primary-100 p-5 text-primary-950 sm:p-6 ${className}`}
    >
      <MapPinPlus
        size={32}
        aria-hidden="true"
        className="shrink-0 text-primary-600 max-sm:hidden"
      />
      <div className="min-w-0 flex-1 basis-72">
        <h3 id="submit-place-heading" className="text-xl font-bold">
          {t('submitPlace.heading')}
        </h3>
        <p className="mt-1 text-sm text-gray-700">
          {t('submitPlace.description')}
        </p>
      </div>
      <a
        href={placeFormUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary max-sm:w-full"
      >
        {t('submitPlace.button')}
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </aside>
  );
}
