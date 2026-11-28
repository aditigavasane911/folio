import React, { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring
} from 'framer-motion';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';

// Laurel Wreath SVG Icon matching the Framer award badge in the recording
function LaurelWreath({ text = 'CERTIFIED', color = '#FF6036' }) {
  return (
    <div className="flex flex-col items-center justify-center my-1 select-none">
      <svg width="46" height="34" viewBox="0 0 48 36" fill="none" className="overflow-visible">
        <path
          d="M 22 34 C 14 30 6 22 6 12 C 6 6 12 2 12 2"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="10" cy="5" r="2.2" fill={color} />
        <circle cx="7" cy="11" r="2.2" fill={color} />
        <circle cx="6" cy="18" r="2.2" fill={color} />
        <circle cx="8" cy="24" r="2.2" fill={color} />
        <circle cx="13" cy="29" r="2.2" fill={color} />
        <circle cx="19" cy="33" r="2.2" fill={color} />

        <path
          d="M 26 34 C 34 30 42 22 42 12 C 42 6 36 2 36 2"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="38" cy="5" r="2.2" fill={color} />
        <circle cx="41" cy="11" r="2.2" fill={color} />
        <circle cx="42" cy="18" r="2.2" fill={color} />
        <circle cx="40" cy="24" r="2.2" fill={color} />
        <circle cx="35" cy="29" r="2.2" fill={color} />
        <circle cx="29" cy="33" r="2.2" fill={color} />
      </svg>
      {text && (
        <span className="text-[9px] font-black tracking-widest uppercase text-white/90 mt-1">
          {text}
        </span>
      )}
    </div>
  );
}

const CARD_WIDTH = 310;
const CARD_HEIGHT = 316;
const CARD_EASE = [0.22, 1, 0.36, 1];

