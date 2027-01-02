import colorPng from '../../assets/brand/bettermarinduque-emblem-v3.png';
import colorWebp from '../../assets/brand/bettermarinduque-emblem-v3.webp';
import onDarkPng from '../../assets/brand/bettermarinduque-emblem-v3-on-dark.png';
import onDarkWebp from '../../assets/brand/bettermarinduque-emblem-v3-on-dark.webp';

interface LogoProps {
  className?: string;
  /** `color` is for white or light backgrounds, `light` for blue or navy. */
  variant?: 'color' | 'light';
}

const sources = {
  color: { png: colorPng, webp: colorWebp },
  light: { png: onDarkPng, webp: onDarkWebp },
};

export default function Logo({ className, variant = 'color' }: LogoProps) {
  const { png, webp } = sources[variant];

  return (
    <picture className="inline-flex shrink-0">
      <source srcSet={webp} type="image/webp" />
      <img
        src={png}
        alt="BetterMarinduque: Marinduque island with a Morion and a gold Philippine sun"
        width={320}
        height={320}
        className={className}
      />
    </picture>
  );
}
