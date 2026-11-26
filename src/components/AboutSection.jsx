import React, { useEffect, useRef, useState } from 'react';

export default function AboutSection({ brand = {} }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeGpa = brand?.gpa || '9.2';
  const summaryText =
    brand?.summary ||
    'A stubborn learner with huge interest in building things with code, thoughts and knowledge. I love learning, communicating and confidently representing myself. I believe hard work is the key, while smart work is the passkey; carry both.';
  const education = brand?.education || {
    degree: 'B.Tech in Computer Science Engineering',
    school: 'SVERI’s College of Engineering, Pandharpur',
    period: '’23 — ’27'
  };
  const languages = brand?.languages || [
    'English',
    'Hindi',
    'Marathi',
    'Kannada',
    'French'
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full bg-white py-24 sm:py-32 lg:py-36 overflow-hidden border-b border-black/5"
    >
      {/* Exact Framer Background Radial Dot Pattern with Center Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.14,
          backgroundImage: 'radial-gradient(circle, #151515 1.4px, transparent 2px)',
          backgroundSize: '24px 24px',
          backgroundPosition: 'center center',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)'
        }}
      />

      <div className="relative max-w-[1240px] w-full mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-8 lg:gap-[30px]">
          {/* Left Column: Intro (Tag, Heading, Bio, Education & Languages) */}
          <div className="w-full lg:w-[400px] shrink-0 flex flex-col justify-between min-h-auto lg:min-h-[600px]">
            <div>
              {/* Tag Pill */}
              <div
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(24px)',
                  transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-[#FF6036] text-white text-[11px] font-black uppercase tracking-wider mb-6 w-fit shadow-sm"
              >
                ABOUT ME
              </div>

              {/* Main Heading */}
              <h2
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView
                    ? 'perspective(400px) translateY(0) scale(1) rotateX(0deg)'
                    : 'perspective(400px) translateY(24px) scale(1.05) rotateX(-50deg)',
                  transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.05s'
                }}
                className="text-5xl sm:text-[52px] lg:text-[56px] font-black tracking-tight text-[#151515] leading-[1.06] mb-6"
              >
                Aditi Anil<br />Gavasane
              </h2>

              {/* Bio Description */}
              <p
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s'
                }}
                className="text-base sm:text-[17px] text-[#626262] leading-relaxed max-w-[390px]"
              >
                {summaryText}
              </p>
            </div>

            {/* Education & Spoken Languages Summary */}
            <div
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s'
              }}
              className="mt-8 pt-6 border-t border-black/10 space-y-4"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#FF6036] mb-1">
                  Education · {education.period}
                </div>
                <div className="text-sm sm:text-[15px] font-bold text-[#151515]">
                  {education.degree}
                </div>
                <div className="text-xs sm:text-sm text-[#626262]">
                  {education.school}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#737373] mb-1.5">
                  Languages
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-2.5 py-1 rounded-full bg-black/[0.04] border border-black/8 text-xs font-semibold text-[#151515]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column: Image Stack (aditi.ts Code Card + Orange GPA Card) */}
          <div className="w-full sm:w-[260px] lg:w-[244px] shrink-0 flex flex-col gap-6 lg:gap-[26px]">
            {/* aditi.ts Code Card */}
            <div
              style={{
                opacity: inView ? 1 : 0,
                transform: inView
                  ? 'perspective(1200px) translateX(0) translateY(0) scale(1) rotateY(0deg) rotateZ(0deg)'
                  : 'perspective(1200px) translateX(60px) translateY(-80px) scale(0.85) rotateY(25deg) rotateZ(-8deg)',
                transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.15s'
              }}
              className="w-full aspect-[3/4] rounded-[16px] overflow-hidden shadow-sm bg-[#161515]"
            >
              <img
                src="/images/about/aditi-code.jpg"
                alt="aditi.ts TypeScript developer profile snippet"
                className="w-full h-full object-cover block"
              />
            </div>

            {/* Academic GPA Card (Orange) */}
            <div
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(35px)',
                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.25s'
              }}
              className="w-full flex-1 bg-[#FF6036] rounded-[16px] p-[32px_28px_28px] flex flex-col justify-center gap-2 text-white shadow-md relative overflow-hidden"
            >
              <div className="flex items-baseline font-black leading-none tracking-tight text-5xl sm:text-[56px] text-white tabular-nums">
                <span>{activeGpa}</span>
                <span className="text-[18px] font-bold leading-none ml-1.5 text-[#FFDDD4] uppercase tracking-wider">GPA</span>
              </div>
              <div className="text-sm sm:text-[15px] font-bold text-[#FFDDD4] leading-snug pt-1">
                B.Tech CSE · SVERI Pandharpur
              </div>
            </div>
          </div>

          {/* Right Column: Feature Portrait Poster */}
          <div className="w-full lg:flex-1 lg:min-w-0 self-stretch relative rounded-[16px] overflow-hidden aspect-[3/4] lg:aspect-auto lg:min-h-[600px] shadow-sm bg-[#fbf0e9]">
            <div
              style={{
                opacity: inView ? 1 : 0,
                transform: inView
                  ? 'perspective(1200px) translateX(0) translateY(0) scale(1) rotateY(0deg) rotateZ(0deg)'
                  : 'perspective(1200px) translateX(-60px) translateY(-80px) scale(0.85) rotateY(-25deg) rotateZ(8deg)',
                transition: 'all 1.0s cubic-bezier(0.16, 1, 0.3, 1) 0.2s'
              }}
              className="w-full h-full overflow-hidden"
            >
              <img
                src="/images/wheel/archon-ai-engineer.png"
                alt="Aditi Anil Gavasane — AI and Software Engineer"
                className="w-full h-full object-cover object-center scale-[1.06] block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
