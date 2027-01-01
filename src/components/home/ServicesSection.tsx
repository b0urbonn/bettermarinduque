import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Building2,
  FileText,
  Landmark,
  Search,
} from 'lucide-react';
import { Link, useLocation, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ResultsSkeleton } from '../ui/LoadingSkeleton';
import headerPhoto from '../../assets/shore-header.jpg';
import PageHeader from '../ui/PageHeader';
import { normalizeSearch } from '../../lib/utils';
import OnlineServices from './OnlineServices';
import { citizenCharter, provincialWebsite } from '../../data/province';
import { contentIcons } from '../../lib/contentIcons';
import { toneFor } from '../../lib/tones';
import { levelOrder } from '../../data/levels';
import {
  getCategorySubcategories,
  serviceCategories,
} from '../../data/yamlLoader';

const categories = serviceCategories.categories;

async function loadGuides() {
  const indexes = await Promise.all(
    categories.map(category => getCategorySubcategories(category.slug))
  );
  return indexes.flatMap((index, position) =>
    index.pages.map(page => ({ ...page, category: categories[position] }))
  );
}

function CategoryIcon({
  slug,
  className,
}: {
  slug: string;
  className: string;
}) {
  const index = categories.findIndex(category => category.slug === slug);
  const Icon = contentIcons[categories[index].icon] ?? FileText;
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${toneFor(index)} ${className}`}
    >
      <Icon className="size-1/2" aria-hidden="true" />
    </span>
  );
}

const officialResources = [
  {
    key: 'charter',
    href: citizenCharter,
    external: true,
    Icon: BookOpenCheck,
  },
  {
    key: 'officeDirectory',
    href: provincialWebsite + '/contact-us/',
    external: true,
    Icon: Building2,
  },
  {
    key: 'departments',
    href: '/government',
    external: false,
    Icon: Landmark,
  },
] as const;

type ServiceGuide = Awaited<ReturnType<typeof loadGuides>>[number];

// Guide text is matched from the start of a word, so that a short term such
// as "id" does not match inside "said".
function hasWord(text: string, word: string) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^\\p{L}\\p{N}])${escaped}`, 'u').test(text);
}

// A guide matches on its title and summary, or failing that on its full text.
function matchGuide(guide: ServiceGuide, words: string[], body: string) {
  const heading = normalizeSearch(
    [
      guide.name,
      guide.description,
      guide.category.category,
      ...(guide.keywords ?? []),
    ].join(' ')
  );
  const inHeading = (word: string) => heading.includes(word);
  if (words.every(inHeading)) return { guide, mentionOnly: false };
  if (words.every(word => inHeading(word) || hasWord(body, word))) {
    return { guide, mentionOnly: true };
  }
  return null;
}

