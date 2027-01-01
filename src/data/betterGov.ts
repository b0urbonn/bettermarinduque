// Names, links and descriptions follow https://about.bettergov.ph/projects/,
// read on January 1, 2027. Every link opened on that date.
export const betterGovProjects = 'https://about.bettergov.ph/projects/';

export interface CivicTool {
  name: string;
  url: string;
  description: string;
}

export const toolGroups: { title: string; tools: CivicTool[] }[] = [
  {
    title: 'For everyday life',
    tools: [
      {
        name: 'ScamCheck',
        url: 'https://scamcheck.ph',
        description:
          'Check a suspicious text, screenshot, or email, and see where to report it.',
      },
      {
        name: 'Flood Watch',
        url: 'https://flood-control.bettergov.ph',
        description:
          'See flood hazards and DPWH flood-control projects on a 3D map.',
      },
      {
        name: 'Kuya J',
        url: 'https://chat.bettergov.ph',
        description:
          'Ask an AI assistant about government services and laws in English, Filipino, or Taglish.',
      },
      {
        name: 'Hotlines PH',
        url: 'https://hotlines.bettergov.ph/',
        description: 'Find emergency numbers across the Philippines.',
      },
      {
        name: 'PlaceCheck',
        url: 'https://placecheck.bettergov.ph/',
        description:
          'Look up hazards, amenities, and population near an address.',
      },
      {
        name: 'Tax Directory',
        url: 'https://taxdirectory.bettergov.ph/#/tax-calculators',
        description: 'Look up Philippine taxes and work out common ones.',
      },
      {
        name: 'Price Guides',
        url: 'https://price-guides.bettergov.ph',
        description: 'Follow market prices, fuel prices, and exchange rates.',
      },
      {
        name: 'BetterGov.ph',
        url: 'https://bettergov.ph',
        description: 'Find national government services, guides, and agencies.',
      },
    ],
  },
  {
    title: 'Follow public money',
    tools: [
      {
        name: 'Budget Portal',
        url: 'https://budget.bettergov.ph',
        description: 'Look through the 2027 national budget line by line.',
      },
      {
        name: 'Transparency Portal',
        url: 'https://transparency.bettergov.ph',
        description:
          'Search procurement, tax, budget, and infrastructure records.',
      },
      {
        name: 'Public Audits',
        url: 'https://audits.bettergov.ph',
        description:
          'Read Commission on Audit reports on agencies and local governments.',
      },
      {
        name: 'Bisto Proyekto',
        url: 'https://bisto.ph',
        description:
          'Monitor and report on government infrastructure projects.',
      },
      {
        name: 'Salaries & Allowances',
        url: 'https://salaries.bettergov.ph/',
        description: 'See audited pay for government executives and boards.',
      },
      {
        name: 'PhilGEPS Browser',
        url: 'https://philgeps.bettergov.ph',
        description: 'Browse government bids and procurement records.',
      },
    ],
  },
  {
    title: 'Laws, officials, and data',
    tools: [
      {
        name: 'Juris.ph',
        url: 'https://juris.ph',
        description: 'Search Supreme Court decisions and Republic Acts.',
      },
      {
        name: 'Batas Watch',
        url: 'https://bills.juris.ph',
        description: 'Track House and Senate bills in the 20th Congress.',
      },
      {
        name: 'SALN Tracker',
        url: 'https://saln.bettergov.ph',
        description:
          'Browse the declared assets and debts of public officials.',
      },
      {
        name: 'Statistics Explorer',
        url: 'https://statistics.bettergov.ph',
        description: 'Find and download official statistics by topic.',
      },
      {
        name: 'Open Data Portal',
        url: 'https://data.bettergov.ph',
        description: 'Download public datasets for research and reuse.',
      },
      {
        name: 'OpenBayan',
        url: 'https://openbayan.org',
        description: 'Discover open-source projects for public services.',
      },
    ],
  },
];

export const featuredTools = toolGroups[0].tools.slice(0, 4);

export const nearbyPortals = [
  { name: 'Oriental Mindoro', url: 'https://betterorientalmindoro.org' },
  { name: 'Calapan City', url: 'https://bettercalapan.org' },
  { name: 'Puerto Princesa City', url: 'https://betterpuertoprincesa.org' },
  { name: 'Aborlan, Palawan', url: 'https://betteraborlan.org' },
  {
    name: 'Concepcion, Romblon',
    url: 'https://betterconcepcion.vercel.app',
  },
];
