import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

const clamp = (val, min = 0, max = 1) => Math.min(max, Math.max(min, val));
const FRAMER_EASE = [0.5, 1, 0.89, 1];

// Tracks a stationary outer slot's viewport entry ratio with Framer-matched 0.09 frame lerp:
// 0 when the card enters bottom of viewport, 1 when reaching 45% from top ((vpH - top) / (vpH * 0.55))
function useLerpedScrollProgress(slotRef, disabled) {
  const progress = useMotionValue(disabled ? 1 : 0);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      progress.set(1);
      return;
    }

    let rafId = 0;
    let current = -1;

    const getTarget = () => {
      const el = slotRef.current;
      if (!el) return current < 0 ? 0 : current;
      const vpH = window.innerHeight || 1;
      const rect = el.getBoundingClientRect();
      return clamp((vpH - rect.top) / (vpH * 0.55), 0, 1);
    };

    const tick = () => {
      rafId = 0;
      const target = getTarget();
      if (current < 0) current = target;
      current += (target - current) * 0.09;
      if (Math.abs(target - current) < 0.0005) {
        current = target;
      }
      progress.set(current);

      if (current !== target) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    tick();
    const initialSyncTimer = window.setTimeout(scheduleTick, 300);

    document.addEventListener('scroll', scheduleTick, { capture: true, passive: true });
    window.addEventListener('resize', scheduleTick, { passive: true });

    return () => {
      document.removeEventListener('scroll', scheduleTick, { capture: true });
      window.removeEventListener('resize', scheduleTick);
      window.clearTimeout(initialSyncTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [slotRef, disabled, progress]);

  return progress;
}

export default function AboutSection({ brand = {} }) {
  const containerRef = useRef(null);
  const codeSlotRef = useRef(null);
  const portraitSlotRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();
  const [inView, setInView] = useState(Boolean(prefersReducedMotion));
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setInView(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const disableCardMotion = Boolean(prefersReducedMotion) || !isDesktop;

  // Middle card ("aditi.ts"): mirrors Agenciex Dn transform (x: +160->0, y: -320->0, scale: 0.55->1, rotateY: 40->0, rotateZ: -18->0)
  const codeProgress = useLerpedScrollProgress(codeSlotRef, disableCardMotion);
  const codeX = useTransform(codeProgress, [0, 1], [160, 0]);
  const codeY = useTransform(codeProgress, [0, 1], [-320, 0]);
  const codeScale = useTransform(codeProgress, [0, 1], [0.55, 1]);
  const codeRotateY = useTransform(codeProgress, [0, 1], [40, 0]);
  const codeRotateZ = useTransform(codeProgress, [0, 1], [-18, 0]);
  const codeOpacity = useTransform(codeProgress, [0, 0.25], [0, 1]);

  // Main right face card ("Archon AI Engineer"): mirrors Agenciex On transform (x: -180->0, y: -320->0, scale: 0.55->1, rotateY: -40->0, rotateZ: 14->0)
  const portraitProgress = useLerpedScrollProgress(portraitSlotRef, disableCardMotion);
  const portraitX = useTransform(portraitProgress, [0, 1], [-180, 0]);
  const portraitY = useTransform(portraitProgress, [0, 1], [-320, 0]);
  const portraitScale = useTransform(portraitProgress, [0, 1], [0.55, 1]);
  const portraitRotateY = useTransform(portraitProgress, [0, 1], [-40, 0]);
  const portraitRotateZ = useTransform(portraitProgress, [0, 1], [14, 0]);
  const portraitOpacity = useTransform(portraitProgress, [0, 0.25], [0, 1]);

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

  const introTransition = prefersReducedMotion
    ? 'none'
    : 'opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)';

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative z-[15] w-full bg-white py-24 sm:py-32 lg:py-36 overflow-x-clip border-b border-black/5"
    >
      {/* Background Radial Dot Pattern with Center Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.14,
          backgroundImage: 'radial-gradient(circle, #151515 1.4px, transparent 2px)',
          backgroundSize: '24px 24px',
          backgroundPosition: 'center center',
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
                  transform: inView || prefersReducedMotion ? 'translateY(0)' : 'translateY(24px)',
                  transition: introTransition
                }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-[#FF6036] text-white text-[11px] font-black uppercase tracking-wider mb-6 w-fit shadow-sm"
              >
                ABOUT ME
              </div>

              {/* Main Heading */}
              <h2
                style={{
                  opacity: inView ? 1 : 0,
                  transform:
                    inView || prefersReducedMotion
                      ? 'perspective(400px) translateY(0) scale(1) rotateX(0deg)'
                      : 'perspective(400px) translateY(24px) scale(1.04) rotateX(-40deg)',
                  transition: prefersReducedMotion
                    ? 'none'
                    : 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.05s, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.05s'
                }}
                className="text-5xl sm:text-[52px] lg:text-[56px] font-black tracking-tight text-[#151515] leading-[1.06] mb-6"
              >
                Aditi Anil<br />Gavasane
              </h2>

              {/* Bio Description */}
              <p
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView || prefersReducedMotion ? 'translateY(0)' : 'translateY(20px)',
                  transition: prefersReducedMotion
                    ? 'none'
                    : 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s'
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
                transform: inView || prefersReducedMotion ? 'translateY(0)' : 'translateY(20px)',
                transition: prefersReducedMotion
                  ? 'none'
                  : 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.18s, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.18s'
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

          {/* Middle Column: Card Stack (aditi.ts Code Card + Orange GPA Card) */}
          <div className="relative z-20 w-full sm:w-[260px] lg:w-[244px] shrink-0 flex flex-col gap-6 lg:gap-[26px]">
            {/* Outer Stationary Measure Slot for aditi.ts Code Card */}
            <div ref={codeSlotRef} className="relative z-20 w-full aspect-[3/4]">
              <motion.div
                style={
                  disableCardMotion
                    ? undefined
                    : {
                        x: codeX,
                        y: codeY,
                        scale: codeScale,
                        rotateY: codeRotateY,
                        rotateZ: codeRotateZ,
                        opacity: codeOpacity,
                        transformPerspective: 1200
                      }
                }
                className="w-full h-full rounded-[16px] overflow-hidden shadow-[0_22px_50px_rgba(0,0,0,0.18)] bg-[#161515] will-change-transform"
              >
                <img
                  src="/images/about/aditi-code.jpg"
                  alt="aditi.ts TypeScript developer profile snippet"
                  className="w-full h-full object-cover block"
                />
              </motion.div>
            </div>

            {/* Academic GPA Card (Orange) — matches Agenciex Experience reveal (y: 50->0, delay 0.3s, duration 0.6s) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { delay: 0.3, duration: 0.6, ease: FRAMER_EASE }
              }
              className="relative z-10 w-full flex-1 bg-[#FF6036] rounded-[16px] p-[32px_28px_28px] flex flex-col justify-center gap-2 text-white shadow-md overflow-hidden"
            >
              <div className="flex items-baseline font-black leading-none tracking-tight text-5xl sm:text-[56px] text-white tabular-nums">
                <span>{activeGpa}</span>
                <span className="text-[18px] font-bold leading-none ml-1.5 text-[#FFDDD4] uppercase tracking-wider">GPA</span>
              </div>
              <div className="text-sm sm:text-[15px] font-bold text-[#FFDDD4] leading-snug pt-1">
                B.Tech CSE · SVERI Pandharpur
              </div>
            </motion.div>
          </div>

          {/* Right Column: Outer Stationary Measure Slot for Main Face Feature Portrait Poster */}
          <div
            ref={portraitSlotRef}
            className="relative z-10 w-full lg:flex-1 lg:min-w-0 self-stretch flex"
          >
            <motion.div
              style={
                disableCardMotion
                  ? undefined
                  : {
                      x: portraitX,
                      y: portraitY,
                      scale: portraitScale,
                      rotateY: portraitRotateY,
                      rotateZ: portraitRotateZ,
                      opacity: portraitOpacity,
                      transformPerspective: 1200
                    }
              }
              className="w-full rounded-[16px] overflow-hidden aspect-[3/4] lg:aspect-auto lg:min-h-[600px] shadow-[0_24px_60px_rgba(0,0,0,0.16)] bg-[#fbf0e9] will-change-transform"
            >
              <img
                src="/images/wheel/archon-ai-engineer.png"
                alt="Aditi Anil Gavasane — AI and Software Engineer"
                className="w-full h-full object-cover object-center scale-[1.06] block"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
