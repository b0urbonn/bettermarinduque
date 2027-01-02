// Refreshes src/data/osmPlaces.json: every named public place in Marinduque on
// OpenStreetMap, for the map in the mobile app. Review the diff before commit.
// Usage: node scripts/osm-places.mjs [saved-overpass-answer.json]
import fs from 'node:fs';

const area = '(13.15,121.75,13.62,122.25)';
const keys = [
  'amenity',
  'shop',
  'tourism',
  'historic',
  'leisure',
  'healthcare',
  'office',
  'natural"~"^(beach|peak|cave_entrance)$',
  'waterway"="waterfall',
  'aeroway"="aerodrome',
  'highway"="bus_stop',
  'man_made"="lighthouse',
];
const query = `[out:json][timeout:45];(${keys
  .map(key => `nwr[name]["${key}"]${area};`)
  .join('')});out center tags;`;

const kinds = {
  visit:
    /^(tourism=(museum|attraction|viewpoint|artwork)|historic=|natural=|waterway=|man_made=lighthouse|leisure=(park|nature_reserve))/,
  stay: /^(tourism=(guest_house|hotel|hostel|chalet|motel|camp_site)|leisure=(resort|beach_resort))/,
  food: /^(amenity=(restaurant|fast_food|cafe|food_court)|shop=(bakery|confectionery))/,
  school: /^amenity=(school|college|university|kindergarten)/,
  church: /^amenity=place_of_worship/,
  health:
    /^(amenity=(hospital|clinic|doctors|dentist|pharmacy|health_post)|shop=chemist|healthcare=)/,
  money:
    /^(amenity=(bank|atm|bureau_de_change)|shop=(pawnbroker|money_lender))/,
  fuel: /^amenity=fuel/,
  terminal: /^(amenity=(bus_station|taxi)|highway=bus_stop)/,
  transport: /^(amenity=ferry_terminal|aeroway=)/,
  office: /^(office=government|amenity=(townhall|post_office|courthouse))/,
  shop: /^(amenity=marketplace|shop=)/,
};
// Descriptions that mappers typed as names, and names that say nothing.
const vague =
  /^(beach|small beach|tiny beach|white sand beach|beach resort|hilltop|grassy|road crossing|view (at|to)|water falls over|unpassable|hot spring collection|dark hill|waiting shed|x|xyz|furniture|petshop|jesus go|dental clinic|lucky shop|natilus|aguaviva|rizal|ricardo m|sea of clouds|maniuaya|dr\.|paula lim$|dalagita)\b.*$/i;

// Many private homes here are tagged as guest houses under a person's name.
// Never publish those: a place to stay has to be named like a business.
const lodging =
  /\b(hotel|inn|resorts?|lodg(e|ing)|pension(ne)?|hostel|guest ?house|homestay|resthouse|beach|hideaway|village|sanctuary|cottages?|transient|suites|apartelle|playa amara|residencia de palo maria|casa al mare|tahanan sa isok)\b/i;

const saved = process.argv[2];
const answer = saved
  ? JSON.parse(fs.readFileSync(saved, 'utf8'))
  : await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: { 'User-Agent': 'places-check/1.0' },
      body: new URLSearchParams({ data: query }),
    }).then(reply => {
      if (!reply.ok) throw new Error(`Overpass answered ${reply.status}`);
      return reply.json();
    });

const places = [];
for (const { tags, lat, lon, center } of answer.elements) {
  const facts = Object.entries(tags).map(([key, value]) => `${key}=${value}`);
  const kind = Object.keys(kinds).find(id =>
    facts.some(f => kinds[id].test(f))
  );
  const name = tags.name.trim().replace(/\s+/g, ' ');
  if (!kind || vague.test(name) || tags.disused || /jail/i.test(name)) continue;
  if (kind === 'stay' && !lodging.test(name)) continue;
  const spot = center ?? { lat, lon };
  // The same place is often drawn twice: as a point and as a building.
  const twin = places.some(
    other =>
      other.name.toLowerCase() === name.toLowerCase() &&
      Math.hypot(other.lat - spot.lat, other.lon - spot.lon) <
        (kind === 'visit' ? 0.02 : 0.003)
  );
  if (!twin)
    places.push({
      kind,
      name,
      lat: +spot.lat.toFixed(5),
      lon: +spot.lon.toFixed(5),
    });
}
places.sort(
  (a, b) => a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name)
);
fs.writeFileSync(
  new URL('../src/data/osmPlaces.json', import.meta.url),
  `[\n${places.map(place => `  ${JSON.stringify(place)}`).join(',\n')}\n]\n`
);
console.log(`${places.length} places`);
