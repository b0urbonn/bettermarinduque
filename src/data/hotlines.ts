// Province-wide emergency lines and public hospitals. Numbers come from public
// directories and the offices' own pages (checked January 2027); see
// docs/marinduque-facts.md. Always show them with a "verify" note.

export interface Hotline {
  name: string;
  description: string;
  number: string;
  tone: 'urgent' | 'default';
  // Page that shows this number, and the month a person or a check last saw it
  // there. Left out when no page could be opened: see docs/marinduque-facts.md.
  source?: string;
  checked?: string;
}

export const provincialHotlines: Hotline[] = [
  {
    name: 'National Emergency Hotline',
    description: 'Police, fire, and medical emergencies, nationwide',
    number: '911',
    tone: 'urgent',
    source: 'https://ehotlines.e.gov.ph/',
    checked: '2027-01',
  },
  {
    name: 'Philippine Red Cross',
    description: 'National hotline for ambulance and emergency help',
    number: '143',
    tone: 'urgent',
    source: 'https://redcross.org.ph/contact-us/',
    checked: '2027-01',
  },
  {
    name: 'Marinduque PDRRMO',
    description: 'Provincial disaster response and rescue, Capitol, Boac',
    number: '0968-226-5727',
    tone: 'default',
    source: 'https://marinduque.gov.ph/emergency-contacts/',
    checked: '2027-01',
  },
  {
    name: 'Red Cross Marinduque Chapter',
    description: 'Local chapter for blood services and relief',
    number: '0917-826-1395',
    tone: 'default',
    source: 'https://marinduque.gov.ph/emergency-contacts/',
    checked: '2027-01',
  },
  {
    name: 'MARELCO power outages',
    description:
      'Marinduque Electric Cooperative, Ihatub, Boac. Landline (042) 332-2266',
    number: '0998-868-2476',
    tone: 'default',
    source: 'https://marelco.org.ph/contact_us',
    checked: '2027-01',
  },
];

export interface Hospital {
  name: string;
  location: string;
  description: string;
  number?: string;
  source?: string;
  checked?: string;
}

// The province has three government-owned hospitals (provincial
// socio-economic profile).
export const publicHospitals: Hospital[] = [
  {
    name: 'Dr. Damian Reyes Provincial Hospital',
    location: 'Brgy. Santol, Boac',
    description:
      'Level 1 general hospital near the Provincial Capitol, PhilHealth-accredited. For emergencies, go straight to the emergency room.',
  },
  {
    name: 'Santa Cruz District Hospital',
    location: 'Santa Cruz',
    description: 'Government district hospital in Santa Cruz.',
    number: '(042) 754-4306',
    source:
      'https://www.clinicfinderph.com/clinic/santa-cruz-sta-cruz-district-hospital',
    checked: '2027-01',
  },
  {
    name: 'Torrijos Municipal Hospital',
    location: 'Torrijos',
    description: 'Government municipal hospital in Torrijos.',
    number: '(042) 753-0322',
    source:
      'https://mentalhealthph.org/directory/listing/torrijos-municipal-hospital/',
    checked: '2027-01',
  },
];

export function telHref(number: string) {
  const digits = number.replace(/\D/g, '');
  return `tel:${digits.length > 4 ? digits.replace(/^0/, '+63') : digits}`;
}
