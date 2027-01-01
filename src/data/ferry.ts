// Starhorse Shipping Lines, Lucena–Balanacan. Read from the company's route
// page on January 1, 2027. Recheck the page before changing any figure.
export const ferrySource =
  'https://starhorse.com.ph/routes/lucena-to-balanacan';
export const ferryBooking = 'https://ferryeasy.ph/';
export const ferryFaresFrom = '2026-10-23';

export const ferryFares = [
  { key: 'regular', amount: 600 },
  { key: 'student', amount: 480 },
  { key: 'senior', amount: 430 },
  { key: 'half', amount: 300 },
] as const;

export const ferryPorts = [
  { name: 'Lucena', number: '0995-515-9319' },
  { name: 'Balanacan', number: '0995-515-9317' },
] as const;
