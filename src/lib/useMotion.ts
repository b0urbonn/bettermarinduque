import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: no-preference)';
const root = document.documentElement;

function readPaused() {
  try {
    return localStorage.getItem('motion') === 'paused';
  } catch {
    return false;
  }
}

// The stylesheet pauses looping animations while this attribute is set.
if (readPaused()) root.dataset.motion = 'paused';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener('change', onChange);
  window.addEventListener('motionchange', onChange);
  return () => {
    media.removeEventListener('change', onChange);
    window.removeEventListener('motionchange', onChange);
  };
}

/** Whether the visitor's device settings allow animation. */
export const useMotionAllowed = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);

/** Whether the visitor pressed the button that stops moving backgrounds. */
export const useMotionPaused = () =>
  useSyncExternalStore(subscribe, () => root.dataset.motion === 'paused');

export function setMotionPaused(paused: boolean) {
  if (paused) root.dataset.motion = 'paused';
  else delete root.dataset.motion;
  try {
    localStorage.setItem('motion', paused ? 'paused' : 'playing');
  } catch {
    // Private browsing: the choice lasts until the page is closed.
  }
  window.dispatchEvent(new Event('motionchange'));
}

/** Whether the visitor asked their browser to use less mobile data. */
export const savesData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData === true;
