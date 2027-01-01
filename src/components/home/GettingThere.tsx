import { ArrowUpRight, Bus, Plane, Ship, TriangleAlert } from 'lucide-react';
import { gettingThereSource } from '../../data/province';
import FerryFares from './FerryFares';
import SeaNow from './SeaNow';

const route = [
  { place: 'Manila', detail: 'Cubao, Kamias, Buendia, or Turbina terminals' },
  { place: 'Lucena City', detail: 'Port of Lucena, also called Dalahican' },
  { place: 'Balanacan Port', detail: 'Mogpog, Marinduque' },
];

const legs = ['Bus or van · about 3 hours', 'RoRo ferry · about 3 hours'];

const options = [
  {
    Icon: Ship,
    title: 'By sea',
    body: 'Starhorse Shipping Lines and Montenegro Shipping Lines run several RoRo trips a day between Dalahican Port in Lucena and Balanacan Port in Mogpog. You can bring a vehicle on board.',
    note: 'Other ports: Cawit (Boac) and Buyabod (Santa Cruz). A boat link connects General Luna, Quezon, with Santa Cruz via Maniwaya Island.',
  },
  {
    Icon: Plane,
    title: 'By air',
    body: 'Marinduque Airport in Barangay Masiga, Gasan, has no scheduled commercial flights at present — the last Manila service ended in 2023. Plan to arrive by sea.',
    note: 'Air service could resume. Check airline or provincial announcements before planning around a flight.',
  },
  {
    Icon: Bus,
    title: 'Getting around',
    body: 'Arrange onward transport at the port or airport. Jeepneys, vans, and tricycles serve the towns along the island’s main road.',
    note: 'Use the specific destination, not just the town, when asking for directions.',
  },
];

export default function GettingThere() {
  return (
    <section aria-label="Route and transport" className="bg-sand-50">
      <div className="portal-container py-16 sm:py-24">
        <ol
          aria-label="Usual route from Manila"
          className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-0"
        >
          {route.map(({ place, detail }, index) => (
            <li
              key={place}
              className="flex flex-col gap-2 sm:flex-1 sm:flex-row sm:items-start sm:gap-0 sm:last:flex-none"
            >
              <div className="flex items-center gap-4 sm:w-44 sm:flex-col sm:text-center">
                <span
                  aria-hidden="true"
                  className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-extrabold ring-4 ${
                    index === route.length - 1
                      ? 'bg-accent-300 text-primary-950 ring-accent-100'
                      : 'bg-primary-900 text-white ring-primary-100'
                  }`}
                >
                  {index + 1}
                </span>
                <div>
                  <p className="font-display text-2xl leading-tight font-bold text-primary-950">
                    {place}
                  </p>
                  <p className="text-sm text-gray-600">{detail}</p>
                </div>
              </div>
              {index < legs.length && (
                <p className="ml-6 border-l-2 border-dashed border-primary-300 py-3 pl-9 text-sm font-semibold text-primary-800 sm:ml-0 sm:flex-1 sm:border-0 sm:p-0 sm:pt-3 sm:text-center">
                  <span
                    aria-hidden="true"
                    className="mb-2 hidden h-0.5 bg-primary-300 sm:block"
                  />
                  {legs[index]}
                </p>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <SeaNow />
          <div className="card p-6 sm:p-8">
            <FerryFares />
          </div>
        </div>

        <ul className="mt-16 grid gap-10 md:grid-cols-3">
          {options.map(({ Icon, title, body, note }) => (
            <li
              key={title}
              className="flex flex-col border-t-2 border-primary-950 pt-5"
            >
              <h2 className="flex items-center gap-2.5 text-2xl font-bold text-primary-950">
                <Icon size={24} aria-hidden="true" />
                {title}
              </h2>
              <p className="mt-3 flex-1 leading-relaxed text-gray-800">
                {body}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                {note}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-wrap items-start justify-between gap-x-10 gap-y-4 border-y border-gray-300 py-6">
          <p className="flex max-w-3xl gap-3 leading-relaxed text-gray-800">
            <TriangleAlert
              size={22}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-accent-700"
            />
            Sailing times, fares, and trips change and are suspended in bad
            weather. Confirm with the shipping line before you travel, and book
            early for Holy Week, when visitors peak for the Moriones.
          </p>
          <a
            href={gettingThereSource}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 underline underline-offset-4"
          >
            Source: Municipality of Mogpog
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
