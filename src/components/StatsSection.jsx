import React, { useEffect, useRef, useState } from 'react';

// Framer cubic easing functions
const inOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
const clamp = (val, min = 0, max = 1) => Math.min(max, Math.max(min, val));

// Animated Number Counter Hook
function useCountUp(targetVal, shouldCount, durationSec = 1.6) {
  const [displayVal, setDisplayVal] = useState(shouldCount ? targetVal : 0);

  useEffect(() => {
    if (!shouldCount) {
      setDisplayVal(0);
      return;
    }

    let animId = 0;
    const startTime = performance.now();
    const durationMs = durationSec * 1000;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = clamp(elapsed / durationMs);
      const eased = easeOutCubic(progress);
      setDisplayVal(Math.round(targetVal * eased));

      if (progress < 1) {
        animId = requestAnimationFrame(tick);
      } else {
        setDisplayVal(targetVal);
      }
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [shouldCount, targetVal, durationSec]);

  return displayVal;
}

// Halftone Dot SVG pattern on the card front
function CardHalftoneDots({ id, color = 'rgba(21, 21, 21, 0.12)' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 170"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <defs>
        <pattern id={`dot-pat-${id}`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="1.5" fill={color} />
        </pattern>
        <linearGradient id={`grad-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id={`mask-${id}`}>
          <rect width="320" height="170" fill={`url(#grad-${id})`} />
        </mask>
      </defs>
      <rect width="320" height="170" fill={`url(#dot-pat-${id})`} mask={`url(#mask-${id})`} />
    </svg>
  );
}

// Single 3D Unrolling / Tumbling Card
function UnrollCard({ stat, index, count, progress, isMobile }) {
  const cardHeight = isMobile ? 140 : 170;
  const twist = 55;

  // Staggered angular offset across the row
  const s = (count > 1 ? index / (count - 1) - 0.5 : 0) * Math.PI * 1.7;

  // Phase 1 (0 -> 0.55): Card untwists from hero band position
  const c = inOutCubic(clamp(progress / 0.55));

  // Phase 2 (0.42 + index*0.08 -> +0.32): Card flips from back (180deg) to front (0deg)
  const l = 0.38 + index * 0.08;
  const u = Math.min(1, l + 0.32);
  const d = inOutCubic(clamp((progress - l) / (u - l)));

  // 3D Rotation Angles & Transforms
  const initialRotY = 180 + Math.sin(s) * twist;
  const m = initialRotY * (1 - c) + 180 * c;
  const rotY = m * (1 - d); // 180° -> 0°
  const rotX = Math.cos(s) * 18 * (1 - c);
  const rotZ = -Math.sin(s) * 9 * (1 - c);
  const transY = (Math.sin(s * 1.25) * 70 - 40) * (1 - c);
  const scale = 0.85 * (1 - c) + 1.0 * c;

  // Show front when rotated toward camera (Math.cos(rotY) >= 0)
  const showFront = Math.cos((rotY * Math.PI) / 180) >= 0;

  // Trigger counting animation when card flips halfway to front
  const shouldCount = progress >= l + (u - l) * 0.45;
  const numericVal = parseInt(String(stat.value).replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = String(stat.value).replace(/[0-9]/g, '') || stat.suffix || '';
  const animatedNumber = useCountUp(numericVal, shouldCount, 1.8);

  // Back image fallback for initial 3D card state
  const backImages = [
    '/images/projects/project-echo-house.svg',
    '/images/projects/project-urban-nest.svg',
    '/images/projects/project-atlas-house.svg',
    '/images/projects/project-pulse-motion.svg'
  ];
  const backImage = stat.image || backImages[index % backImages.length];

  return (
    <div
      style={{
        position: 'relative',
        height: `${cardHeight}px`,
        perspective: '1400px'
      }}
      className="w-full select-none"
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(0, ${transY.toFixed(1)}px, 0) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
          transformStyle: 'preserve-3d',
          willChange: 'transform'
        }}
        className="w-full h-full rounded-[20px] transition-shadow duration-300 hover:shadow-2xl"
      >
        {showFront ? (
          /* Card Front (Orange with halftone dots, tabular number, and label) */
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '20px',
              overflow: 'hidden',
              backgroundColor: '#FF6036',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '0 24px',
              boxSizing: 'border-box',
              color: '#151515',
              boxShadow: '0 10px 25px -5px rgba(255, 96, 54, 0.25)'
            }}
          >
            <CardHalftoneDots id={index} color="rgba(21, 21, 21, 0.14)" />

            {/* Tabular Count-up Number */}
            <div className="relative flex items-baseline font-black leading-none tracking-tight text-[46px] sm:text-[54px] lg:text-[58px] xl:text-[64px] tabular-nums text-[#151515] shrink-0">
              <span>{animatedNumber}</span>
              {suffix && (
                <span className="text-[26px] sm:text-[30px] font-black leading-none ml-0.5 text-[#151515]">
                  {suffix}
                </span>
              )}
            </div>

            {/* Label */}
            <div className="relative text-base sm:text-lg lg:text-[19px] xl:text-[20px] font-bold leading-snug text-[#151515] break-words">
              {stat.label}
            </div>
          </div>
        ) : (
          /* Card Back (Image cover matching the unrolled hero ribbon) */
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '20px',
              overflow: 'hidden',
              backgroundColor: '#181818',
              transform: 'scaleX(-1)',
              border: '1px solid rgba(0, 0, 0, 0.1)'
            }}
          >
            <img
              src={backImage}
              alt=""
              draggable={false}
              className="w-full h-full object-cover block"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function StatsSection({ stats = [] }) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Default exact stats if not passed
  const defaultStats = [
    { value: '4', label: 'Years active' },
    { value: '2', label: 'Research papers' },
    { value: '10+', label: 'Industrial projects' },
    { value: '10+', label: 'Hackathons participated' }
  ];

  const statItems = (stats && stats.length >= 4) ? stats : defaultStats;

  // Scroll Progress Hook with smooth lerp matching Framer
  useEffect(() => {
    let animId = 0;
    let targetProg = 0;
    let currentProg = -1;

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();

    const updateTarget = () => {
      const el = containerRef.current;
      if (!el) return;
      const viewH = window.innerHeight || 1;
      const rect = el.getBoundingClientRect();
      // Progress 0 when container approaches viewport bottom, 1 when near center/top
      const raw = (viewH * 0.98 - rect.top) / (viewH * 0.68);
      targetProg = clamp(raw, 0, 1);
    };

    const loop = () => {
      animId = 0;
      updateTarget();
      if (currentProg < 0) currentProg = targetProg;
      currentProg += (targetProg - currentProg) * 0.09;
      if (Math.abs(targetProg - currentProg) < 0.0005) {
        currentProg = targetProg;
      }
      setScrollProgress(currentProg);

      if (currentProg !== targetProg) {
        animId = requestAnimationFrame(loop);
      }
    };

    const onScrollOrResize = () => {
      if (!animId) {
        animId = requestAnimationFrame(loop);
      }
    };

    onScrollOrResize();
    const timeout = setTimeout(onScrollOrResize, 350);

    window.addEventListener('scroll', onScrollOrResize, { passive: true, capture: true });
    window.addEventListener('resize', () => {
      checkMobile();
      onScrollOrResize();
    });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize, true);
      window.removeEventListener('resize', onScrollOrResize);
      clearTimeout(timeout);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="stats"
      aria-label="Studio Statistics - Band Unroll"
      className="relative w-full bg-white py-14 sm:py-20 border-b border-black/10 overflow-hidden"
    >
      <div className="max-w-[1920px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* 4 Cards Grid with 3D Band Unroll flip physics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {statItems.slice(0, 4).map((item, idx) => (
            <UnrollCard
              key={item.label}
              stat={item}
              index={idx}
              count={4}
              progress={scrollProgress}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
