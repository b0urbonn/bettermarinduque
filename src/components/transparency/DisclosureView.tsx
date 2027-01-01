import { ExternalLink } from 'lucide-react';
import type { DisclosureTopic } from '../../data/transparency';
import Section from '../ui/Section';
import AmountBar from './AmountBar';

const pesos = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
});

const amountStyle =
  'font-display text-2xl font-bold tracking-tight text-primary-950 sm:text-3xl';
const linkStyle =
  'inline-flex items-center gap-2 font-semibold text-primary-800 underline underline-offset-2';

export default function DisclosureView({ topic }: { topic: DisclosureTopic }) {
  return (
    <>
      <Section>
        <h2 className="section-title">Selected public records</h2>
        <ul className="mt-8 space-y-4">
          {topic.records.map(record => {
            const { comparison } = record;
            const maximum = Math.max(
              0,
              ...(comparison?.figures.map(figure => figure.amount) ?? [])
            );

            return (
              <li
                key={record.title}
                className="card grid gap-x-14 gap-y-6 p-6 sm:p-8 lg:grid-cols-2"
              >
                <div>
                  <p className="eyebrow">{record.period}</p>
                  <h3 className="mt-1 font-display text-2xl leading-tight font-bold text-primary-950">
                    {record.title}
                  </h3>
                  <p className="mt-3 max-w-prose text-gray-700">
                    {record.description}
                  </p>
                </div>
                <div className="space-y-6">
                  {comparison && (
                    <figure>
                      <figcaption className="font-semibold text-gray-900">
                        {comparison.title}
                      </figcaption>
                      <dl className="mt-3 space-y-5">
                        {comparison.figures.map(figure => (
                          <div key={figure.label}>
                            <dt className="text-sm text-gray-700">
                              {figure.label}
                            </dt>
                            <dd>
                              <div className={amountStyle}>
                                {pesos.format(figure.amount)}
                              </div>
                              <AmountBar
                                amount={figure.amount}
                                maximum={maximum}
                                className="mt-2"
                              />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </figure>
                  )}
                  {record.figures && (
                    <dl className="space-y-4">
                      {record.figures.map(figure => (
                        <div key={figure.label}>
                          <dt className="text-sm text-gray-700">
                            {figure.label}
                          </dt>
                          <dd className={amountStyle}>
                            {pesos.format(figure.amount)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <ul className="space-y-3 rounded-2xl bg-sand-100 p-4 text-sm">
                    {[record.source, ...(record.relatedSources ?? [])].map(
                      source => (
                        <li key={source.url}>
                          <p className="text-gray-700">{source.publisher}</p>
                          <a href={source.url} className={linkStyle}>
                            {source.title}
                            <ExternalLink
                              className="size-4 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section className="pt-0 md:pt-0">
        <h2 className="section-title">Find more records</h2>
        <p className="mt-4 max-w-3xl text-gray-700">{topic.nextSteps}</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {topic.directories.map(directory => (
            <li key={directory.url} className="card p-5">
              <a href={directory.url} className={linkStyle}>
                {directory.name}
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-1 max-w-3xl text-gray-700">
                {directory.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
