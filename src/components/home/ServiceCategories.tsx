import { useEffect, useState } from 'react';
import { FileText, Search } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  getCategorySubcategories,
  serviceCategories,
} from '../../data/yamlLoader';
import { contentIcons } from '../../lib/contentIcons';
import { toneFor } from '../../lib/tones';

const categories = serviceCategories.categories;

export default function ServiceCategories() {
  const { t, i18n } = useTranslation();
  const [guideCounts, setGuideCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let current = true;
    void Promise.all(
      categories.map(category => getCategorySubcategories(category.slug))
    ).then(indexes => {
      if (!current) return;
      setGuideCounts(
        Object.fromEntries(
          indexes.map((index, position) => [
            categories[position].slug,
            index.pages.length,
          ])
        )
      );
    });
    return () => {
      current = false;
    };
  }, []);

  return (
    <section
      aria-labelledby="service-categories-heading"
      lang={i18n.resolvedLanguage}
      className="portal-container pb-10 sm:pb-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-2xl">
          <h2 id="service-categories-heading" className="section-title">
            {t('services.browse')}
          </h2>
          <p className="mt-3 text-lg text-gray-700 max-sm:hidden">
            {t('services.browseDescription')}
          </p>
        </div>
        <Link to="/services" className="btn btn-primary">
          <Search size={18} aria-hidden="true" />
          {t('services.viewAll')}
        </Link>
      </div>
      <ul
        lang="en"
        className="mt-6 grid grid-cols-2 sm:mt-8 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5"
      >
        {categories.map(({ category, slug, icon }, index) => {
          const Icon = contentIcons[icon] ?? FileText;
          const count = guideCounts[slug];
          return (
            <li key={slug} className="reveal">
              <Link
                to={`/services?category=${slug}`}
                className="card card-hover group flex h-full flex-col justify-between gap-3 p-4 max-[359px]:p-3 sm:min-h-52 sm:gap-5 sm:p-6"
              >
                <span
                  className={`inline-flex size-11 items-center justify-center rounded-xl sm:size-14 sm:rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${toneFor(index)}`}
                >
                  <Icon size={28} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>
                  <h3 className="text-base leading-tight font-bold wrap-anywhere text-primary-950 max-[359px]:text-sm max-[359px]:tracking-tight sm:text-xl">
                    {category}
                  </h3>
                  <p
                    lang={i18n.resolvedLanguage}
                    className="mt-1 text-sm text-gray-600 max-sm:hidden"
                  >
                    {count === undefined
                      ? t('directory.guides')
                      : t('services.guideCount', { count })}
                  </p>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
