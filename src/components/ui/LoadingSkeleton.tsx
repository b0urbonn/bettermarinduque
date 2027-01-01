import type { ReactNode } from 'react';

function LoadingSkeleton({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <>
      {label && (
        <span role="status" className="sr-only">
          {label}
        </span>
      )}
      <div aria-hidden="true" className="motion-safe:animate-skeleton-pulse">
        {children}
      </div>
    </>
  );
}

export function ArticleSkeleton({
  label,
  withContents = false,
}: {
  label: string;
  withContents?: boolean;
}) {
  return (
    <LoadingSkeleton label={label}>
      <div className="mt-4 mb-8 space-y-4 rounded-3xl bg-sand-100 p-6 md:mt-6 md:mb-12 md:p-10">
        <div className="h-4 w-28 rounded bg-gray-200" />
        <div className="h-10 w-3/4 max-w-2xl rounded bg-sand-200 md:h-16" />
      </div>
      <div className="flex flex-col-reverse gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        <div className="w-full max-w-3xl flex-1 space-y-6">
          <div className="space-y-2.5">
            <div className="h-4 rounded bg-gray-200" />
            <div className="h-4 w-5/6 rounded bg-gray-200" />
            <div className="h-4 w-2/3 rounded bg-gray-200" />
          </div>
          <div className="space-y-2.5 border-t border-gray-300 pt-5">
            <div className="mb-4 h-6 w-2/5 rounded bg-sand-200" />
            <div className="h-4 w-11/12 rounded bg-gray-200" />
            <div className="h-4 w-3/4 rounded bg-gray-200" />
          </div>
        </div>
        {withContents && (
          <div className="space-y-4 border-b border-gray-300 pb-5 lg:w-64 lg:border-b-0">
            <div className="h-4 w-24 rounded bg-sand-200" />
            <div className="h-3 w-3/4 rounded bg-gray-200" />
            <div className="h-3 w-1/2 rounded bg-gray-200" />
          </div>
        )}
      </div>
    </LoadingSkeleton>
  );
}

export function ResultsSkeleton({ label }: { label?: string }) {
  return (
    <LoadingSkeleton label={label}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map(row => (
          <div key={row} className="card space-y-3 p-6">
            <div className="h-4 w-24 rounded bg-sand-200" />
            <div className="h-6 w-3/5 max-w-sm rounded bg-gray-200" />
            <div className="h-4 w-5/6 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    </LoadingSkeleton>
  );
}
