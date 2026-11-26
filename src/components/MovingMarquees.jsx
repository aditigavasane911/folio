import React from 'react';

export default function MovingMarquees({ marquees }) {
  const defaultOrange = [
    "Type that carries the voice.",
    "Packaging people pick up twice.",
    "Campaigns that start conversations.",
    "Brands built from shelf to screen."
  ];

  const defaultGray = [
    "Identity systems with a point of view.",
    "Small studio, senior craft.",
    "Ideas made to last.",
    "Design that earns its place."
  ];

  const orangeItems = (marquees?.orange && marquees.orange.length) ? marquees.orange : defaultOrange;
  const grayItems = (marquees?.gray && marquees.gray.length) ? marquees.gray : defaultGray;

  // Duplicate for seamless infinite loop
  const repeatedOrange = [...orangeItems, ...orangeItems, ...orangeItems, ...orangeItems];
  const repeatedGray = [...grayItems, ...grayItems, ...grayItems, ...grayItems];

  return (
    <section className="relative w-full overflow-hidden py-12 bg-white flex flex-col gap-6 select-none border-b border-black/10">
      {/* Orange Band (moving left) */}
      <div className="relative w-full bg-[#FF6036] py-5 sm:py-6 overflow-hidden flex items-center shadow-lg -rotate-1 scale-105">
        <div className="flex shrink-0 animate-marquee-left items-center gap-10 whitespace-nowrap">
          {repeatedOrange.map((text, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                {text}
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-white/70 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Charcoal Gray Band (moving right) */}
      <div className="relative w-full bg-[#151515] py-5 sm:py-6 overflow-hidden flex items-center shadow-lg rotate-1 scale-105 border-y border-black/10">
        <div className="flex shrink-0 animate-marquee-right items-center gap-10 whitespace-nowrap">
          {repeatedGray.map((text, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white/95">
                {text}
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF6036] shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
