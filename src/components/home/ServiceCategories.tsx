import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  getCategorySubcategories,
  serviceCategories,
} from '../../data/yamlLoader';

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
      className="portal-container py-10 sm:py-16"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="service-categories-heading" className="section-title">
          {t('services.browse')}
        </h2>
        <Link
          to="/services"
          className="portal-link inline-flex min-h-11 items-center gap-1.5 text-sm font-medium"
        >
          {t('services.viewAll')}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <ul
        lang="en"
        className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-5 md:grid-cols-3 lg:grid-cols-5"
      >
        {categories.map(({ category, slug, description }) => {
          const count = guideCounts[slug];
          return (
            <li key={slug}>
              <Link
                to={`/services?category=${slug}`}
                className="card card-hover group flex h-full flex-col p-4 sm:p-5"
              >
                <h3 className="text-base leading-tight font-bold wrap-anywhere text-primary-950 max-[359px]:text-sm sm:text-xl">
                  {category}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-gray-700 max-sm:hidden">
                  {description}
                </p>
                <p
                  lang={i18n.resolvedLanguage}
                  className="mt-auto flex flex-wrap items-center justify-between gap-x-3 pt-4 text-xs text-gray-600"
                >
                  <span className="inline-flex items-center gap-1.5 font-medium text-primary-600 group-hover:underline">
                    {t('services.explore')}
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                  {count !== undefined && t('services.guideCount', { count })}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
