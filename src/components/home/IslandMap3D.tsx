import { useEffect, useRef } from 'react';
import { municipalities } from '../../data/municipalities';
import { municipalityBoundaries } from '../../data/municipalityBoundaries';
import { savesData, useMotionAllowed } from '../../lib/useMotion';

type IslandScene = ReturnType<
  typeof import('../../lib/islandScene').createIslandScene
>;

const towns = municipalities.map(({ slug, name, code }) => ({
  slug,
  name,
  ...municipalityBoundaries[code],
}));

/**
 * Draws the 3D map over the flat one. Nothing is downloaded until the map is
 * near, and phones, slow connections and reduced motion keep the flat map.
 */
export default function IslandMap3D({
  selected,
  onSelect,
  onReady,
}: {
  selected: string;
  onSelect: (slug: string) => void;
  onReady: (ready: boolean) => void;
}) {
  const motionAllowed = useMotionAllowed();
  const hostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<IslandScene>(null);
  const latest = useRef({ selected, onSelect });

  useEffect(() => {
    latest.current = { selected, onSelect };
    sceneRef.current?.select(selected);
  }, [selected, onSelect]);

  useEffect(() => {
    const host = hostRef.current;
    const wide = window.matchMedia('(min-width: 768px)').matches;
    if (!host || !motionAllowed || !wide || savesData()) return;

    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import('../../lib/islandScene')
          .then(({ createIslandScene }) => {
            if (cancelled) return;
            sceneRef.current = createIslandScene(
              host,
              towns,
              latest.current.selected,
              slug => latest.current.onSelect(slug)
            );
            onReady(true);
          })
          // Without WebGL the flat map simply stays.
          .catch(() => undefined);
      },
      { rootMargin: '500px' }
    );
    observer.observe(host);

    return () => {
      cancelled = true;
      observer.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
      onReady(false);
    };
  }, [motionAllowed, onReady]);

  return (
    <div
      ref={hostRef}
      className="pointer-events-none absolute inset-0 *:[canvas]:pointer-events-auto"
    />
  );
}
