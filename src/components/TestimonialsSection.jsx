import React, { useState } from 'react';
import { Award, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function TestimonialsSection({ testimonials = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!testimonials || testimonials.length === 0) return null;

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? testimonials.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1));
  };

  const current = testimonials[currentIndex] || testimonials[0];

  return (
    <section id="testimonials" className="relative w-full bg-[#151515] text-white py-24 sm:py-32 overflow-hidden border-b border-white/10">
      {/* Background Dot Grid in White */}
      <div className="absolute inset-0 opacity-10 bg-dot-pattern-white pointer-events-none" />

      <div className="relative max-w-[1920px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 shadow-sm text-xs font-bold uppercase tracking-wider text-white mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF6036]" />
              <span>Skills &amp; Recognition</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
              Core competencies &amp; <span className="text-[#FF6036]">honors.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-full">
            <Award size={18} className="text-[#FF6036]" />
            <span className="text-lg font-black text-white">9.2 GPA</span>
            <span className="text-sm font-semibold text-white/60">· SVERI B.Tech CSE ’23–’27</span>
          </div>
        </div>

        {/* Active Competency / Honor Card */}
        <div className="bg-[#232323] border border-white/10 rounded-3xl p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl mb-12">
          {/* Subtle Orange Glow Accent */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#FF6036]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col justify-between min-h-[280px]">
            {/* Top Tag */}
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF6036] mb-6">
              <Sparkles size={16} />
              <span>{current.category || current.role}</span>
            </div>

            {/* Title & Description */}
            <h3 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-white mb-5 leading-tight">
              {current.title || current.author}
            </h3>

            <p className="text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed text-white/80 mb-8 max-w-4xl">
              {current.quote}
            </p>

            {/* Skill / Highlight Pills */}
            {Array.isArray(current.items) && current.items.length > 0 && (
              <div className="flex flex-wrap gap-2.5 mb-8">
                {current.items.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs sm:text-sm font-semibold text-white/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Meta Info & Slider Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-white/10">
              <div>
                <h4 className="text-base sm:text-lg font-bold text-white">{current.author}</h4>
                <p className="text-sm text-white/60 font-medium">{current.role}</p>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-4 self-end sm:self-auto">
                <span className="font-mono text-sm font-bold tracking-wider text-white/60">
                  <span className="text-white font-extrabold">{String(currentIndex + 1).padStart(2, '0')}</span> / {String(testimonials.length).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous highlight"
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#FF6036] hover:text-white text-white flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer shadow-sm"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next highlight"
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#FF6036] hover:text-white text-white flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer shadow-sm"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
