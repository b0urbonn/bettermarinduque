import type { ReactNode } from 'react';

/** Heading and introduction on top, cards at full width below. */
export default function DirectorySection({
  id,
  headingId,
  eyebrow,
  title,
  description,
  aside,
  level = 2,
  children,
}: {
  id?: string;
  headingId: string;
  eyebrow?: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  level?: 2 | 3;
  children: ReactNode;
}) {
  const Heading = level === 2 ? 'h2' : 'h3';
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 outline-none!"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 sm:mb-8">
        <div className="max-w-2xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <Heading
            id={headingId}
            className={
              level === 2
                ? 'section-title scroll-mt-28'
                : 'scroll-mt-28 text-3xl leading-tight font-extrabold tracking-tight text-primary-950'
            }
          >
            {title}
          </Heading>
          {description && (
            <p className="mt-2 text-lg text-gray-700">{description}</p>
          )}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}
