import React, { useState, useRef, useMemo } from 'react';
import { ArrowUpRight, ArrowDown, ArrowUp } from 'lucide-react';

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

export default function AwardsSection({ awards = [], onSelectAward }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [popupTop, setPopupTop] = useState(0);
  const [popupLeft, setPopupLeft] = useState(null);
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' = newest first, 'asc' = oldest first
  const tableRef = useRef(null);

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

  const updatePopupPosition = (e, rowEl) => {
    if (!tableRef.current || !rowEl) return;
    const tableRect = tableRef.current.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();
    const cardWidth = 310;
    const cardHeight = 320;
    const maxTop = Math.max(10, tableRect.height - cardHeight);
    const offsetTop = rowRect.top - tableRect.top + (rowRect.height / 2) - (cardHeight / 2);
    setPopupTop(Math.min(maxTop, Math.max(10, offsetTop)));

    if (typeof e?.clientX === 'number') {
      const relX = e.clientX - tableRect.left + 32;
      const minLeft = Math.min(260, Math.max(16, tableRect.width * 0.25));
      const maxLeft = Math.max(minLeft, tableRect.width - cardWidth - 16);
      setPopupLeft(Math.min(maxLeft, Math.max(minLeft, relX)));
    }
  };

  const handleRowMouseEnter = (index, e) => {
    setHoveredIndex(index);
    updatePopupPosition(e, e.currentTarget);
  };

  const handleRowMouseMove = (index, e) => {
    if (hoveredIndex !== index) setHoveredIndex(index);
    updatePopupPosition(e, e.currentTarget);
  };

  const handleTableMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <section
      id="awards"
      className="relative w-full bg-white py-24 sm:py-32 lg:py-36 overflow-hidden border-b border-black/5"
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
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)'
        }}
      />

      <div className="relative max-w-[1240px] w-full mx-auto px-6 sm:px-8 lg:px-10">
        {/* Header: Centered Pill & Headline matching Framer */}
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
          onMouseLeave={handleTableMouseLeave}
          className="relative max-w-[1150px] mx-auto"
        >
          {/* Table Header Row (Desktop) */}
          <div className="hidden md:grid grid-cols-12 py-4 px-6 border-b-2 border-[#151515] text-xs font-bold uppercase tracking-wider text-[#151515] select-none">
            <div className="col-span-2">
              <button
                type="button"
                onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
                className="inline-flex items-center gap-1.5 hover:text-[#FF6036] transition-colors uppercase font-bold tracking-wider"
                title={sortOrder === 'desc' ? 'Newest first (click to sort oldest first)' : 'Oldest first (click to sort newest first)'}
              >
                <span>Date</span>
                {sortOrder === 'desc' ? <ArrowDown size={13} /> : <ArrowUp size={13} />}
              </button>
            </div>
            <div className="col-span-4">Certificate</div>
            <div className="col-span-3">Issued By</div>
            <div className="col-span-3 flex items-center justify-between">
              <span>Credential / Field</span>
              <span className="opacity-0">↗</span>
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-black/10">
            {awardList.map((item, index) => {
              const isHovered = hoveredIndex === index;
              return (
                <div
                  key={item.id || index}
                  onMouseEnter={(e) => handleRowMouseEnter(index, e)}
                  onMouseMove={(e) => handleRowMouseMove(index, e)}
                  onClick={() => onSelectAward && onSelectAward(item)}
                  className={`group relative py-6 px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center rounded-[14px] transition-all duration-300 cursor-pointer select-none ${
                    isHovered
                      ? 'bg-[#151515] text-white shadow-2xl z-10'
                      : 'bg-transparent text-[#151515] hover:bg-black/[0.02]'
                  }`}
                >
                  {/* Date */}
                  <div
                    className={`md:col-span-2 font-mono text-sm sm:text-base font-bold transition-colors ${
                      isHovered ? 'text-white' : 'text-[#626262]'
                    }`}
                  >
                    {item.date || item.year}
                  </div>

                  {/* Certificate Title */}
                  <div
                    className={`md:col-span-4 text-lg sm:text-xl lg:text-[22px] font-black transition-colors ${
                      isHovered ? 'text-white' : 'text-[#151515]'
                    }`}
                  >
                    {item.recognition}
                  </div>

                  {/* Platform / Issuer */}
                  <div
                    className={`md:col-span-3 text-sm sm:text-base font-semibold transition-colors ${
                      isHovered ? 'text-white/80' : 'text-[#626262]'
                    }`}
                  >
                    {item.platform}
                  </div>

                  {/* Credential / Domain & Hover Arrow */}
                  <div
                    className={`md:col-span-3 flex items-center justify-between text-sm sm:text-base font-bold transition-colors ${
                      isHovered ? 'text-white' : 'text-[#151515]'
                    }`}
                  >
                    <span>{item.project}</span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                        isHovered
                          ? 'opacity-100 text-white translate-x-1 -translate-y-1'
                          : 'opacity-0 text-[#151515]'
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Floating 3D Certificate Preview Card (Desktop) */}
          <div
            style={{
              top: `${popupTop}px`,
              left: popupLeft !== null ? `${popupLeft}px` : undefined,
              right: popupLeft === null ? '16px' : undefined,
              opacity: activeAward ? 1 : 0,
              transform: activeAward
                ? 'scale(1) translateX(0) rotate(0deg)'
                : 'scale(0.92) translateX(12px) rotate(2deg)',
              transition:
                'top 260ms cubic-bezier(0.22, 1, 0.36, 1), left 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              pointerEvents: 'none'
            }}
            className="hidden lg:flex absolute w-[310px] z-30 flex-col bg-[#151515] border border-white/10 rounded-[20px] p-4 shadow-2xl overflow-hidden"
          >
            {/* Subtle Dark Dot Grid Inside Preview Card */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-45"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(255, 96, 54, 0.25) 1px, transparent 1.5px)',
                backgroundSize: '14px 14px'
              }}
            />

            {/* Top 3D Perspective Certificate Artwork */}
            <div className="relative z-10 w-full aspect-[1.42/1] rounded-[14px] overflow-hidden bg-black/50 flex items-center justify-center p-2.5 shadow-inner">
              {activeAward && (
                <span className="absolute top-2 left-2 z-20 px-2.5 py-0.5 rounded-full bg-[#FF6036] text-white text-[10px] font-black tracking-wider shadow">
                  {activeAward.year}
                </span>
              )}
              <div
                style={{
                  perspective: '900px',
                  width: '100%',
                  height: '100%'
                }}
                className="flex items-center justify-center"
              >
                {activeAward && (
                  <div
                    style={{
                      transform: 'rotateY(-6deg) rotateX(4deg) scale(0.96)',
                      transformStyle: 'preserve-3d'
                    }}
                    className="relative w-full h-full rounded-[10px] overflow-hidden shadow-2xl border border-white/15 transition-transform duration-500 bg-white flex items-center justify-center"
                  >
                    <img
                      src={activeAward.image}
                      alt={activeAward.recognition}
                      className="w-full h-full object-contain block"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Laurel Wreath & Certificate Metadata */}
            <div className="relative z-10 pt-3 pb-1 flex flex-col items-center text-center">
              <LaurelWreath text={activeAward?.badgeText || 'CERTIFIED'} color="#FF6036" />

              <h4 className="text-sm font-bold text-white mt-1 leading-tight line-clamp-1">
                {activeAward?.recognition}
              </h4>

              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/60 mt-0.5 line-clamp-1">
                {activeAward?.platform} · {activeAward?.date || activeAward?.year}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
