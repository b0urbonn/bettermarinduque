import type { ExtraProps } from 'react-markdown';
import { telHref } from '../data/hotlines';

type Element = NonNullable<ExtraProps['node']>;
type Parent = { children: Element['children'] };

const phonePattern = /(\(0\d{2}\) \d{3,4}-\d{3,4}|\b09\d{2}-\d{3}-\d{4}\b)/;

function textOf(node: Parent): string {
  return node.children
    .map(child =>
      child.type === 'text'
        ? child.value
        : child.type === 'element'
          ? textOf(child)
          : ''
    )
    .join('');
}

function elementsOf(node: Parent, ...tags: string[]): Element[] {
  return node.children.filter(
    (child): child is Element =>
      child.type === 'element' && tags.includes(child.tagName)
  );
}

// Each cell carries its column name, so phones can show rows as cards.
function labelCells(table: Element) {
  const rows = elementsOf(table, 'thead', 'tbody').flatMap(part =>
    elementsOf(part, 'tr')
  );
  const labels = rows[0] ? elementsOf(rows[0], 'th').map(textOf) : [];
  for (const row of rows.slice(1)) {
    elementsOf(row, 'td').forEach((cell, index) => {
      cell.properties['data-label'] = labels[index];
    });
  }
}

function linkPhones(node: Parent) {
  node.children = node.children.flatMap((child): Element['children'] => {
    if (child.type === 'element') {
      if (child.tagName === 'table') labelCells(child);
      if (child.tagName !== 'a') linkPhones(child);
      return [child];
    }
    if (child.type !== 'text' || !phonePattern.test(child.value)) {
      return [child];
    }
    // split() with a capture group puts every phone number at an odd index.
    return child.value.split(phonePattern).map((value, index) =>
      index % 2
        ? {
            type: 'element',
            tagName: 'a',
            properties: { href: telHref(value), className: ['guide-phone'] },
            children: [{ type: 'text', value }],
          }
        : { type: 'text', value }
    );
  });
}

/** Makes phone numbers callable and labels table cells in service guides. */
export default function rehypeGuide() {
  return (tree: unknown) => linkPhones(tree as Parent);
}