export default function AwardsSection({ awards = [], onSelectAward }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [lastPreviewAward, setLastPreviewAward] = useState(null);
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' = newest first, 'asc' = oldest first
  const tableRef = useRef(null);
  const wasActiveRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = prefersReducedMotion
    ? { stiffness: 1000, damping: 100, mass: 0.1 }
    : { stiffness: 280, damping: 30, mass: 0.55 };
  const cardX = useSpring(rawX, springConfig);
  const cardY = useSpring(rawY, springConfig);

  const awardList = useMemo(() => {
    const base = Array.isArray(awards) ? [...awards] : [];
    return base.sort((a, b) => {
      const da = a.sortDate || a.year || '';
      const db = b.sortDate || b.year || '';
      return sortOrder === 'desc'
        ? String(db).localeCompare(String(da))
        : String(da).localeCompare(String(db));
    });
  }, [awards, sortOrder]);

  const activeAward = hoveredIndex !== null ? awardList[hoveredIndex] : null;
  const previewAward = activeAward || lastPreviewAward;

  const movePreviewToCoords = (clientX, clientY, immediate = false) => {
    if (!tableRef.current) return;
    const tableRect = tableRef.current.getBoundingClientRect();
    const maxLeft = Math.max(16, tableRect.width - CARD_WIDTH - 16);
    const maxTop = Math.max(-16, tableRect.height - CARD_HEIGHT + 16);

    const targetX = Math.min(maxLeft, Math.max(16, clientX - tableRect.left + 26));
    const targetY = Math.min(maxTop, Math.max(-16, clientY - tableRect.top - CARD_HEIGHT / 2));

    if (immediate || prefersReducedMotion) {
      rawX.jump(targetX);
      rawY.jump(targetY);
    } else {
      rawX.set(targetX);
      rawY.set(targetY);
    }
  };

  const handleRowActivate = (index, item, e) => {
    const isFreshOpen = !wasActiveRef.current;
    wasActiveRef.current = true;
    setHoveredIndex(index);
    if (item) setLastPreviewAward(item);

    if (typeof e?.clientX === 'number' && typeof e?.clientY === 'number' && e.clientX !== 0) {
      movePreviewToCoords(e.clientX, e.clientY, isFreshOpen);
    } else if (e?.currentTarget && tableRef.current) {
      const tableRect = tableRef.current.getBoundingClientRect();
      const rowRect = e.currentTarget.getBoundingClientRect();
      movePreviewToCoords(
        tableRect.left + tableRect.width * 0.62,
        rowRect.top + rowRect.height / 2,
        isFreshOpen
      );
    }
  };

  const handleRowMouseMove = (index, item, e) => {
    if (hoveredIndex !== index) {
      setHoveredIndex(index);
      if (item) setLastPreviewAward(item);
    }
    const isFreshOpen = !wasActiveRef.current;
    wasActiveRef.current = true;
    movePreviewToCoords(e.clientX, e.clientY, isFreshOpen);
  };

  const handleContainerLeave = () => {
    wasActiveRef.current = false;
    setHoveredIndex(null);
  };

  return (
    <section
      id="awards"
      className="relative w-full bg-white py-24 sm:py-32 lg:py-36 overflow-x-clip border-b border-black/5"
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
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FF6036] text-white text-xs font-black uppercase tracking-wider mb-6 shadow-sm">
            Certifications
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-black tracking-tight text-[#151515] leading-[1.08]">
            Verified credentials &amp; milestones.
          </h2>
        </div>

        {/* Interactive Table Container */}
        <div
          ref={tableRef}
          onMouseLeave={handleContainerLeave}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              handleContainerLeave();
            }
          }}
          className="relative max-w-[1150px] mx-auto"
        >
          {/* Table Header Row (Desktop) */}
          <div className="hidden md:grid grid-cols-12 py-4 px-6 border-b border-black/25 text-xs font-bold uppercase tracking-wider text-[#151515] select-none">
            <div className="col-span-2">
              <button
                type="button"
                onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
                className="inline-flex items-center gap-1.5 hover:text-[#FF6036] transition-colors uppercase font-bold tracking-wider cursor-pointer focus-visible:outline-2 focus-visible:outline-[#151515] focus-visible:outline-offset-4"
                title={
                  sortOrder === 'desc'
                    ? 'Newest first (click to sort oldest first)'
                    : 'Oldest first (click to sort newest first)'
                }
              >
                <span>Date</span>
                {sortOrder === 'desc' ? <ArrowDown size={13} /> : <ArrowUp size={13} />}
              </button>
            </div>
            <div className="col-span-4">Certificate</div>
            <div className="col-span-3">Issued By</div>
            <div className="col-span-3 flex items-center justify-between">
              <span>Credential / Field</span>
              <span className="opacity-0" aria-hidden="true">↗</span>
            </div>
          </div>

          {/* Sharp-Edged Rectangular Table Rows */}
          <div className="divide-y divide-black/15 border-b border-black/15">
            {awardList.map((item, index) => {
              const isHovered = hoveredIndex === index;
              const href = item?.id ? `#/certificate/${encodeURIComponent(item.id)}` : '#awards';

              return (
                <a
                  key={item.id || index}
                  href={href}
                  onMouseEnter={(e) => handleRowActivate(index, item, e)}
                  onMouseMove={(e) => handleRowMouseMove(index, item, e)}
                  onFocus={(e) => handleRowActivate(index, item, e)}
                  onClick={(e) => {
                    if (onSelectAward) {
                      e.preventDefault();
                      onSelectAward(item);
                    }
                  }}
                  className={`group relative py-6 px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center rounded-none overflow-hidden cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
                    isHovered ? 'focus-visible:outline-white' : 'focus-visible:outline-[#151515]'
                  }`}
                >
                  {/* Sharp Straight Black Curtain: Expands & Fades In, Shrinks Seamlessly Down & Fades Out */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-none bg-[#151515]"
                    style={{
                      transformOrigin: '50% 100%',
                      transform: prefersReducedMotion
                        ? 'scaleY(1)'
                        : isHovered
                          ? 'scaleY(1)'
                          : 'scaleY(0)',
                      opacity: isHovered ? 1 : 0,
                      transition: prefersReducedMotion
                        ? 'opacity 180ms ease-out'
                        : isHovered
                          ? 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out'
                          : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease-out'
                    }}
                  />

                  {/* Date */}
                  <div
                    className={`relative z-10 md:col-span-2 font-mono text-sm sm:text-base font-bold transition-colors ${
                      isHovered ? 'duration-200 text-white' : 'duration-150 text-[#626262]'
                    }`}
                  >
                    {item.date || item.year}
                  </div>

                  {/* Certificate Title */}
                  <div
                    className={`relative z-10 md:col-span-4 text-lg sm:text-xl lg:text-[22px] font-black transition-colors ${
                      isHovered ? 'duration-200 text-white' : 'duration-150 text-[#151515]'
                    }`}
                  >
                    {item.recognition}
                  </div>

                  {/* Platform / Issuer */}
                  <div
                    className={`relative z-10 md:col-span-3 text-sm sm:text-base font-semibold transition-colors ${
                      isHovered ? 'duration-200 text-white/80' : 'duration-150 text-[#626262]'
                    }`}
                  >
                    {item.platform}
                  </div>

                  {/* Credential / Domain & Arrow */}
                  <div
                    className={`relative z-10 md:col-span-3 flex items-center justify-between text-sm sm:text-base font-bold transition-colors ${
                      isHovered ? 'duration-200 text-white' : 'duration-150 text-[#151515]'
                    }`}
                  >
                    <span>{item.project}</span>
                    <span
                      className={`w-7 h-7 flex items-center justify-center flex-shrink-0 transition-all ${
                        isHovered
                          ? 'duration-200 opacity-100 text-white translate-x-0.5 -translate-y-0.5'
                          : 'duration-150 opacity-85 text-[#151515] translate-x-0 translate-y-0'
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Floating Certificate Preview Card (Compositor Transform Spring Tracking) */}
          <motion.div
            aria-hidden="true"
            style={{
              x: cardX,
              y: cardY,
              width: `${CARD_WIDTH}px`
            }}
            initial={false}
            animate={
              activeAward
                ? {
                    opacity: 1,
                    scale: 1
                  }
                : {
                    opacity: 0,
                    scale: prefersReducedMotion ? 1 : 0.94
                  }
            }
            transition={{
              duration: activeAward ? 0.24 : 0.3,
              ease: CARD_EASE
            }}
            className="hidden lg:flex pointer-events-none absolute top-0 left-0 z-30 flex-col bg-[#151515] border border-white/10 rounded-xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden will-change-transform"
          >
            {/* Subtle Dark Dot Grid Inside Preview Card */}
            <div
              className="absolute inset-0 pointer-events-none opacity-45"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(255, 96, 54, 0.25) 1px, transparent 1.5px)',
                backgroundSize: '14px 14px'
              }}
            />

            {/* Top Certificate Artwork Container with Smooth Cross-Fade */}
            <div className="relative z-10 w-full aspect-[1.42/1] overflow-hidden bg-black/50 flex items-center justify-center p-2 shadow-inner">
              {previewAward && (
                <span className="absolute top-2 left-2 z-20 px-2.5 py-0.5 rounded-full bg-[#FF6036] text-white text-[10px] font-black tracking-wider shadow">
                  {previewAward.year}
                </span>
              )}

              <div className="relative w-full h-full">
                <AnimatePresence mode="sync" initial={false}>
                  {previewAward && (
                    <motion.div
                      key={previewAward.id || previewAward.image}
                      initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.98 }}
                      transition={{ duration: 0.22, ease: CARD_EASE }}
                      className="absolute inset-0 bg-white shadow-xl border border-white/15 flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={previewAward.image}
                        alt=""
                        className="w-full h-full object-contain block"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Laurel Wreath & Certificate Metadata */}
            <div className="relative z-10 pt-3 pb-1 flex flex-col items-center text-center">
              <LaurelWreath text={previewAward?.badgeText || 'CERTIFIED'} color="#FF6036" />

              <h4 className="text-sm font-bold text-white mt-1 leading-tight line-clamp-1">
                {previewAward?.recognition}
              </h4>

              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/60 mt-0.5 line-clamp-1">
                {previewAward?.platform} · {previewAward?.date || previewAward?.year}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
