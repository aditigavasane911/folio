import React from 'react';

export default function BrandsMarquee({ logos = [] }) {
  // Multiply for seamless loop
  const repeated = [...logos, ...logos, ...logos, ...logos];

  return (
    <section className="w-full bg-white py-14 border-b border-black/10 overflow-hidden select-none">
      <div className="max-w-[1920px] w-full mx-auto px-6 sm:px-10 lg:px-16 mb-8 text-center">
        <span className="text-xs uppercase font-bold tracking-widest text-[#717171]">
          Tools I Use
        </span>
      </div>

      <div className="relative w-full overflow-hidden flex items-center">
        {/* Soft edge fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex shrink-0 animate-marquee-left items-center gap-16 sm:gap-24">
          {repeated.map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 shrink-0 h-12"
            >
              <img
                src={logo.url}
                alt={logo.name}
                className="max-h-9 w-auto object-contain rounded-lg shadow-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
