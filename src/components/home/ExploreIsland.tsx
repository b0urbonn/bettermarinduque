import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import shore from '../../assets/maniwaya-island-shore.jpg';
import shoreSmall from '../../assets/shore-header.jpg';
import moriones from '../../assets/moriones-header.jpg';

const pages = [
  {
    key: 'visit',
    to: '/visit',
    src: shore,
    srcSet: `${shoreSmall} 1100w, ${shore} 1920w`,
    alt: 'Outrigger boats on the sandy shore of Maniwaya Island, Santa Cruz',
  },
  {
    key: 'history',
    to: '/history',
    src: moriones,
    alt: 'Moriones in carved masks during a Holy Week parade',
  },
];

export default function ExploreIsland() {
  const { t, i18n } = useTranslation();

  return (
    <section
      aria-labelledby="explore-heading"
      lang={i18n.resolvedLanguage}
      className="portal-container pb-10 sm:pb-24"
    >
      <h2 id="explore-heading" className="section-title">
        {t('explore.heading')}
      </h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-[1.5fr_1fr]">
        {pages.map(({ key, to, src, srcSet, alt }) => (
          <li key={key}>
            <Link
              to={to}
              className="group relative isolate flex h-60 flex-col justify-end overflow-hidden rounded-3xl p-4 text-white sm:h-[30rem] sm:p-9"
            >
              <img
                src={src}
                srcSet={srcSet}
                sizes="(min-width: 768px) 46rem, 100vw"
                alt={alt}
                loading="lazy"
                className="photo-drift absolute inset-0 -z-20 size-full object-cover"
              />
              <span className="absolute inset-0 -z-10 bg-linear-to-t from-primary-950/90 via-primary-950/35 to-transparent" />
              <span className="flex items-end justify-between gap-2 text-xl leading-tight sm:justify-start sm:gap-3 font-extrabold tracking-tight sm:text-4xl">
                {t(`explore.${key}.title`)}
                <ArrowRight
                  size={24}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </span>
              <span className="mt-2 block max-w-md text-white/95 max-sm:hidden">
                {t(`explore.${key}.description`)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
