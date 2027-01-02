# BetterMarinduque logo

One logo, with colours that fit each background. Never put it in a white box.

| Background             | File                | Colours                                                     |
| ---------------------- | ------------------- | ----------------------------------------------------------- |
| White or light         | `color.svg`         | Blue island, gold sun, white Morion                         |
| Blue, navy or dark     | `color-on-dark.svg` | White island, gold sun, background shows through the Morion |
| Light, one colour only | `blue.svg`          | All blue                                                    |
| Dark, one colour only  | `white.svg`         | All white                                                   |

The `small-*.svg` files are the same four without the face. Use them for tiny
sizes, such as the favicon, where the face cannot be read.

**Rule:** the island is always blue (`#0a44bd`) or white. Gold is only for the
sun.

## On the website

- `src/components/brand/Logo.tsx`: `variant="color"` on light backgrounds,
  `variant="light"` on dark ones.
- `src/assets/brand/bettermarinduque-emblem-v3.*`: from `color.svg`.
- `src/assets/brand/bettermarinduque-emblem-v3-on-dark.*`: from
  `color-on-dark.svg`.
- `public/favicon-32.png`, `public/apple-touch-icon.png` and
  `public/icon-512.png`: the on-dark logo on a blue tile. When these change,
  raise the `?v=` number in `index.html` and `src/components/SEO.tsx`.

## Old files, kept as history

- `morion-reference-preview.png`: the approved drawing before this set (v2).
- `approved-logo.png`: the earlier side-view idea.
- `bettermarinduque-emblem-v2.*` and `bettermarinduque-logo.*` in
  `src/assets/brand/`.

Do not run `scripts/export-approved-logo.py` or `scripts/process-logo.py`. They
are for the old logos and would overwrite the new icons in `public/`.
