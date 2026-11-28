import React from 'react';

const BLEED_BOTTOM_PX = 20;

function stopAt(fraction) {
  if (fraction <= 0) return '0%';
  const pct = Number((fraction * 100).toFixed(1));
  const offset = Number((fraction * BLEED_BOTTOM_PX).toFixed(1));
  return `calc(${pct}% - ${offset}px)`;
}

function createBandMask(start, holdStart, holdEnd, fadeEnd) {
  const stops = [
    `transparent ${stopAt(start)}`,
    `black ${stopAt(holdStart)}`
  ];

  if (fadeEnd != null) {
    stops.push(`black ${stopAt(holdEnd)}`);
    stops.push(`transparent ${stopAt(fadeEnd)}`);
  } else {
    stops.push('black 100%');
  }

  return `linear-gradient(to bottom, ${stops.join(', ')})`;
}

const PROGRESSIVE_BLUR_LAYERS = [
  { blur: '0.5px', mask: createBandMask(0, 0.22, 0.42, 0.62) },
  { blur: '1px', mask: createBandMask(0.12, 0.36, 0.56, 0.76) },
  { blur: '2px', mask: createBandMask(0.28, 0.52, 0.72, 0.9) },
  { blur: '4px', mask: createBandMask(0.44, 0.68, 0.86, 1) },
  { blur: '6.5px', mask: createBandMask(0.6, 0.84) },
  { blur: '9px', mask: createBandMask(0.76, 1) }
];

export default function BottomLiquidGlass() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 bottom-0 h-12 sm:h-14 z-30 pointer-events-none select-none"
    >
      {PROGRESSIVE_BLUR_LAYERS.map((layer) => (
        <div
          key={layer.blur}
          className="absolute -inset-x-6 top-0 -bottom-5"
          style={{
            backdropFilter: `blur(${layer.blur})`,
            maskImage: layer.mask
          }}
        />
      ))}
    </div>
  );
}