export default function ServicesSection() {
  const { t, i18n } = useTranslation();
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const focusGuide =
    typeof state?.focusGuide === 'string' ? state.focusGuide : undefined;
  const [guides, setGuides] = useState<ServiceGuide[]>();
  const query = params.get('q') ?? '';
  const activeCategory = categories.find(
    category => category.slug === params.get('category')
  );
  const activeLevel = levelOrder.find(level => level === params.get('level'));
  const [bodies, setBodies] = useState<Record<string, string>>();
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const searching = words.length > 0;
  const results =
    searching && !bodies
      ? undefined
      : guides
          ?.filter(
            guide =>
              (!activeCategory || guide.category === activeCategory) &&
              (!activeLevel || guide.levels?.includes(activeLevel))
          )
          .map(guide =>
            matchGuide(
              guide,
              words,
              bodies?.[`${guide.category.slug}/${guide.slug}`] ?? ''
            )
          )
          .filter(match => match !== null)
          // Title matches come before guides that only mention the words.
          .sort((a, b) => Number(a.mentionOnly) - Number(b.mentionOnly));
  const ready = results !== undefined;
  const filtering = Boolean(query || activeCategory || activeLevel);

  useEffect(() => {
    if (!searching || bodies) return;
    let current = true;
    import('../../lib/guideText')
      .then(({ guideText }) =>
        Object.fromEntries(
          Object.entries(guideText).map(([key, text]) => [
            key,
            normalizeSearch(text),
          ])
        )
      )
      // Offline or after a redeploy: search titles and summaries only.
      .catch(() => ({}))
      .then(result => {
        if (current) setBodies(result);
      });
    return () => {
      current = false;
    };
  }, [searching, bodies]);

  useEffect(() => {
    let current = true;
    void loadGuides().then(result => {
      if (current) setGuides(result);
    });
    return () => {
      current = false;
    };
  }, []);

  useEffect(() => {
    if (!ready || !focusGuide) return;
    const link = document.getElementById(`service-result-${focusGuide}`);
    link?.focus({ preventScroll: true });
    link?.scrollIntoView({ block: 'center' });
  }, [ready, focusGuide]);

  function updateFilter(name: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  function clearFilters() {
    const next = new URLSearchParams(params);
    next.delete('q');
    next.delete('category');
    next.delete('level');
    setParams(next, { replace: true, preventScrollReset: true });
    document.getElementById('service-search')?.focus();
  }

  return (
    <div lang={i18n.resolvedLanguage}>
      <PageHeader
        photo={headerPhoto}
        title={t('directory.heading')}
        description={t('directory.description')}
        breadcrumbItems={[
          { label: t('navbar.home'), href: '/' },
          { label: t('navbar.services') },
        ]}
      />
      <div className="portal-container pb-8 sm:pb-14">
        <div
          role="search"
          aria-label={t('hero.searchLabel')}
          className="card relative z-10 mt-4 p-4 sm:p-6 md:-mt-10"
        >
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_18rem]">
            <div>
              <label
                htmlFor="service-search"
                className="mb-1.5 block text-sm font-semibold text-gray-800"
              >
                {t('hero.searchLabel')}
              </label>
              <div className="relative">
                <Search
                  size={22}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-primary-700"
                />
                <input
                  id="service-search"
                  type="search"
                  value={query}
                  onChange={event => updateFilter('q', event.target.value)}
                  placeholder={t('hero.searchPlaceholder')}
                  className="field min-h-14 pl-12 text-lg"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="service-category"
                className="mb-1.5 block text-sm font-semibold text-gray-800"
              >
                {t('directory.category')}
              </label>
              <select
                id="service-category"
                value={activeCategory?.slug ?? ''}
                onChange={event => updateFilter('category', event.target.value)}
                className="field min-h-14"
              >
                <option value="">{t('directory.allCategories')}</option>
                {categories.map(({ category, slug }) => (
                  <option key={slug} value={slug} lang="en">
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <div
              role="group"
              aria-label={t('directory.level')}
              className="flex flex-wrap gap-2"
            >
              {[
                undefined,
                ...levelOrder.filter(level => level !== 'national'),
              ].map(level => (
                <button
                  key={level ?? 'all'}
                  type="button"
                  aria-pressed={activeLevel === level}
                  onClick={() => updateFilter('level', level ?? '')}
                  className={`min-h-11 rounded-xl px-4 text-sm font-semibold transition-colors duration-150 ${
                    activeLevel === level
                      ? 'bg-primary-700 text-white'
                      : 'bg-sand-100 text-gray-800 hover:bg-primary-100'
                  }`}
                >
                  {t(level ? `levels.${level}` : 'directory.allLevels')}
                </button>
              ))}
            </div>
            <div className="flex min-h-11 flex-wrap items-center gap-x-4">
              <p role="status" className="text-sm text-gray-700">
                {results
                  ? t('directory.resultCount', { count: results.length })
                  : t('directory.loading')}
              </p>
              {filtering && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="min-h-11 rounded-sm px-1 text-sm font-semibold text-primary-700 underline underline-offset-4"
                >
                  {t('directory.clear')}
                </button>
              )}
            </div>
          </div>
        </div>

        <section
          aria-labelledby="service-results-heading"
          className="mt-10 sm:mt-14"
        >
          <h2
            id="service-results-heading"
            lang={activeCategory ? 'en' : undefined}
            className="section-title"
          >
            {activeCategory?.category ?? t('directory.guides')}
          </h2>
          {i18n.resolvedLanguage === 'fil' && (
            <p className="mt-2 text-gray-700">{t('directory.englishGuides')}</p>
          )}
          {results?.length === 0 && (
            <p className="mt-4 text-lg text-gray-700">
              {t('directory.noResults')}
            </p>
          )}
          {!results && (
            <div className="mt-6">
              <ResultsSkeleton />
            </div>
          )}
          {results && !filtering && (
            <ul
              lang="en"
              className="mt-6 grid gap-4 motion-safe:animate-fade-in sm:mt-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {categories.map(({ category, slug, description }) => (
                <li key={slug} className="card flex flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-4">
                    <CategoryIcon slug={slug} className="size-14 rounded-2xl" />
                    <h3 className="text-xl leading-tight font-bold text-primary-950">
                      {category}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-gray-600 max-sm:hidden">
                    {description}
                  </p>
                  <ul className="mt-3 -mx-2">
                    {results
                      .filter(({ guide }) => guide.category.slug === slug)
                      .map(({ guide }) => (
                        <li key={guide.slug}>
                          <Link
                            id={`service-result-${slug}/${guide.slug}`}
                            to={`/services/${slug}/${guide.slug}`}
                            state={{ serviceSearch: '' }}
                            className="group flex min-h-11 items-center justify-between gap-3 rounded-xl px-2 py-2 text-base leading-snug font-semibold text-primary-800 hover:bg-primary-50"
                          >
                            {guide.name}
                            <ArrowRight
                              size={18}
                              aria-hidden="true"
                              className="shrink-0 text-primary-500 transition-transform duration-200 group-hover:translate-x-1"
                            />
                          </Link>
                        </li>
                      ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
          {results && filtering && (
            <ul
              lang="en"
              className="mt-6 grid gap-4 motion-safe:animate-fade-in sm:mt-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {results.map(({ guide, mentionOnly }) => {
                const { name, slug, category, description, levels } = guide;
                const guideKey = `${category.slug}/${slug}`;
                return (
                  <li key={guideKey}>
                    <Link
                      id={`service-result-${guideKey}`}
                      aria-labelledby={`service-title-${guideKey}`}
                      to={`/services/${guideKey}`}
                      state={{ serviceSearch: params.toString() }}
                      className="card card-hover group flex h-full flex-col p-5 sm:p-6"
                    >
                      <span className="flex items-center gap-3 text-sm text-gray-700">
                        <CategoryIcon
                          slug={category.slug}
                          className="size-10 rounded-xl"
                        />
                        {category.category}
                      </span>
                      <h3
                        id={`service-title-${guideKey}`}
                        className="mt-3 text-xl leading-snug font-bold text-primary-950 underline-offset-4 group-hover:underline"
                      >
                        {name}
                      </h3>
                      {description && (
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-700">
                          {description}
                        </p>
                      )}
                      {mentionOnly && (
                        <p
                          lang={i18n.resolvedLanguage}
                          className="mt-2 text-sm text-gray-600 italic"
                        >
                          {t('directory.mentioned')}
                        </p>
                      )}
                      {levels && (
                        <p
                          lang={i18n.resolvedLanguage}
                          className="mt-4 flex flex-wrap gap-1.5"
                        >
                          {levels.map(level => (
                            <span key={level} className="chip">
                              {t(`levels.${level}`)}
                            </span>
                          ))}
                        </p>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <aside aria-labelledby="official-resources-heading" className="mt-14">
          <h2
            id="official-resources-heading"
            className="text-2xl font-extrabold tracking-tight text-primary-950"
          >
            {t('directory.officialResources')}
          </h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {officialResources.map(({ key, href, external, Icon }) => {
              const Arrow = external ? ArrowUpRight : ArrowRight;
              const content = (
                <>
                  <Icon
                    size={24}
                    className="shrink-0 text-primary-700"
                    aria-hidden="true"
                  />
                  <span className="flex-1">{t(`directory.${key}`)}</span>
                  <Arrow size={18} className="shrink-0" aria-hidden="true" />
                </>
              );
              const className =
                'card card-hover flex min-h-16 items-center gap-3 px-5 py-3 font-semibold text-primary-900';
              return (
                <li key={key}>
                  {external ? (
                    <a href={href} className={className}>
                      {content}
                    </a>
                  ) : (
                    <Link to={href} className={className}>
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>
        <OnlineServices />
      </div>
    </div>
  );
}
