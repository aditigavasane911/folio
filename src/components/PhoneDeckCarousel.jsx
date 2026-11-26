import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLOT_CONFIG = {
  '-3': { xDesktop: -430, xTablet: -290, scale: 0.67, zIndex: 5, opacity: 0.72 },
  '-2': { xDesktop: -310, xTablet: -210, scale: 0.76, zIndex: 10, opacity: 0.92 },
  '-1': { xDesktop: -175, xTablet: -120, scale: 0.87, zIndex: 20, opacity: 1 },
  '0': { xDesktop: 0, xTablet: 0, scale: 1, zIndex: 30, opacity: 1 },
  '1': { xDesktop: 175, xTablet: 120, scale: 0.87, zIndex: 20, opacity: 1 },
  '2': { xDesktop: 310, xTablet: 210, scale: 0.76, zIndex: 10, opacity: 0.92 },
  '3': { xDesktop: 430, xTablet: 290, scale: 0.67, zIndex: 5, opacity: 0.72 }
};

function mod(n, m) {
  return ((n % m) + m) % m;
}

export default function PhoneDeckCarousel({ screens = [] }) {
  const count = screens.length;
  const [step, setStep] = useState(() => (count >= 4 ? 3 : 0));
  const [prevScreenIdx, setPrevScreenIdx] = useState(() => (count >= 4 ? 3 : 0));
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const prevStepRef = useRef(step);

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (count <= 1 || isPaused) return undefined;
    const timer = setInterval(() => {
      setPrevScreenIdx(mod(prevStepRef.current, count));
      setDirection(1);
      setStep((s) => {
        prevStepRef.current = s + 1;
        return s + 1;
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [count, isPaused]);

  if (!count) return null;

  const advanceBy = (delta) => {
    if (!delta) return;
    setPrevScreenIdx(mod(step, count));
    setDirection(delta >= 0 ? 1 : -1);
    const nextStep = step + delta;
    prevStepRef.current = nextStep;
    setStep(nextStep);
  };

  const activeIdx = mod(step, count);
  const activeScreen = screens[activeIdx];
  const prevScreen = screens[prevScreenIdx] || activeScreen;

  // Build visible deck slots from -3..+3 centered on current monotonic step
  const visibleSlots = [-3, -2, -1, 0, 1, 2, 3].map((offset) => {
    const virtualIdx = step + offset;
    const item = screens[mod(virtualIdx, count)];
    return { offset, virtualIdx, item };
  });

  // Origin of the circular wipe inside center phone matches recording direction
  const irisOrigin = direction >= 0 ? '86% 52%' : '14% 52%';

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full select-none py-6 sm:py-10"
    >
      {/* Deck Stage with Soft Edge Fade to White */}
      <div className="relative mx-auto w-full max-w-[1180px] h-[460px] sm:h-[540px] flex items-center justify-center overflow-hidden">
        {/* Left & Right Atmospheric Edge Mist matching Recording */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-24 lg:w-36 bg-gradient-to-r from-white via-white/80 to-transparent z-[35]"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-24 lg:w-36 bg-gradient-to-l from-white via-white/80 to-transparent z-[35]"
        />

        {/* Fanning Side Cards Behind the Phone Frame */}
        <AnimatePresence initial={false}>
          {visibleSlots.map(({ offset, virtualIdx, item }) => {
            const cfg = SLOT_CONFIG[String(offset)];
            const targetX = isCompact ? cfg.xTablet : cfg.xDesktop;
            const edgeOffset = direction >= 0 ? 490 : -490;
            const exitX = direction >= 0 ? -490 : 490;

            return (
              <motion.button
                key={virtualIdx}
                type="button"
                aria-label={`View screen: ${item.title}`}
                onClick={() => advanceBy(offset)}
                initial={{
                  x: edgeOffset,
                  scale: 0.62,
                  opacity: 0
                }}
                animate={{
                  x: targetX,
                  scale: cfg.scale,
                  opacity: offset === 0 ? 0 : cfg.opacity
                }}
                exit={{
                  x: exitX,
                  scale: 0.62,
                  opacity: 0
                }}
                transition={{
                  x: { type: 'spring', stiffness: 175, damping: 24, mass: 0.8 },
                  scale: { type: 'spring', stiffness: 185, damping: 24 },
                  opacity: { duration: 0.35, ease: 'easeOut' }
                }}
                style={{ zIndex: cfg.zIndex }}
                className={`absolute w-[210px] sm:w-[252px] h-[420px] sm:h-[500px] rounded-[22px] overflow-hidden bg-white shadow-[0_22px_50px_rgba(0,0,0,0.16)] border border-black/10 focus:outline-none ${
                  offset !== 0 ? 'cursor-pointer hover:brightness-[0.98]' : 'pointer-events-none'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top block pointer-events-none"
                />
              </motion.button>
            );
          })}
        </AnimatePresence>

        {/* Stationary Center iPhone Dynamic Island Frame with Circular Iris Transition */}
        <div
          className="relative z-[40] w-[236px] sm:w-[272px] h-[476px] sm:h-[546px] rounded-[42px] sm:rounded-[48px] bg-[#161922] p-[8px] sm:p-[9px] shadow-[0_32px_75px_rgba(0,0,0,0.28)] ring-1 ring-black/25 flex-shrink-0 cursor-pointer"
          onClick={() => advanceBy(1)}
          title="Click to inspect next screen"
        >
          {/* Inner Screen Display */}
          <div className="relative w-full h-full rounded-[34px] sm:rounded-[39px] overflow-hidden bg-white">
            {/* Previous Screen Resting Underneath */}
            <img
              src={prevScreen.image}
              alt={prevScreen.title}
              className="absolute inset-0 w-full h-full object-cover object-top pt-7 pb-3 block select-none pointer-events-none"
            />

            {/* Incoming Active Screen Revealing via Radial Iris Wipe */}
            <motion.div
              key={step}
              initial={{ clipPath: `circle(0% at ${irisOrigin})` }}
              animate={{ clipPath: `circle(155% at ${irisOrigin})` }}
              transition={{ duration: 0.68, ease: [0.35, 0, 0.18, 1] }}
              className="absolute inset-0 w-full h-full bg-white"
            >
              <img
                src={activeScreen.image}
                alt={activeScreen.title}
                className="w-full h-full object-cover object-top pt-7 pb-3 block select-none pointer-events-none"
              />
            </motion.div>

            {/* Fixed Top White Safe-Area Mask + Dynamic Island */}
            <div className="pointer-events-none absolute top-0 inset-x-0 h-8 bg-white/95 backdrop-blur-[2px] flex items-center justify-center z-20">
              <div className="w-[74px] sm:w-[86px] h-[20px] sm:h-[22px] rounded-full bg-[#111318] flex items-center justify-end pr-2 shadow-inner">
                <span className="w-2 h-2 rounded-full bg-[#1c2333] ring-1 ring-white/10" />
              </div>
            </div>

            {/* Fixed Bottom Home Indicator Pill */}
            <div className="pointer-events-none absolute bottom-1.5 inset-x-0 flex justify-center z-20">
              <div className="w-[88px] sm:w-[104px] h-[4px] rounded-full bg-[#151515]/25" />
            </div>
          </div>
        </div>
      </div>

      {/* Screen Caption & Manual Stepper Controls */}
      <div className="mt-8 flex flex-col items-center text-center gap-4 px-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => advanceBy(-1)}
            aria-label="Previous screen"
            className="w-9 h-9 rounded-full border border-black/10 bg-white hover:bg-[#151515] hover:text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
          >
            <ChevronLeft size={17} />
          </button>

          <div className="px-4 py-1.5 rounded-full bg-[#151515]/[0.04] border border-black/10 text-xs font-bold uppercase tracking-widest text-[#151515]">
            <span className="text-[#FF6036]">
              {String(activeIdx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <span className="mx-2 text-black/25">·</span>
            <span>{activeScreen.title}</span>
          </div>

          <button
            type="button"
            onClick={() => advanceBy(1)}
            aria-label="Next screen"
            className="w-9 h-9 rounded-full border border-black/10 bg-white hover:bg-[#151515] hover:text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
          >
            <ChevronRight size={17} />
          </button>
        </div>

        <p className="text-sm sm:text-base text-[#626262] max-w-xl">
          {activeScreen.caption}
        </p>

        {/* Dot Indicators */}
        <div className="flex items-center gap-1.5 mt-1">
          {screens.map((s, idx) => {
            const isCurrent = idx === activeIdx;
            const rawDelta = idx - activeIdx;
            const wrappedDelta =
              rawDelta > count / 2
                ? rawDelta - count
                : rawDelta < -count / 2
                  ? rawDelta + count
                  : rawDelta;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Jump to ${s.title}`}
                onClick={() => advanceBy(wrappedDelta)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent ? 'w-6 bg-[#FF6036]' : 'w-1.5 bg-black/15 hover:bg-black/35'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
