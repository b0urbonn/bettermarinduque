import { useState } from 'react';
import { municipalities } from '../../data/municipalities';
import { municipalityBoundaries } from '../../data/municipalityBoundaries';
import IslandMap3D from './IslandMap3D';

/** Town picker for dark panels: a flat map, in 3D where the device allows. */
export default function IslandMap({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (slug: string) => void;
}) {
  const [is3D, setIs3D] = useState(false);

  return (
    <div className="relative flex min-w-0 flex-col justify-center">
      <span
        className="absolute top-0 left-0 inline-flex size-9 items-center justify-center rounded-full border border-white/40 text-sm font-bold"
        aria-label="North"
      >
        N
      </span>
      <div className="relative">
        <svg
          viewBox="0 0 440 440"
          role="group"
          aria-label="Map of Marinduque municipalities"
          className={`mx-auto block w-full max-w-[17rem] sm:max-w-[22rem] lg:max-w-[38rem] ${is3D ? 'invisible' : ''}`}
        >
          {municipalities.map(({ code, slug, name }) => {
            const { path } = municipalityBoundaries[code];
            const isSelected = selected === slug;
            return (
              <g
                key={code}
                role="button"
                tabIndex={0}
                aria-label={name}
                aria-pressed={isSelected}
                className="group cursor-pointer focus:outline-none"
                onClick={() => onSelect(slug)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelect(slug);
                  }
                }}
              >
                <path
                  d={path}
                  fillRule="evenodd"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  className={`stroke-primary-900 transition-[fill] duration-300 group-focus-visible:stroke-white group-focus-visible:stroke-[3] ${isSelected ? 'fill-accent-300' : 'fill-land group-hover:fill-land-light'}`}
                />
              </g>
            );
          })}
          {/* Drawn last so that neighbouring towns cannot cover a name. */}
          {municipalities.map(({ code, slug, name }) => {
            const [x, y] = municipalityBoundaries[code].label;
            return (
              <text
                key={code}
                x={x}
                y={y}
                dominantBaseline="central"
                textAnchor="middle"
                aria-hidden="true"
                strokeWidth={4}
                strokeLinejoin="round"
                className={`pointer-events-none text-[14px] font-bold [paint-order:stroke] ${selected === slug ? 'fill-primary-950 stroke-accent-300' : 'fill-primary-950 stroke-land'}`}
              >
                {name}
              </text>
            );
          })}
        </svg>
        <IslandMap3D
          selected={selected}
          onSelect={onSelect}
          onReady={setIs3D}
        />
      </div>
      <p lang="en" className="mt-2 text-center text-sm text-white/80">
        {is3D
          ? 'Select a town to raise it, or drag to turn the island.'
          : 'Tap a town on the map to see its details.'}
      </p>
    </div>
  );
}
