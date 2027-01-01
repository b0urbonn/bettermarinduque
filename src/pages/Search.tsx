import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useQueryState } from 'nuqs';
import { Search as SearchIcon } from 'lucide-react';
import { ResultsSkeleton } from '../components/ui/LoadingSkeleton';
import PageHeader from '../components/ui/PageHeader';
import SEO from '../components/SEO';
import { searchClient, SEARCH_INDEX } from '../lib/meilisearch';
import type { SearchHit } from '../lib/meilisearch';

interface SearchResponse {
  query: string;
  results: SearchHit[];
  error?: string;
}

export default function Search() {
  const [query, setQuery] = useQueryState('q', { defaultValue: '' });
  const [response, setResponse] = useState<SearchResponse>();
  const searchTerm = query.trim();
  const currentResponse = response?.query === searchTerm ? response : undefined;
  const results = currentResponse?.results;
  const error = currentResponse?.error;
  const isLoading = Boolean(searchTerm && !currentResponse);

  useEffect(() => {
    if (!searchTerm) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const index = searchClient!.index(SEARCH_INDEX);
        const { hits } = await index.search<SearchHit>(
          searchTerm,
          { limit: 20 },
          { signal: controller.signal }
        );
        if (!controller.signal.aborted) {
          setResponse({ query: searchTerm, results: hits });
        }
      } catch {
        if (!controller.signal.aborted) {
          setResponse({
            query: searchTerm,
            results: [],
            error: 'Search is unavailable. Please try again later.',
          });
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchTerm]);

  return (
    <div lang="en">
      <SEO
        title="Search"
        description="Search across Marinduque services and government information."
      />
      <PageHeader
        title="Search"
        description="Search across Marinduque services and government information."
        breadcrumbItems={[{ label: 'Home', href: '/' }, { label: 'Search' }]}
      />
      <div className="portal-container py-12 sm:py-16">
        <div className="max-w-3xl">
          <div className="relative mb-10">
            <SearchIcon
              className="absolute left-4 top-1/2 size-6 -translate-y-1/2 text-gray-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value || null)}
              aria-label="Search services, departments, guides"
              placeholder="Search services, departments, guides..."
              className="field min-h-16 pl-13 text-lg"
              autoFocus
            />
          </div>

          {error && (
            <div
              role="status"
              className="border-t border-gray-300 py-8 text-lg text-secondary-700"
            >
              {error}
            </div>
          )}

          {isLoading && <ResultsSkeleton label="Searching…" />}

          {!error && results?.length === 0 && (
            <div
              role="status"
              className="border-t border-gray-300 py-8 text-lg text-gray-800"
            >
              No results for{' '}
              <span className="font-medium">&ldquo;{searchTerm}&rdquo;</span>
            </div>
          )}

          {results && results.length > 0 && (
            <div className="motion-safe:animate-fade-in">
              <p role="status" className="text-sm text-gray-600 mb-4">
                {results.length} result{results.length !== 1 ? 's' : ''} for{' '}
                &ldquo;{searchTerm}&rdquo;
              </p>
              <ul className="border-b border-gray-300">
                {results.map(hit => (
                  <li key={hit.id} className="border-t border-gray-300">
                    <Link to={hit.url} className="group block py-6">
                      <p className="text-sm font-semibold text-primary-700">
                        {hit.category}
                      </p>
                      <h2 className="mt-1 text-2xl font-bold text-primary-950 underline-offset-4 group-hover:underline">
                        {hit.title}
                      </h2>
                      {hit.description && (
                        <p className="mt-2 line-clamp-2 leading-relaxed text-gray-700">
                          {hit.description}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!searchTerm && (
            <div className="border-t border-gray-300 py-8 text-lg text-gray-700">
              Start typing to search across services and government information
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
