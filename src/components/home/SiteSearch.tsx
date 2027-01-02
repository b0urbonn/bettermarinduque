import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Home,
  MapPin,
  Search,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { ResultKind, SearchEntry } from '../../lib/siteSearch';

const icons: Record<ResultKind, typeof Search> = {
  guide: BookOpen,
  town: MapPin,
  barangay: Home,
  page: Compass,
};

export default function SiteSearch() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [found, setFound] = useState<{ query: string; items: SearchEntry[] }>();
  const [open, setOpen] = useState(false);
  const term = query.trim();
  const showing = open && term.length > 1 && found !== undefined;
  const allGuides = '/services?' + new URLSearchParams({ q: term });

  useEffect(() => {
    if (term.length < 2) return;
    let current = true;
    void import('../../lib/siteSearch')
      .then(({ searchSite }) => searchSite(term))
      .then(items => {
        if (current) setFound({ query: term, items });
      })
      // Offline: pressing Search still opens the services page.
      .catch(() => undefined);
    return () => {
      current = false;
    };
  }, [term]);

  // Up and Down move between the box and its results.
  function moveFocus(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      setOpen(false);
      inputRef.current?.focus();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const stops = [
      inputRef.current,
      ...(formRef.current?.querySelectorAll('a') ?? []),
    ];
    const at = stops.indexOf(document.activeElement as HTMLAnchorElement);
    const next = stops[at + (event.key === 'ArrowDown' ? 1 : -1)];
    if (at >= 0 && next) {
      event.preventDefault();
      next.focus();
    }
  }

  return (
    <form
      ref={formRef}
      method="get"
      action="/services"
      role="search"
      aria-label={t('search.label')}
      className="relative max-w-2xl"
      onKeyDown={moveFocus}
      onFocus={() => {
        setOpen(true);
        void import('../../lib/siteSearch').catch(() => undefined);
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onSubmit={event => {
        event.preventDefault();
        void navigate(term ? allGuides : '/services');
      }}
    >
      <label htmlFor="site-search" className="sr-only">
        {t('search.label')}
      </label>
      <div className="flex items-center gap-2 border border-white bg-white pl-3 sm:pl-4 focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-white">
        <Search
          size={22}
          aria-hidden="true"
          className="shrink-0 text-primary-600"
        />
        <input
          ref={inputRef}
          id="site-search"
          name="q"
          type="search"
          autoComplete="off"
          value={query}
          onChange={event => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          placeholder={t('search.placeholder')}
          className="min-h-12 min-w-0 flex-1 bg-transparent text-sm sm:text-lg text-gray-900 placeholder:text-gray-600 focus:outline-none"
        />
        <button
          type="submit"
          aria-label={t('hero.searchButton')}
          className="btn min-h-13 self-stretch bg-primary-900 px-4 text-white hover:bg-primary-950 focus-visible:-outline-offset-4 focus-visible:outline-white sm:px-7"
        >
          <ArrowRight size={20} aria-hidden="true" className="sm:hidden" />
          <span className="max-sm:hidden">{t('hero.searchButton')}</span>
        </button>
      </div>
      <p role="status" className="sr-only">
        {showing && found.query === term
          ? t('search.count', { count: found.items.length })
          : ''}
      </p>
      {showing && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden border border-gray-300 bg-white p-2 text-gray-900 shadow-lg motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-150">
          {found.items.length === 0 && (
            <p className="px-3 py-3">{t('search.empty', { query: term })}</p>
          )}
          <ul>
            {found.items.map(({ kind, title, detail, to }) => {
              const Icon = icons[kind];
              return (
                <li key={to}>
                  <Link
                    to={to}
                    className="flex min-h-13 items-center gap-3 rounded-xl px-3 py-2 hover:bg-primary-50 focus-visible:bg-primary-50 focus-visible:outline-offset-[-2px]"
                  >
                    <Icon
                      size={20}
                      aria-hidden="true"
                      className="shrink-0 text-primary-600"
                    />
                    <span className="min-w-0 flex-1">
                      <span lang="en" className="block truncate font-semibold">
                        {title}
                      </span>
                      <span className="block truncate text-sm text-gray-600">
                        {t(`search.kinds.${kind}`)}
                        {detail && ` · ${detail}`}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            to={allGuides}
            className="mt-1 flex min-h-12 items-center justify-between gap-3 rounded-xl border-t border-gray-100 px-3 font-semibold text-primary-700 hover:bg-primary-50"
          >
            {t('search.all')}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}
    </form>
  );
}
