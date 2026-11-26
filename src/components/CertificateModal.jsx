import React, { useEffect } from 'react';
import { X, ArrowUpRight, ExternalLink } from 'lucide-react';

// Laurel Wreath SVG Icon matching the Framer award badge
function LaurelWreath({ text = 'CERTIFIED', color = '#FF6036' }) {
  return (
    <div className="flex flex-col items-center justify-center my-1 select-none">
      <svg width="48" height="36" viewBox="0 0 48 36" fill="none" className="overflow-visible">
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
        <span className="text-[10px] font-black tracking-widest uppercase text-[#151515] mt-1">
          {text}
        </span>
      )}
    </div>
  );
}

export default function CertificateModal({ award, onClose }) {
  // Lock body scroll and listen for ESC key
  useEffect(() => {
    if (!award) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [award, onClose]);

  if (!award) return null;

  const defaultMetrics = [
    { value: award.date || award.year || '2026', label: 'Issue Date' },
    { value: award.badgeText || 'CERTIFIED', label: 'Credential Status' },
    { value: award.platform || 'Verified', label: 'Issuing Authority' }
  ];

  const metrics = award.metrics || defaultMetrics;
  const tags = award.tags || ['Systems Design', 'Engineering', 'Architecture', 'Innovation'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAFAFA] text-[#151515] rounded-[28px] sm:rounded-[36px] overflow-hidden border border-black/10 shadow-2xl flex flex-col my-auto transition-all duration-500 transform animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 sm:top-7 sm:right-7 z-30 w-11 h-11 rounded-full bg-white/90 hover:bg-[#FF6036] text-[#151515] hover:text-white flex items-center justify-center transition-all duration-200 shadow-md border border-black/10 hover:scale-105"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Modal Scrollable Container */}
        <div className="overflow-y-auto max-h-[88vh] flex flex-col">
          {/* Top Header Section */}
          <div className="pt-10 sm:pt-14 px-6 sm:px-12 lg:px-16 max-w-4xl">
            {/* Tag Pill matching Framer */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF6036] text-white text-xs font-black uppercase tracking-wider mb-5 shadow-sm">
              <span>{award.platform || 'CERTIFICATION'} · {award.date || award.year}</span>
            </div>

            {/* Giant Title */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#151515] leading-[1.08] mb-4">
              {award.recognition}
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-[#626262] leading-relaxed">
              {award.subtitle || `${award.recognition} awarded by ${award.platform}.`}
            </p>
          </div>

          {/* 3D Double-Tilted Landscape Certificate Showcase */}
          <div className="relative w-full py-12 sm:py-16 px-6 overflow-hidden flex items-center justify-center">
            {/* Dot Pattern Grid */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle, #151515 1.4px, transparent 2px)',
                backgroundSize: '24px 24px',
                backgroundPosition: 'center center'
              }}
            />

            {/* Double Tilted 3D Landscape Certificate Cards */}
            <div
              style={{ perspective: '1400px' }}
              className="relative w-full max-w-2xl py-6 flex items-center justify-center"
            >
              {/* Back Overlapping Accent Card (tilted right) */}
              <div
                style={{
                  transform: 'rotateZ(4deg) rotateY(8deg) translateX(26px) translateY(-10px) scale(0.95)',
                  transformStyle: 'preserve-3d'
                }}
                className="hidden sm:block absolute w-[480px] md:w-[560px] aspect-[1.42/1] rounded-2xl overflow-hidden shadow-xl border border-black/10 bg-[#151515]"
              >
                <img
                  src={award.image}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-contain opacity-30 blur-[1px]"
                />
              </div>

              {/* Front Complete Certificate Card (100% unobstructed & readable) */}
              <div
                style={{
                  transform: 'rotateZ(-2deg) rotateY(-4deg) scale(1)',
                  transformStyle: 'preserve-3d'
                }}
                className="relative w-full max-w-[340px] sm:max-w-[500px] md:max-w-[580px] aspect-[1.42/1] rounded-2xl overflow-hidden shadow-2xl border border-black/15 bg-white transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] z-10 flex items-center justify-center p-1.5"
              >
                <img
                  src={award.image}
                  alt={award.recognition}
                  className="w-full h-full object-contain block rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Credential Details & Tags */}
          <div className="px-6 sm:px-12 lg:px-16 py-8 border-t border-black/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <span className="text-xs uppercase font-bold tracking-widest text-[#FF6036] mb-2 block">
                  VERIFIED CREDENTIAL
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#151515]">
                  Certificate Details.
                </h3>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-4">
                <p className="text-base sm:text-lg text-[#626262] leading-relaxed">
                  {award.description ||
                    `Issued by ${award.platform} on ${award.date || award.year} for ${award.recognition}.`}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-xs font-bold text-[#151515] shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Metric Cards Row */}
          <div className="px-6 sm:px-12 lg:px-16 py-8 border-t border-black/10 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {metrics.map((metric, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-[#F7F7F7] border border-black/5"
                >
                  <div className="text-3xl sm:text-4xl font-black tracking-tight text-[#151515] mb-2">
                    {metric.value}
                  </div>
                  <p className="text-sm font-bold text-[#626262] leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Bar: Laurel Wreath, Open File & Close CTA */}
          <div className="p-6 sm:px-12 lg:px-16 border-t border-black/10 bg-[#FAFAFA] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <LaurelWreath text={award.badgeText || 'CERTIFIED'} color="#FF6036" />
              <div>
                <p className="text-sm font-black text-[#151515]">{award.recognition}</p>
                <p className="text-xs font-semibold text-[#8A8A8A]">
                  Issued by {award.platform} · {award.date || award.year}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {award.fileUrl && (
                <a
                  href={award.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#F7F7F7] text-[#151515] border border-black/15 font-bold text-sm transition-all duration-200 shadow-sm"
                >
                  <span>Open Original File</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
              {award.verifyUrl && (
                <a
                  href={award.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FF6036] hover:text-white text-[#151515] border border-black/15 font-bold text-sm transition-all duration-200 shadow-sm"
                >
                  <span>Verify</span>
                  <ExternalLink size={15} />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#151515] hover:bg-[#FF6036] text-white font-bold text-sm transition-all duration-200 hover:scale-105 shadow-md"
              >
                <span>Close</span>
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
