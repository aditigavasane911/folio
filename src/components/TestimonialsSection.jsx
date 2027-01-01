import React from 'react';
import { ArrowUpRight, Globe, Layers, Sparkles } from 'lucide-react';

const SOFTTECH_SITE_URL = 'https://www.softtechsolutionsandtraining.com/';
const SOFTTECH_HIGHLIGHTS = [
  'The Courses We Provide',
  'Workshops & Campus Engagement',
  'Tech Stack We Teach',
  'Awards & Reviews'
];
const SOFTTECH_TAGS = [
  'Official Business Website',
  'Course & Workshop Showcase',
  'Responsive UI Design',
  'Full-Stack Delivery'
];

export default function TestimonialsSection({ services = [] }) {
  return (
    <section
      id="services"
      className="relative w-full bg-white text-[#151515] py-24 sm:py-32 overflow-x-clip border-b border-black/10"
    >
      {/* Subtle Light Dot Grid Background matching About & Projects */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.12]"
        style={{
          backgroundImage: 'radial-gradient(circle, #151515 1.3px, transparent 1.6px)',
          backgroundSize: '24px 24px',
          backgroundPosition: 'center center',
          maskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%)'
        }}
      />

      <div className="relative max-w-[1920px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F7F7] border border-black/10 shadow-sm text-xs font-bold uppercase tracking-wider text-[#151515] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF6036]" />
              <span>Services &amp; Client Work</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#151515]">
              Services I <span className="text-[#FF6036]">provided.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 bg-[#F7F7F7] border border-black/10 px-5 py-3 rounded-full w-fit">
            <Layers size={18} className="text-[#FF6036]" />
            <span className="text-sm font-bold text-[#151515]">Websites</span>
            <span className="text-sm font-semibold text-[#525252]">· AI Workflows · Full-Stack</span>
          </div>
        </div>

        {/* Featured Website Showcase Card (Light Warm Editorial Theme) */}
        <a
          href={SOFTTECH_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit the SoftTech Solutions and Trainings website built by Aditi"
          className="group block bg-[#FFF6F3] border border-[#FFDDD4] hover:border-[#FF6036]/55 rounded-3xl p-7 sm:p-11 lg:p-14 relative overflow-x-clip shadow-[0_12px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_60px_rgba(0,0,0,0.09)] mb-8 sm:mb-10 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#151515] focus-visible:outline-offset-4"
        >
          {/* Subtle Warm Orange Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 bg-[#FF6036]/10 rounded-full blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Details Column */}
            <div className="lg:col-span-7 flex flex-col min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#C83D18] mb-4">
                <Sparkles size={15} />
                <span>Website Built · Client Project</span>
              </div>

              <h3 className="text-2xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-[#151515] mb-4 leading-tight group-hover:text-[#FF6036] transition-colors">
                Softtech Solutions &amp; Trainings Website
              </h3>

              <p className="text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-[#525252] mb-7 max-w-3xl">
                Designed and developed the live official website for Softtech Solutions and Trainings (Pune) — showcasing IT training programs in Java, MERN, Python, and Cloud, campus workshops, student achievements, and placement support across 1,200+ trained students.
              </p>

              <div className="flex flex-wrap gap-2.5 mb-8">
                {SOFTTECH_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full bg-white border border-[#FFDDD4] text-xs sm:text-sm font-semibold text-[#151515] shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-[#FFDDD4]">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF6036] group-hover:bg-[#e04a22] text-white text-sm font-bold transition-colors shadow-sm">
                  <Globe size={16} />
                  <span>Visit Live Website</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="text-xs sm:text-sm font-mono text-[#525252] break-all">
                  softtechsolutionsandtraining.com
                </span>
              </div>
            </div>

            {/* Right Visual Website Frame Column (Light Browser Mockup) */}
            <div className="lg:col-span-5 min-w-0">
              <div className="rounded-2xl bg-white border border-black/10 overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.08)] group-hover:border-[#FF6036]/40 transition-colors">
                {/* Light Browser Address Header */}
                <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#F7F7F7] border-b border-black/8">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <div className="flex-1 min-w-0 px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-mono text-[#525252] truncate text-center">
                    softtechsolutionsandtraining.com
                  </div>
                  <ArrowUpRight size={14} className="text-[#FF6036] shrink-0" />
                </div>

                {/* Live Site Snapshot Content */}
                <div className="p-6 sm:p-7 bg-gradient-to-br from-white to-[#FFF6F3] text-[#151515]">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-16 h-16 aspect-square rounded-2xl bg-white border border-black/10 p-1.5 shadow-sm shrink-0">
                      <img
                        src="/images/softtech-logo.png"
                        alt="Softtech Solutions and Training official logo"
                        width="64"
                        height="64"
                        className="w-full h-full object-contain block rounded-xl"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF6036]/12 text-[#C83D18] text-[10px] font-black uppercase tracking-wider mb-1">
                        <span>1,200+ Students Trained</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-black tracking-tight text-[#151515] leading-snug">
                        Softtech Solutions &amp; Trainings
                      </h4>
                      <p className="text-xs font-medium text-[#525252]">
                        IT Training · Internships · Placement Support
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SOFTTECH_HIGHLIGHTS.map((item) => (
                      <div
                        key={item}
                        className="px-3 py-2.5 rounded-xl bg-white border border-black/8 text-xs font-bold text-[#151515] shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </a>

        {/* Services Provided Cards Grid (White Theme) */}
        {Array.isArray(services) && services.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service) => (
              <div
                key={service.id || service.title}
                className="bg-white border border-black/10 hover:border-[#FF6036]/45 rounded-3xl p-7 sm:p-9 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="text-xs font-black uppercase tracking-widest text-[#C83D18]">
                      {service.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#737373]">
                      {service.id}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#151515] mb-3 leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#525252] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {Array.isArray(service.items) && service.items.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.items.map((item) => (
                        <span
                          key={item}
                          className="px-3.5 py-1.5 rounded-full bg-[#F7F7F7] border border-black/8 text-xs font-semibold text-[#151515]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {service.deliverableNote && (
                  <div className="pt-5 border-t border-black/8 text-xs font-semibold uppercase tracking-wider text-[#626262]">
                    {service.deliverableNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
