import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  // A new page slides in. The first page appears at once.
  const shownPath = useRef(pathname);
  useLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.getElementById('main-content')?.animate(
      [
        { opacity: 0, transform: 'translateY(1.25rem)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 380, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
    );
  }, [pathname]);

  useEffect(() => {
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (hash) {
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: 'start' });
        } else {
          window.scrollTo(0, 0);
        }
      });
      return () => cancelAnimationFrame(frame);
    }

    if (changedPage) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
