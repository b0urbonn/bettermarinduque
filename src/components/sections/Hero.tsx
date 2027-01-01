import { useRef } from 'react';
import { Pause, Play } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import malindig from '../../assets/mount-malindig.jpg';
import malindigSmall from '../../assets/mount-malindig-small.jpg';
import {
  savesData,
  setMotionPaused,
  useMotionAllowed,
  useMotionPaused,
} from '../../lib/useMotion';
import SiteSearch from '../home/SiteSearch';
import HeroWater from './HeroWater';

const popularServices = [
  { label: 'business', to: '/services?category=business' },
  { label: 'health', to: '/services?category=health-services' },
  { label: 'scholarships', to: '/services?q=scholarships' },
];

const cover = 'absolute inset-0 size-full object-cover object-[60%_45%]';

export default function Hero() {
  const { t, i18n } = useTranslation();
  const photo = useRef<HTMLImageElement>(null);
  const motionAllowed = useMotionAllowed() && !savesData();
  const paused = useMotionPaused();

  return (
    <section
      aria-labelledby="home-heading"
      lang={i18n.resolvedLanguage}
      className="relative z-10 px-2 sm:px-4"
    >
      <div className="relative isolate rounded-3xl text-white">
        <div className="absolute inset-0 -z-10 overflow-hidden rounded-3xl bg-primary-900">
          <div className="hero-drift absolute inset-0 brightness-110 saturate-[1.35]">
            <img
              ref={photo}
              src={malindig}
              srcSet={`${malindigSmall} 1000w, ${malindig} 1920w`}
              sizes="100vw"
              alt=""
              fetchPriority="high"
              className={cover}
            />
            {motionAllowed && (
              <HeroWater photo={photo} playing={!paused} className={cover} />
            )}
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-primary-950/75 via-primary-950/15 to-primary-950/10" />
          <div className="absolute inset-0 bg-linear-to-r from-primary-950/80 via-primary-950/40 via-45% to-transparent to-80%" />
        </div>
        <div className="portal-container pt-20 pb-28 sm:pt-24 sm:pb-36">
          <h1
            id="home-heading"
            className="hero-rise max-w-[15ch] text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.03em]"
          >
            {t('hero.heading')}
          </h1>
          <p className="hero-rise mt-5 max-w-xl text-lg text-white/90 [animation-delay:80ms] sm:text-xl">
            {t('hero.subtitle')}
          </p>
          <div className="hero-rise relative z-20 mt-8 [animation-delay:160ms]">
            <SiteSearch />
          </div>
          <p className="mt-5 flex flex-wrap gap-2">
            {popularServices.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className="inline-flex min-h-11 items-center rounded-full bg-primary-950/45 px-4 font-semibold backdrop-blur-sm transition-colors hover:bg-white hover:text-primary-900 focus-visible:outline-white"
              >
                {t(`hero.topics.${label}`)}
              </Link>
            ))}
          </p>
        </div>
        <div className="absolute top-4 right-4 flex items-center gap-2 text-sm">
          <p lang="en" className="rounded-full bg-primary-950/60 px-3 py-1.5">
            <span className="max-sm:hidden">Mount Malindig, Buenavista · </span>
            <a href="/image-credits.html" className="underline">
              Photo credits
            </a>
          </p>
          {motionAllowed && (
            <button
              type="button"
              onClick={() => setMotionPaused(!paused)}
              aria-label={t(paused ? 'hero.playMotion' : 'hero.pauseMotion')}
              title={t(paused ? 'hero.playMotion' : 'hero.pauseMotion')}
              className="inline-flex size-10 items-center justify-center rounded-full bg-primary-950/60 hover:bg-primary-950 focus-visible:outline-white"
            >
              {paused ? (
                <Play size={17} aria-hidden="true" />
              ) : (
                <Pause size={17} aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
