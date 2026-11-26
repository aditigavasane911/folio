import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function StackCardsSection({ stackCards = [] }) {
  return (
    <section className="relative w-full bg-[#FAFAFA] py-24 sm:py-32 overflow-hidden border-b border-black/10">
      <div className="max-w-[1920px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header matching Framer */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 shadow-sm text-xs font-bold uppercase tracking-wider text-[#151515] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF6036]" />
              <span>Studio Philosophy</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#151515]">
              How we build <span className="text-[#FF6036]">lasting</span> brands.
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#626262] max-w-md">
            Every project starts with research and ends with a system your team can run with: clear rules, flexible assets and work that holds up across every channel.
          </p>
        </div>

        {/* Sticky Stacking Cards with Staggered Offsets */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {stackCards.map((card, idx) => (
            <div
              key={card.number}
              className="sticky bg-white rounded-3xl border border-black/10 p-8 sm:p-12 lg:p-16 shadow-xl overflow-hidden transition-all duration-300"
              style={{
                top: `${96 + idx * 36}px`,
                zIndex: idx + 10
              }}
            >
              {/* Rotating Subtle Glow */}
              <div
                aria-hidden="true"
                className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#FF6036]/10 blur-3xl animate-spin-slow pointer-events-none"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Content Column */}
                <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                  <div>
                    {/* Number Badge & Tag */}
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-4xl sm:text-5xl font-black text-[#FF6036] tracking-tighter">
                        {card.number}
                      </span>
                      <span className="px-3.5 py-1 rounded-full bg-[#F7F7F7] border border-black/5 text-xs font-bold text-[#151515] uppercase tracking-wider">
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#151515] mb-6 leading-tight">
                      {card.title}
                    </h3>

                    <p className="text-lg text-[#626262] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#151515] text-white text-sm font-bold hover:bg-[#FF6036] transition-colors self-start shadow-md"
                  >
                    <span>{card.buttonText || 'Our services'}</span>
                    <ArrowUpRight size={18} />
                  </a>
                </div>

                {/* Right Image Column */}
                <div className="lg:col-span-6">
                  <div className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[400px] border border-black/5 shadow-md group">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
