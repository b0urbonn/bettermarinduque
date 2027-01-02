import type { ReactNode } from 'react';
import aerial from '../../assets/aerial-header.jpg';
import Breadcrumbs from './Breadcrumbs';

interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: ReactNode;
  breadcrumbItems?: { label: string; href?: string }[];
  actions?: ReactNode;
  /** Decorative photo beside the title on wider screens. */
  photo?: string;
}

export default function PageHeader({
  title,
  description,
  eyebrow,
  breadcrumbItems,
  actions,
  photo = aerial,
}: PageHeaderProps) {
  return (
    <header>
      <div className="relative isolate overflow-hidden bg-primary-700 text-white">
        {/* Lazy, so phones that hide the photo never download it. */}
        <img
          src={photo}
          alt=""
          loading="lazy"
          className="header-photo absolute inset-y-0 right-0 -z-10 hidden h-full w-[56%] mask-[linear-gradient(to_right,transparent,black_55%)] object-cover md:block"
        />
        <div className="portal-container py-9 md:py-14">
          <div className="hero-rise md:max-w-[56%]">
            {breadcrumbItems && (
              <Breadcrumbs
                items={breadcrumbItems}
                tone="dark"
                className="mb-6"
              />
            )}
            {eyebrow && (
              <div className="eyebrow mb-2 text-white/85">{eyebrow}</div>
            )}
            <h1 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-bold tracking-tight">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-xl leading-relaxed text-white/90">
                {description}
              </p>
            )}
            {actions && (
              <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
