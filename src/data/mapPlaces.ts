import type { MunicipalitySlug } from './municipalities';

// Where offices, hospitals and ports are, for the map in the mobile app.
// Positions and names: OpenStreetMap contributors (ODbL), checked 2027-01-01.
// Only places that OpenStreetMap names are listed; see docs/marinduque-facts.md.

export interface MapPlace {
  kind: 'hospital' | 'police' | 'fire' | 'hall' | 'port' | 'office';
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
];
