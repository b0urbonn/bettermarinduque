import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import SEO from '../components/SEO';
import headerPhoto from '../assets/moriones-header.jpg';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import { storiesVideos, videoEmbed, type StoryVideo } from '../data/stories';
import { formatPartialDate } from '../lib/transparencyFormat';
import { contactMailto } from '../data/navigation';

const SUGGEST_URL = `${contactMailto}?subject=Suggest%20a%20story`;

function VideoModal({
  video,
  onClose,
}: {
  video: StoryVideo;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const embed = videoEmbed(video.url);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-primary-950/80 p-4 backdrop-blur-sm motion-safe:animate-in motion-safe:fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div
        className="card w-full max-w-3xl overflow-hidden p-0 motion-safe:animate-in motion-safe:zoom-in-95"
        onClick={e => e.stopPropagation()}
      >
        <div className="relative aspect-video w-full bg-primary-950">
          {embed?.embedUrl ? (
            <iframe
              src={embed.embedUrl}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 size-full"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-primary-900 p-6 text-center text-white">
              <Play className="size-14" aria-hidden="true" />
              <div>
                <p className="font-display text-lg font-extrabold">
                  {embed?.platformLabel ?? 'External video'}
                </p>
                <p className="mt-1 text-sm text-white/80">
                  This video plays on{' '}
                  {embed?.platformLabel ?? 'the source site'} — tap below to
                  watch it.
                </p>
              </div>
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-white text-primary-800 hover:bg-primary-50"
              >
                Watch now
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-2xl font-bold text-primary-950">
                {video.title}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-700">
                {video.date && <span>{formatPartialDate(video.date)}</span>}
                {video.date && video.source && (
                  <span aria-hidden="true">·</span>
                )}
                {video.source && <span>{video.source}</span>}
                {embed && (
                  <>
                    {(video.date || video.source) && (
                      <span aria-hidden="true">·</span>
                    )}
                    <span className="font-semibold text-primary-700">
                      {embed.platformLabel}
                    </span>
                  </>
                )}
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:bg-gray-100"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          {video.description && (
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              {video.description}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Watch on {embed?.platformLabel ?? 'the source site'}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Stories() {
  const [active, setActive] = useState<StoryVideo | null>(null);

  return (
    <>
      <SEO
        title="Stories"
        description="Stories and videos about Marinduque — announcements, events, and moments from the province and its communities."
        keywords="Marinduque stories, Marinduque videos, province updates"
      />
      <PageHeader
        photo={headerPhoto}
        eyebrow="Videos"
        title="Stories"
        description="Watch stories and videos about Marinduque — announcements, events, and moments from the province and its communities. Select a video to watch."
        breadcrumbItems={[{ label: 'Home', href: '/' }, { label: 'Stories' }]}
      />
      <Section>
        {storiesVideos.length === 0 ? (
          <div className="max-w-2xl">
            <h2 className="section-title">No stories yet</h2>
            <p className="mt-4 leading-relaxed text-gray-800">
              Videos will appear here once they are added. If you have a public
              video about Marinduque, suggest it and we will take a look.
            </p>
            <a href={SUGGEST_URL} className="btn btn-secondary mt-6">
              Suggest a story
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        ) : (
          <ul className="divide-y divide-gray-300">
            {storiesVideos.map(video => {
              const embed = videoEmbed(video.url);
              const cover = video.cover ?? embed?.thumbnailUrl;
              return (
                <li key={video.url} className="py-10 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setActive(video)}
                    className="group grid w-full cursor-pointer gap-6 text-left lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-center lg:gap-14"
                    aria-label={`Watch: ${video.title}`}
                  >
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-primary-950">
                      {cover ? (
                        <img
                          src={cover}
                          alt=""
                          loading="lazy"
                          className="absolute inset-0 size-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-primary-900" />
                      )}
                      <div className="absolute inset-0 bg-primary-950/20 transition-colors duration-200 group-hover:bg-primary-950/10" />
                      <span className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                        <span className="flex size-16 items-center justify-center rounded-full bg-accent-300 text-primary-950 transition-colors duration-200 group-hover:bg-white">
                          <Play
                            className="ml-1 size-7 fill-current"
                            aria-hidden="true"
                          />
                        </span>
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-3xl leading-tight font-bold text-primary-950 underline-offset-4 group-hover:underline sm:text-4xl">
                        {video.title}
                      </h2>
                      {video.description && (
                        <p className="mt-4 leading-relaxed text-gray-800">
                          {video.description}
                        </p>
                      )}
                      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-700">
                        {video.date && (
                          <span>{formatPartialDate(video.date)}</span>
                        )}
                        {video.date && video.source && (
                          <span aria-hidden="true">·</span>
                        )}
                        {video.source && <span>{video.source}</span>}
                        {embed && (
                          <>
                            {(video.date || video.source) && (
                              <span aria-hidden="true">·</span>
                            )}
                            <span className="font-semibold text-primary-700">
                              {embed.platformLabel}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Section>
      <Section className="bg-sand-100">
        <div className="grid gap-5 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <h2 className="text-3xl leading-tight font-bold text-primary-950">
            Suggest a story
          </h2>
          <div className="max-w-3xl">
            <p className="leading-relaxed text-gray-800">
              Know a public video about Marinduque — an announcement, event
              recap, or community story? Send us the link and we will consider
              adding it. Only public YouTube, Facebook, and Google Drive videos
              can be embedded on this page.
            </p>
            <a href={SUGGEST_URL} className="btn btn-secondary mt-6">
              Suggest a story by email
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Section>
      {active && <VideoModal video={active} onClose={() => setActive(null)} />}
    </>
  );
}
