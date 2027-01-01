// The full text of every service guide. Import this lazily so it is only
// downloaded once someone searches.
const files = import.meta.glob<string>('../../content/services/*/*.md', {
  // The extra flag keeps all guides in this one chunk instead of one each.
  query: '?raw&search',
  import: 'default',
  eager: true,
});

/** Guide text keyed by `category/slug`, without link URLs. */
export const guideText: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, markdown]) => [
    path.split('/').slice(-2).join('/').replace(/\.md$/, ''),
    markdown.replace(/\]\([^)]*\)/g, ']'),
  ])
);
