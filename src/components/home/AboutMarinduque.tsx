import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import morionesParade from '../../assets/marinduque-moriones-parade.jpg';
import { festivalSource } from '../../data/municipalityGuides';

const milestones = [
  {
    year: '1900',
    title: 'The Battle of Pulang Lupa',
    description:
      'On September 13, 1900, Filipino forces defeated an American detachment in Torrijos during the Philippine-American War. The site is a national historical landmark.',
    source: 'NHCP · Ang Labanan sa Pulang Lupa',
    url: 'https://philhistoricsites.nhcp.gov.ph/registry_database/ang-labanan-sa-pulang-lupa/',
  },
  {
    year: '1911',
    title: 'Station Balanacan anchors the Luzon Datum',
    description:
      'A survey point on Mount Mataas in Mogpog became the origin of the Luzon Datum, a reference for mapping and surveying in the Philippines.',
    source: 'NHCP · Station Balanacan',
    url: 'https://philhistoricsites.nhcp.gov.ph/registry_database/station-balanacan/',
  },
  {
    year: '1920',
    title: 'A separate province again',
    description:
      'Act No. 2880 authorized Marinduque’s separation from Tayabas and named Boac as its capital.',
    source: 'Act No. 2880 · Lawphil',
    url: 'https://lawphil.net/statutes/acts/act1920/act_2880_1920.html',
  },
  {
    year: '1921',
    title: 'Provincial founding anniversary',
    description:
      'The provincial government records February 21, 1921 as Marinduque’s establishment date, celebrated every year.',
    source: 'Province of Marinduque · Socio-economic profile',
    url: 'https://marinduque.gov.ph/socio-economic-profile/',
  },
  {
    year: '1996',
    title: 'The Marcopper tailings spill',
    description:
      'On March 24, 1996, mine tailings flooded the Boac River system. The disaster halted mining on the island and led to decades of legal action.',
    source: 'Marcopper settlement tracker',
    to: '/transparency/marcopper-fund',
  },
  {
    year: '2025',
    title: 'A US$100 million settlement',
    description:
      'The Province and Barrick signed a settlement on April 4, 2025, without admission of liability. The Court of Appeals approved it that October.',
    source: 'Follow the settlement fund',
    to: '/transparency/marcopper-fund',
  },
];

const heritage = [
  {
    title: 'Moryonan',
    detail: 'Holy Week',
    description:
      'During the Lenten rites, participants wear carved masks and Roman soldier costumes and reenact the story of Longinus. For many, taking part is a panata, or personal vow. Ask before taking close-up photos, and never lift a mask.',
    source: 'National Museum · Moryonan',
    url: 'https://www.nationalmuseum.gov.ph/exhibitions/nm-marinduque-romblon-area-museum/moryonan/',
  },
  {
    title: 'Kalutang',
    detail: 'Traditional music',
    description:
      'Musicians strike pairs of wooden sticks to make melodies. The tradition is closely associated with Gasan and is recognized as intangible cultural heritage.',
    source: 'National Museum · Kalutang',
    url: 'https://www.nationalmuseum.gov.ph/2022/04/29/kalutang-marinduques-traditional-musical-instrument/',
  },
  {
    title: 'Town festivals',
    detail: 'All year',
    description:
      'Each town has its own celebration: Bila-bila in Boac, Tubaan in Buenavista, Gasang-gasang in Gasan, Kangga in Mogpog, the Seafood Festival in Santa Cruz, and the Torrijos Festival.',
    source: 'Philippine Information Agency',
    url: festivalSource,
  },
];

export default function AboutMarinduque() {
  return (
    <>
      <section aria-labelledby="milestones" className="bg-sand-100">
        <div className="portal-container py-16 sm:py-24">
          <h2 id="milestones" className="section-title">
            Milestones through time
          </h2>
          <ol className="mt-10 sm:mt-14">
            {milestones.map(milestone => (
              <li
                key={milestone.year}
                className="group grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-5 md:grid-cols-[11rem_1.25rem_minmax(0,1fr)] md:gap-x-8"
              >
                <p className="col-start-2 font-display text-5xl leading-none font-bold tracking-tight text-primary-700 tabular-nums md:col-start-1 md:row-start-1 md:text-right md:text-6xl">
                  {milestone.year}
                </p>
                <span
                  aria-hidden="true"
                  className="relative col-start-1 row-span-2 row-start-1 md:col-start-2 md:row-span-1"
                >
                  <span className="absolute top-4 -bottom-4 left-1/2 w-0.5 -translate-x-1/2 bg-primary-500 draw-down group-last:hidden md:top-7 md:-bottom-7" />
                  <span className="absolute top-4 left-1/2 size-4 -translate-x-1/2 rounded-full bg-primary-900 ring-4 ring-sand-100 group-last:bg-accent-300 md:top-6" />
                </span>
                <div className="col-start-2 max-w-2xl pt-3 pb-12 group-last:pb-0 md:col-start-3 md:pt-3.5 md:pb-16">
                  <h3 className="text-2xl font-bold text-primary-950 sm:text-3xl">
                    {milestone.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-gray-800">
                    {milestone.description}
                  </p>
                  {'to' in milestone && milestone.to ? (
                    <Link
                      to={milestone.to}
                      className="portal-link mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold"
                    >
                      {milestone.source}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={milestone.url}
                      className="portal-link mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm"
                    >
                      {milestone.source}
                      <ArrowUpRight
                        size={16}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="living-heritage"
        className="portal-container py-16 sm:py-24"
      >
        <h2 id="living-heritage" className="section-title">
          Living heritage
        </h2>
        <figure className="mt-8 sm:mt-10">
          <img
            src={morionesParade}
            alt="Morions in carved masks and Roman soldier costumes during a Holy Week parade in Marinduque"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover sm:aspect-[2/1]"
          />
          <figcaption className="mt-3 text-sm text-gray-700">
            Moriones parade ·{' '}
            <a href="/image-credits.html" className="portal-link">
              Photo credits
            </a>
          </figcaption>
        </figure>
        <ul className="mt-12 border-b border-gray-300 sm:mt-16">
          {heritage.map(({ title, detail, description, source, url }) => (
            <li
              key={title}
              className="grid gap-3 border-t border-gray-300 py-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16"
            >
              <div>
                <h3 className="text-2xl font-bold text-primary-950">{title}</h3>
                <p className="mt-1 text-sm font-semibold text-accent-700">
                  {detail}
                </p>
              </div>
              <div className="max-w-2xl">
                <p className="leading-relaxed text-gray-800">{description}</p>
                <a
                  href={url}
                  className="portal-link mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm"
                >
                  {source}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
