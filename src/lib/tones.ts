/** Icon tile colours, given out in order to a list of tiles. */
export const tones = [
  'bg-primary-100 text-primary-700',
  'bg-accent-200 text-primary-950',
  'bg-land-light text-primary-900',
  'bg-secondary-100 text-secondary-600',
] as const;

export const toneFor = (index: number) => tones[index % tones.length];
