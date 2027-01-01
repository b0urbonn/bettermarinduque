import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Flame,
  Hospital,
  LifeBuoy,
  Phone,
  Shield,
} from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  provincialHotlines,
  publicHospitals,
  telHref,
} from '../../data/hotlines';
import { municipalities } from '../../data/municipalities';
import { municipalityGuides } from '../../data/municipalityGuides';
import { emergencyDirectory } from '../../data/province';
import PhoneDisclosure from '../ui/PhoneDisclosure';

type Town = (typeof municipalities)[number]['slug'];

function savedTown(): Town {
  try {
    const saved = localStorage.getItem('town');
    return municipalities.find(({ slug }) => slug === saved)?.slug ?? 'boac';
  } catch {
    return 'boac';
  }
}

/** One file of contacts that a phone can add to its address book. */
function contactFile(contacts: { name: string; number: string }[]) {
  const cards = contacts.map(({ name, number }) =>
    [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:;${name.replace(/[,;]/g, '\\$&')};;;`,
      `FN:${name.replace(/[,;]/g, '\\$&')}`,
      `TEL;TYPE=VOICE:${telHref(number).replace('tel:', '')}`,
      'END:VCARD',
    ].join('\r\n')
  );
  return new Blob([cards.join('\r\n') + '\r\n'], { type: 'text/vcard' });
}

export default function Hotlines() {
  const { t, i18n } = useTranslation();
  const [slug, setSlug] = useState(savedTown);
  const town = municipalities.find(item => item.slug === slug)!;
  const guide = municipalityGuides[slug];
  const local = [
    { label: t('hotlines.police'), number: guide.police, Icon: Shield },
    { label: t('hotlines.fire'), number: guide.fireStation, Icon: Flame },
    { ...guide.localResponse, Icon: LifeBuoy },
  ];

  function chooseTown(next: Town) {
    setSlug(next);
    try {
      localStorage.setItem('town', next);
    } catch {
      // Private browsing: the choice is simply not remembered.
    }
  }

  function saveContacts() {
    const url = URL.createObjectURL(
      contactFile([
        ...provincialHotlines,
        ...local.map(({ label, number }) => ({
          name: `${town.name} ${label}`,
          number,
        })),
        ...publicHospitals.flatMap(({ name, number }) =>
          number ? [{ name, number }] : []
        ),
      ])
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = `marinduque-hotlines-${slug}.vcf`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section
      id="hotlines"
      aria-labelledby="hotlines-heading"
      lang={i18n.resolvedLanguage}
      className="px-2 sm:px-4"
    >
      <div className="rounded-3xl bg-secondary-600 py-10 text-white sm:py-20">
        <div className="portal-container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 id="hotlines-heading" className="section-title text-white">
                {t('hotlines.heading')}
              </h2>
              <p className="mt-3 text-lg text-white/90">
                {t('hotlines.description')}
              </p>
            </div>
            <a
              href="tel:911"
              className="group inline-flex min-h-16 items-center gap-4 rounded-2xl bg-white px-7 sm:min-h-20 text-secondary-600 transition-transform duration-200 hover:scale-103 focus-visible:outline-white max-sm:w-full max-sm:justify-center"
            >
              <Phone size={32} aria-hidden="true" className="ring-phone" />
              <span className="text-3xl font-extrabold tracking-tight whitespace-nowrap sm:text-4xl">
                {t('navbar.call911')}
              </span>
            </a>
          </div>

          <div
            role="group"
            aria-label={t('hotlines.chooseTown')}
            className="mt-8 grid grid-cols-3 gap-2 sm:mt-10 sm:flex sm:flex-wrap"
          >
            {municipalities.map(item => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={item.slug === slug}
                onClick={() => chooseTown(item.slug)}
                className={`min-h-12 rounded-xl px-1 text-sm font-semibold sm:px-5 sm:text-base transition-colors duration-150 focus-visible:outline-white ${
                  item.slug === slug
                    ? 'bg-white text-secondary-700'
                    : 'bg-secondary-800/60 text-white hover:bg-secondary-800'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <ul
            key={slug}
            className="mt-4 grid gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300 md:grid-cols-3"
          >
            {local.map(({ label, number, Icon }) => (
              <li key={label}>
                <a
                  href={telHref(number)}
                  aria-label={`${town.name} ${label}: ${number}`}
                  className="group flex h-full items-center gap-4 rounded-2xl bg-white p-3 text-gray-900 sm:p-5 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-white"
                >
                  <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-xl bg-secondary-50 text-secondary-600">
                    <Icon size={28} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-gray-600">
                      {town.name} · {label}
                    </span>
                    <span className="block text-2xl font-extrabold tracking-tight whitespace-nowrap tabular-nums">
                      {number}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-x-10 gap-y-2 sm:mt-12 md:gap-y-10 lg:grid-cols-2 lg:gap-16">
            <PhoneDisclosure
              title={
                <h3 className="text-2xl font-bold">{t('hotlines.province')}</h3>
              }
            >
              <ul className="mt-3 divide-y divide-white/20">
                {provincialHotlines.slice(1).map(({ name, number }) => (
                  <li key={name}>
                    <a
                      href={telHref(number)}
                      className="flex min-h-14 flex-wrap items-center justify-between gap-x-4 py-2 hover:underline focus-visible:outline-white"
                    >
                      <span lang="en">{name}</span>
                      <span className="text-xl font-bold tabular-nums">
                        {number}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </PhoneDisclosure>
            <PhoneDisclosure
              title={
                <h3 className="flex items-center gap-2 text-2xl font-bold">
                  <Hospital size={24} aria-hidden="true" />
                  {t('hotlines.hospitals')}
                </h3>
              }
            >
              <ul className="mt-3 divide-y divide-white/20">
                {publicHospitals.map(({ name, location, number }) => (
                  <li
                    key={name}
                    className="flex min-h-14 flex-wrap items-center justify-between gap-x-4 py-2"
                  >
                    <span lang="en">
                      {name}
                      <span className="block text-sm text-white/85">
                        {location}
                      </span>
                    </span>
                    {number ? (
                      <a
                        href={telHref(number)}
                        aria-label={`${name}: ${number}`}
                        className="inline-flex min-h-11 items-center text-xl font-bold tabular-nums hover:underline focus-visible:outline-white"
                      >
                        {number}
                      </a>
                    ) : (
                      <span className="text-sm text-white/90">
                        {t('hotlines.goToEmergencyRoom')}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </PhoneDisclosure>
          </div>

          <div className="mt-6 sm:mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={saveContacts}
              className="btn btn-light min-h-13 px-6 whitespace-normal max-sm:w-full"
            >
              <Download size={19} aria-hidden="true" />
              {t('hotlines.save')}
            </button>
            <Link
              to="/services/health-services/go-to-the-local-hospital-for-treatment-or-confinement"
              className="btn btn-on-dark min-h-13 px-6 whitespace-normal max-sm:w-full"
            >
              {t('hotlines.whatToBring')}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-6 max-w-3xl text-sm text-white/90">
            {t('hotlines.note')}{' '}
            <a
              href={emergencyDirectory}
              className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 focus-visible:outline-white"
            >
              {t('hotlines.verify')}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
