import { provincialWebsite } from './province';
import { PORTAL_URL } from '../lib/budgetApi';

export const mainNavigation = [
  { label: 'Stories', href: '/stories' },
  { label: 'Services', href: '/services' },
  { label: 'Municipalities', href: '/municipalities' },
  { label: 'Government', href: '/government' },
  { label: 'Transparency', href: '/transparency' },
  // The dedicated budget portal (its own site, like budget.betterlaspinas.org).
  { label: 'Budget', href: PORTAL_URL },
  { label: 'About', href: '/about' },
];

export const contactEmail = 'bettermarinduque@proton.me';
export const contactMailto = `mailto:${contactEmail}`;

/** Google Form for adding a place to the map. */
export const placeFormUrl = 'https://forms.gle/dvVRb9EaGGYD1HfD9';

export const repoUrl = 'https://github.com/b0urbonn/bettermarinduque';
export const contributorsUrl = `${repoUrl}/graphs/contributors`;

export const footerNavigation = [
  {
    title: 'Explore',
    links: [
      ...mainNavigation,
      { label: 'Getting to Marinduque', href: '/visit' },
      { label: 'History and culture', href: '/history' },
      { label: 'BetterGov.ph tools', href: '/tools' },
      { label: 'Mobile app', href: '/mobile-app' },
    ],
  },
  {
    title: 'The project',
    links: [
      { label: 'About this project', href: '/about' },
      { label: 'Submit a place', href: placeFormUrl },
      { label: 'Source code on GitHub', href: repoUrl },
      { label: 'Contributors', href: contributorsUrl },
      { label: 'Emergency hotlines', href: '/#hotlines' },
      { label: 'Photo credits', href: '/image-credits.html' },
    ],
  },
  {
    title: 'Sources',
    links: [
      { label: 'Provincial government', href: provincialWebsite },
      {
        label: 'Provincial office directory',
        href: provincialWebsite + '/contact-us/',
      },
      { label: 'BetterGov.ph', href: 'https://bettergov.ph/' },
      { label: 'BetterLGU community', href: 'https://lgu.bettergov.ph/' },
    ],
  },
];
