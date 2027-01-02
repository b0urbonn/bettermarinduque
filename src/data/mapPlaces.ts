import type { MunicipalitySlug } from './municipalities';

// Where offices, hospitals and ports are, for the map in the mobile app.
// Positions and names: OpenStreetMap contributors (ODbL), checked 2027-01-01.
// Only places that OpenStreetMap names are listed; see docs/marinduque-facts.md.

export interface MapPlace {
  kind: 'hospital' | 'police' | 'fire' | 'hall' | 'port' | 'office' | 'visit';
  name: string;
  town: MunicipalitySlug;
  lat: number;
  lon: number;
}

const place = (
  kind: MapPlace['kind'],
  town: MunicipalitySlug,
  name: string,
  lat: number,
  lon: number
): MapPlace => ({ kind, town, name, lat, lon });

export const mapPlaces: MapPlace[] = [
  place(
    'hospital',
    'boac',
    'Dr. Damian Reyes Provincial Hospital',
    13.44311,
    121.8287
  ),
  place(
    'hospital',
    'torrijos',
    'Torrijos Municipal Hospital',
    13.31984,
    122.08403
  ),
  place('police', 'boac', 'Boac Police Station', 13.4473, 121.8386),
  place('police', 'mogpog', 'Mogpog Police Station', 13.47353, 121.86272),
  place(
    'police',
    'santa-cruz',
    'Santa Cruz Municipal Police Station',
    13.47628,
    122.02839
  ),
  place('police', 'torrijos', 'Torrijos Police Station', 13.31925, 122.08388),
  place('fire', 'boac', 'Boac Fire Station', 13.44927, 121.83397),
  place('fire', 'torrijos', 'Torrijos Fire Station', 13.32204, 122.0862),
  place('hall', 'boac', 'Boac Municipal Hall', 13.44681, 121.84161),
  place('hall', 'buenavista', 'Buenavista Municipal Hall', 13.25638, 121.94312),
  place('hall', 'gasan', 'Gasan Municipal Building', 13.32416, 121.84653),
  place('hall', 'mogpog', 'Mogpog Municipal Hall', 13.47393, 121.86026),
  place('hall', 'santa-cruz', 'Santa Cruz Town Hall', 13.47616, 122.02832),
  place('port', 'mogpog', 'Balanacan Port', 13.53401, 121.86508),
  place('port', 'boac', 'Cawit Port', 13.38333, 121.82054),
  place('port', 'santa-cruz', 'Buyabod Port', 13.47926, 122.05514),
  place('office', 'boac', 'Marinduque Provincial Capitol', 13.44197, 121.82776),
  place(
    'office',
    'boac',
    'MARELCO (Marinduque Electric Cooperative)',
    13.42296,
    121.82225
  ),
  place(
    'office',
    'boac',
    'Land Transportation Office (LTO)',
    13.44023,
    121.82863
  ),
  place('office', 'boac', 'SSS Boac', 13.44792, 121.84074),
  place(
    'office',
    'boac',
    'Department of Labor and Employment (DOLE) Field Office',
    13.44689,
    121.83064
  ),
  place('office', 'boac', 'DSWD Marinduque', 13.44191, 121.82816),
  place('office', 'boac', 'Register of Deeds, Marinduque', 13.44039, 121.8281),
  // Places to visit. Names match municipalityGuides where it describes them.
  place(
    'visit',
    'boac',
    'National Museum of the Philippines – Marinduque',
    13.44768,
    121.84006
  ),
  place('visit', 'boac', 'Boac Cathedral', 13.44859, 121.8415),
  place('visit', 'boac', 'Duyay Falls', 13.37357, 121.89166),
  place('visit', 'buenavista', 'Malbog Hot Spring', 13.26863, 121.95969),
  place('visit', 'buenavista', 'Mount Malindig', 13.24124, 122.01327),
  place('visit', 'buenavista', 'Bulusukan Falls', 13.29946, 121.95211),
  place('visit', 'gasan', 'Tres Reyes Islands', 13.23746, 121.83664),
  place('visit', 'gasan', 'St. Joseph Parish Church', 13.32316, 121.84768),
  place('visit', 'mogpog', 'Station Balanacan', 13.56008, 121.86884),
  place('visit', 'mogpog', 'Balanacan View Deck', 13.51866, 121.86002),
  place('visit', 'mogpog', 'Paadjao Falls', 13.46637, 121.93697),
  place('visit', 'santa-cruz', 'Maniwaya Island', 13.53494, 122.12737),
  place('visit', 'santa-cruz', 'Palad Sandbar', 13.54242, 122.13536),
  place('visit', 'torrijos', 'Poctoy White Beach', 13.32648, 122.10039),
];
