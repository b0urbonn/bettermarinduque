import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

/** A titled block that starts closed on phones and open on wider screens. */
export default function PhoneDisclosure({
  title,
  className,
  children,
}: {
  title: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const [open] = useState(
    () => window.matchMedia('(min-width: 48rem)').matches
  );
  return (
    <details open={open} className={`group/phone ${className ?? ''}`}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          size={24}
          aria-hidden="true"
          className="shrink-0 transition-transform duration-200 group-open/phone:rotate-180 md:group-open/phone:hidden"
        />
      </summary>
      {children}
    </details>
  );
}
