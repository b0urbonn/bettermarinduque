import { useEffect, useState } from 'react';
import { ImageOff, Pause, Play } from 'lucide-react';
import type { MunicipalitySlug } from '../../data/municipalities';
import {
  municipalityGalleries,
  municipalityPhotos,
} from '../../data/municipalityMedia';

interface PhotoProps {
  slug: MunicipalitySlug;
  priority?: boolean;
  slideshow?: boolean;
}

export default function MunicipalityPhoto({
  slug,
  priority = false,
  slideshow = false,
}: PhotoProps) {
  const photos = slideshow
    ? municipalityGalleries[slug]
    : [municipalityPhotos[slug]];
  const [failed, setFailed] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  // Visitors who ask for less motion start paused but can still press play.
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const live = photos.filter(photo => !failed.includes(photo.src));

  useEffect(() => {
    if (!playing || photos.length < 2) return;

    const interval = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % photos.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [playing, photos.length]);

  if (live.length === 0) {
    return (
      <div
        role="img"
        aria-label={`Photo unavailable: ${photos[0].title}`}
        className="flex size-full flex-col items-center justify-center gap-2 bg-linear-to-br from-primary-800 to-primary-950 p-4 text-center text-white/80"
      >
        <ImageOff size={28} aria-hidden="true" />
        <span className="text-sm font-semibold">{photos[0].title}</span>
        <span className="text-xs">Photo unavailable</span>
      </div>
    );
  }

  if (!slideshow) {
    const photo = live[0];
    return (
      <img
        src={photo.src}
        alt={photo.alt}
        width={1280}
        height={720}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        referrerPolicy="no-referrer"
        style={{ objectPosition: photo.objectPosition ?? 'center' }}
        onError={() => setFailed(current => [...current, photo.src])}
        className={`size-full ${photo.contain ? 'bg-primary-900 object-contain' : 'object-cover'}`}
      />
    );
  }

  return (
    <div className="relative size-full overflow-hidden bg-primary-900">
      {live.map((photo, index) => {
        const position =
          index === activeIndex % live.length
            ? 'translate-x-0 opacity-100'
            : index ===
                ((activeIndex % live.length) - 1 + live.length) % live.length
              ? '-translate-x-full opacity-0'
              : 'translate-x-full opacity-0';
        return (
          <img
            key={photo.src}
            src={photo.src}
            alt={index === activeIndex % live.length ? photo.alt : ''}
            loading={priority && index === 0 ? 'eager' : 'lazy'}
            fetchPriority={priority && index === 0 ? 'high' : 'auto'}
            decoding="async"
            referrerPolicy="no-referrer"
            style={{ objectPosition: photo.objectPosition ?? 'center' }}
            onError={() =>
              setFailed(current =>
                current.includes(photo.src) ? current : [...current, photo.src]
              )
            }
            className={`absolute inset-0 size-full object-cover transition-all duration-[1600ms] ease-in-out motion-reduce:transition-none ${position}`}
          />
        );
      })}
      {live.length > 1 && (
        <div className="absolute right-3 bottom-3 z-10 flex items-center gap-3 rounded-lg bg-primary-950/75 pl-3 text-white">
          <span aria-hidden="true" className="flex gap-1.5">
            {live.map((photo, index) => (
              <span
                key={photo.src}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === activeIndex % live.length
                    ? 'w-5 bg-white'
                    : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </span>
          <button
            type="button"
            lang="en"
            onClick={() => setPlaying(!playing)}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold hover:bg-white/15 focus-visible:outline-white"
          >
            {playing ? (
              <Pause size={16} aria-hidden="true" />
            ) : (
              <Play size={16} aria-hidden="true" />
            )}
            {playing ? 'Pause photos' : 'Play photos'}
          </button>
        </div>
      )}
    </div>
  );
}

export function MunicipalityPhotoCredit({
  slug,
  slideshow = false,
}: {
  slug: MunicipalitySlug;
  slideshow?: boolean;
}) {
  const photos = slideshow
    ? municipalityGalleries[slug]
    : [municipalityPhotos[slug]];
  return (
    <span lang="en">
      {photos.map((photo, index) => (
        <span key={photo.src}>
          {index > 0 && '; '}
          <a href={photo.sourceUrl} className="portal-link">
            {photo.title}
          </a>{' '}
          · {photo.author}
          {photo.license && photo.licenseUrl && (
            <>
              {' · '}
              <a href={photo.licenseUrl} className="portal-link">
                {photo.license}
              </a>
            </>
          )}
          {photo.year && <> · Photo: {photo.year}</>}
        </span>
      ))}
      . Resized and cropped for display.
    </span>
  );
}
