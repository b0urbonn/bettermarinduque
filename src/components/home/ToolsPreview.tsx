import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { featuredTools } from '../../data/betterGov';

export default function ToolsPreview() {
  const { t, i18n } = useTranslation();

  return (
    <section
      aria-labelledby="tools-heading"
      lang={i18n.resolvedLanguage}
      className="bg-sand-100 py-10 sm:py-24"
    >
      <div className="portal-container">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <h2 id="tools-heading" className="section-title">
              {t('tools.heading')}
            </h2>
            <p className="mt-3 text-lg text-gray-700">
              {t('tools.description')}
            </p>
          </div>
          <Link to="/tools" className="btn btn-primary">
            {t('tools.all')}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul
          lang="en"
          className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featuredTools.map(({ name, url, description }) => (
            <li key={url} className="reveal">
              <a
                href={url}
                className="card card-hover group flex h-full flex-col p-4 sm:p-6"
              >
                <span className="flex items-start justify-between gap-3 text-xl font-bold text-primary-950 sm:text-2xl">
                  {name}
                  <ArrowUpRight
                    size={22}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-primary-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="mt-1 text-base text-gray-700 sm:mt-2">
                  {description}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
