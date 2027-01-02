/** Icon tile colours, given out in order to a list of tiles. */
export const tones = ['bg-primary-100 text-primary-700'] as const;

export const toneFor = (index: number) => tones[index % tones.length];
