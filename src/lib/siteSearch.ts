// The index behind the home page search. Import this lazily: it holds every
// guide title and all 218 barangays.
import { municipalBarangays } from '../data/municipalBarangays';
import { municipalities } from '../data/municipalities';
import {
  getCategorySubcategories,
  serviceCategories,
} from '../data/yamlLoader';
import { normalizeSearch } from './utils';

export type ResultKind = 'guide' | 'town' | 'barangay' | 'page';

export interface SearchEntry {
  kind: ResultKind;
  title: string;
  detail: string;
  to: string;
  /** Normalized text that a search is matched against. */
  text: string;
}

const pages = [
  [
    'Emergency hotlines',
    '/#hotlines',
    'police fire rescue hospital pulis sunog bumbero sakuna ambulance 911',
  ],
  [
    'Getting to Marinduque',
    '/visit',
    'ferry barko pamasahe fare lucena balanacan starhorse bus biyahe roro travel',
  ],
  [
    'Government offices',
    '/government/departments',
    'opisina kapitolyo capitol department directory tanggapan',
  ],
  [
    'Governor and officials',
    '/government/departments/executive',
    'gobernador governor vice',
  ],
  [
    'Provincial board',
    '/government/departments/legislative',
    'sangguniang panlalawigan board member bokal',
  ],
  [
    'Transparency portal',
    '/transparency',
    'budget pondo funds spending projects dpwh audit',
  ],
  [
    'History and culture',
    '/history',
    'kasaysayan moriones moryonan pulang lupa kultura putong',
  ],
  ['Stories and videos', '/stories', 'video balita'],
  [
    'BetterGov.ph tools',
    '/tools',
    'scam flood baha tax buwis saln law batas ai',
  ],
] as const;

async function buildIndex(): Promise<SearchEntry[]> {
  const { categories } = serviceCategories;
  const indexes = await Promise.all(
    categories.map(({ slug }) => getCategorySubcategories(slug))
  );
  const entries: Omit<SearchEntry, 'text'>[] = [];
  const add = (entry: Omit<SearchEntry, 'text'>, extra = '') =>
    entries.push({
      ...entry,
      text: normalizeSearch(`${entry.title} ${entry.detail} ${extra}`),
    } as SearchEntry);

  indexes.forEach((index, position) => {
    const { category, slug } = categories[position];
    for (const page of index.pages) {
      add(
        {
          kind: 'guide',
          title: page.name,
          detail: category,
          to: `/services/${slug}/${page.slug}`,
        },
        [page.description, ...(page.keywords ?? [])].join(' ')
      );
    }
  });
  for (const [title, to, words] of pages) {
    add({ kind: 'page', title, detail: '', to }, words);
  }
  for (const { slug, name, code, tagline } of municipalities) {
    add({
      kind: 'town',
      title: name,
      detail: tagline,
      to: `/municipalities/${slug}`,
    });
    for (const [barangay] of municipalBarangays[code]) {
      add(
        {
          kind: 'barangay',
          title: barangay,
          detail: name,
          to: `/municipalities/${slug}?${new URLSearchParams({ barangay })}#barangays-${slug}`,
        },
        'barangay brgy'
      );
    }
  }
  return entries as SearchEntry[];
}

let index: Promise<SearchEntry[]> | undefined;

export async function searchSite(query: string, limit = 7) {
  index ??= buildIndex();
  const entries = await index;
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const first = words.join(' ');

  return entries
    .filter(({ text }) => words.every(word => text.includes(word)))
    .map(entry => {
      const title = normalizeSearch(entry.title);
      const score = title.startsWith(first)
        ? entry.kind === 'town'
          ? 0
          : 1
        : title.includes(first)
          ? 2
          : words.some(word => title.includes(word))
            ? 3
            : 4;
      return { entry, score };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map(({ entry }) => entry);
}
