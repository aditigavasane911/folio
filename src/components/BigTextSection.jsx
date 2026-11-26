import React from 'react';
import { ArrowUpRight, Laptop } from 'lucide-react';

export default function BigTextSection() {
  return (
    <section id="internship" className="relative w-full bg-white text-[#151515] py-24 sm:py-32 overflow-hidden border-b border-black/10">
      <div className="max-w-[1920px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Heading Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F7F7] border border-black/10 shadow-sm text-xs font-bold uppercase tracking-wider text-[#151515] mb-8">
          <span className="w-2 h-2 rounded-full bg-[#FF6036]" />
          <span>Internship</span>
        </div>

        {/* Large Statement Headline matching Framer */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.04] text-[#151515] mb-16 sm:mb-20 max-w-6xl">
          Real-world industry experience,{' '}
          <span className="text-[#FF6036]">leadership &amp; applied craft</span>.
        </h2>

        {/* Dual Highlight Experience Flash Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Card 1: Google Student Ambassador 2026 */}
          <a
            href="https://developers.google.com/community"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Student Ambassador 2026 - Opens Google Developer Community website"
            className="bg-[#FFF6F3] border border-[#FFDDD4] rounded-3xl p-8 sm:p-12 lg:p-14 flex flex-col justify-between group hover:shadow-2xl hover:border-[#FF6036]/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer block"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-[#151515] flex items-center gap-2">
                  <span>2026</span>
                </span>
                {/* Official Google Multi-Color Logo Badge */}
                <div className="w-13 h-13 sm:w-14 sm:h-14 p-3 rounded-2xl bg-white border border-[#FFDDD4] flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                  <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FF6036]/10 text-[#FF6036] text-xs font-bold uppercase tracking-wider">
                  Ambassadorship &amp; Community
                </span>
                <span className="inline-block px-3 py-1 rounded-full bg-white text-[#626262] border border-[#FFDDD4] text-xs font-semibold">
                  Nov ’26 — Present · Pandharpur, India
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#151515] mb-3 group-hover:text-[#FF6036] transition-colors">
                Google Student Ambassador
              </h3>
              <p className="text-base sm:text-lg text-[#626262] leading-relaxed">
                Google Student Ambassador Program – India. Promoted Google technologies, AI-powered tools, and student-focused initiatives across campus communities while encouraging hands-on enterprise product adoption. Organized workshops, live product demos, and peer-to-peer knowledge sharing.
              </p>
            </div>

            <div className="pt-8 flex items-center justify-between border-t border-[#FFDDD4]/60 mt-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#FF6036]">
                <span>Visit Google Community</span>
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <span className="text-xs text-[#737373] font-medium bg-white/80 px-2.5 py-1 rounded-full border border-[#FFDDD4]">
                developers.google.com ↗
              </span>
            </div>
          </a>

          {/* Card 2: Softtech Solutions and Training */}
          <a
            href="https://www.softtechsolutionsandtraining.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Softtech Solutions and Training - Opens Softtech official website"
            className="bg-[#F7F7F7] border border-black/10 rounded-3xl p-8 sm:p-12 lg:p-14 flex flex-col justify-between group hover:shadow-2xl hover:border-black/25 hover:-translate-y-1 transition-all duration-300 cursor-pointer block"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF6036] text-white text-xs font-bold tracking-wider uppercase shadow-sm">
                  <Laptop size={14} />
                  <span>Industrial Training</span>
                </span>
                {/* Official Softtech Solutions Logo Badge */}
                <div className="w-13 h-13 sm:w-14 sm:h-14 p-1.5 rounded-2xl bg-white border border-black/10 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300 overflow-hidden">
                  <img
                    src="/images/softtech-logo.png"
                    alt="Softtech Solutions & Training Logo"
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-block px-3 py-1 rounded-full bg-black/5 text-[#151515] text-xs font-bold uppercase tracking-wider">
                  AI &amp; Software Engineer Intern
                </span>
                <span className="inline-block px-3 py-1 rounded-full bg-white text-[#626262] border border-black/10 text-xs font-semibold">
                  Aug ’26 — Oct ’26 · Pune (Remote)
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#151515] mb-3 group-hover:text-[#FF6036] transition-colors">
                SoftTech Solutions and Training
              </h3>
              <p className="text-base sm:text-lg text-[#626262] leading-relaxed">
                Built industry-level web applications and backend services integrating REST APIs, LLMs, RAG pipelines, and vector databases. Developed AI-powered workflows in n8n to automate manual processes, alongside database optimization, testing, and debugging.
              </p>
            </div>

            <div className="pt-8 flex items-center justify-between border-t border-black/5 mt-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#151515] group-hover:text-[#FF6036] transition-colors">
                <span>Visit Softtech Website</span>
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <span className="text-xs text-[#737373] font-medium bg-white/80 px-2.5 py-1 rounded-full border border-black/10">
                softtechsolutionsandtraining.com ↗
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
