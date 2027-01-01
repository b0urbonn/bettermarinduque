import { municipalityBoundaries } from '../../data/municipalityBoundaries';

/** Small map of the island with one town filled in. */
export default function TownMap({
  code,
  name,
  className = 'size-20',
}: {
  code: string;
  /** Leave out when the town is already named beside the map. */
  name?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 440 440"
      focusable="false"
      className={`shrink-0 ${className}`}
      {...(name
        ? {
            role: 'img',
            'aria-label': `${name} highlighted on the map of Marinduque`,
          }
        : { 'aria-hidden': true })}
    >
      {Object.entries(municipalityBoundaries).map(([townCode, { path }]) => (
        <path
          key={townCode}
          d={path}
          fillRule="evenodd"
          strokeWidth="5"
          strokeLinejoin="round"
          className={`stroke-white ${
            townCode === code ? 'fill-primary-600' : 'fill-sand-200'
          }`}
        />
      ))}
    </svg>
  );
}
