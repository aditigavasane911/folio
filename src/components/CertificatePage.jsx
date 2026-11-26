import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ExternalLink,
  FileText
} from 'lucide-react';

const FRAMER_EASE = [0.5, 1, 0.89, 1];

export default function CertificatePage({
  award,
  allAwards = [],
  onBack,
  onSelectAward
}) {
  const stageWrapperRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Framer scroll expansion ("Cn" + "Z" lerp): expands width smoothly as user scrolls into the dark stage
  const { scrollYProgress: widthProgress } = useScroll({
    target: stageWrapperRef,
    offset: ['start 96%', 'start 22%']
  });

  const smoothWidthProgress = useSpring(widthProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.45
  });

  // Framer showcase subtle scale ("Tn"): zooms gently as user scrolls past the certificate showcase
  const { scrollYProgress: mediaProgress } = useScroll({
    target: stageWrapperRef,
    offset: ['start end', 'end start']
  });

  const smoothMediaProgress = useSpring(mediaProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4
  });

  const stageWidth = useTransform(smoothWidthProgress, [0, 1], ['56%', '94%']);
  const cardScale = useTransform(smoothMediaProgress, [0, 0.5, 1], [0.96, 1.02, 1.05]);
  const bannerX = useTransform(smoothMediaProgress, [0, 1], [60, -80]);

  if (!award) return null;

  const isPdf = (award.fileUrl || '').toLowerCase().endsWith('.pdf');
  const currentIndex = allAwards.findIndex((item) => item.id === award.id);
  const prevAward = currentIndex > 0 ? allAwards[currentIndex - 1] : null;
  const nextAward =
    currentIndex >= 0 && currentIndex < allAwards.length - 1
      ? allAwards[currentIndex + 1]
      : null;

  const ghostPhrase = `${award.platform || ''} · ${award.badgeText || 'verified credential'}`.toLowerCase();

  return (
    <motion.article
      key={award.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: FRAMER_EASE }}
      className="relative w-full bg-white text-[#151515] overflow-x-clip"
    >
      {/* Top Hero Header (matches Framer detail page cadence & timing) */}
      <section className="relative max-w-[1200px] min-h-[60vh] flex flex-col justify-center mx-auto px-6 sm:px-10 pt-32 sm:pt-36 pb-12 sm:pb-16">
        {/* Subtle Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: FRAMER_EASE }}
          className="mb-8 sm:mb-10"
        >
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/[0.04] hover:bg-[#151515] text-[#151515] hover:text-white border border-black/10 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>Back to Certifications</span>
          </button>
        </motion.div>

        {/* Orange Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0, ease: FRAMER_EASE }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6036] text-white text-xs font-black uppercase tracking-wider shadow-sm">
            <Award size={14} />
            <span>
              {award.badgeText || 'CERTIFICATION'} · {award.date || award.year}
            </span>
          </span>
        </motion.div>

        {/* Giant Editorial Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: FRAMER_EASE }}
          className="text-4xl sm:text-6xl lg:text-[78px] font-black tracking-tight text-[#151515] leading-[1.03] max-w-5xl"
        >
          {award.recognition}
        </motion.h1>

        {/* Subtitle & Quick Issuer Summary */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: FRAMER_EASE }}
          className="mt-6 text-lg sm:text-xl lg:text-[22px] text-[#525252] max-w-3xl leading-relaxed"
        >
          {award.subtitle}
        </motion.p>
      </section>

      {/* Faint Ghost Text Marquee Seam + Scroll-Expanding Dark Certificate Showcase */}
      <section ref={stageWrapperRef} className="relative w-full pb-8">
        {/* Giant Ultra-Light Background Banner Text */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden pointer-events-none select-none -mb-3 sm:-mb-5 lg:-mb-7"
        >
          <motion.div
            style={{ x: bannerX }}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: FRAMER_EASE }}
            className="text-[11vw] sm:text-[110px] lg:text-[148px] font-black tracking-tight text-[#151515]/[0.045] leading-none whitespace-nowrap px-6"
          >
            {ghostPhrase} &nbsp; · &nbsp; {ghostPhrase}
          </motion.div>
        </div>

        {/* Expanding Dark Obsidian Stage */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: FRAMER_EASE }}
          className="w-full px-4 sm:px-6 flex justify-center"
        >
          <motion.div
            style={{
              width: isDesktop ? stageWidth : '100%'
            }}
            className="relative max-w-[1380px] bg-[#151515] rounded-[26px] sm:rounded-[34px] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.22)] py-12 sm:py-16 lg:py-24 px-5 sm:px-10 lg:px-16 flex flex-col items-center justify-center"
          >
            {/* Subtle Warm Dot Grid Inside Stage */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(255, 96, 54, 0.28) 1.35px, transparent 2px)',
                backgroundSize: '24px 24px',
                backgroundPosition: 'center center'
              }}
            />

            {/* Certificate Display Frame (100% visible, unclipped, crisp full aspect ratio) */}
            <motion.div
              style={{ scale: cardScale }}
              className="relative z-10 w-full max-w-[820px] flex items-center justify-center my-2"
            >
              {/* Layered Offset Accent Card Behind Certificate (Framer double-card signature) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF6036] to-[#cf411c] rotate-[4.5deg] translate-x-4 translate-y-3 opacity-85 shadow-2xl"
              />

              {/* Full Landscape Certificate Surface */}
              <a
                href={award.fileUrl || award.image}
                target="_blank"
                rel="noopener noreferrer"
                title="Open full-resolution certificate in a new tab"
                className="group relative z-10 block w-full aspect-[1.42/1] bg-white rounded-xl sm:rounded-2xl p-2 sm:p-3.5 shadow-[0_30px_70px_rgba(0,0,0,0.65)] ring-1 ring-white/20 overflow-hidden transition-transform duration-300 hover:scale-[1.01]"
              >
                <img
                  src={award.image}
                  alt={award.recognition}
                  className="w-full h-full object-contain block"
                />

                {/* Non-intrusive Corner Hint on Hover */}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#151515]/90 text-white text-xs font-bold shadow-lg backdrop-blur-sm">
                  <ExternalLink size={12} />
                  <span>Open Original {isPdf ? 'PDF' : 'Image'}</span>
                </span>
              </a>
            </motion.div>

            {/* Bottom Caption Inside Dark Stage */}
            <div className="relative z-10 mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-white/60 uppercase tracking-widest">
              <span className="inline-flex items-center gap-1.5 text-white/85">
                <CheckCircle2 size={14} className="text-[#FF6036]" />
                {award.platform}
              </span>
              <span className="text-white/25">·</span>
              <span>{award.project}</span>
              <span className="text-white/25">·</span>
              <span>{award.date || award.year}</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Editorial 2-Column Credential Details Section */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0, ease: FRAMER_EASE }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FF6036] text-white text-xs font-black uppercase tracking-wider mb-6 shadow-sm">
              VERIFIED CREDENTIAL
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-[#151515] leading-[1.06]">
              Credential Details.
            </h2>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3, ease: FRAMER_EASE }}
            className="lg:col-span-7"
          >
            <p className="text-lg sm:text-[19px] text-[#525252] leading-relaxed mb-8">
              {award.description}
            </p>

            {/* Skill & Domain Pills */}
            {Array.isArray(award.tags) && award.tags.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-10">
                {award.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-5 py-2.5 rounded-full border border-black/10 bg-white text-sm font-medium text-[#333] shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Direct Document & Verification Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              {award.fileUrl && (
                <a
                  href={award.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#151515] hover:bg-[#FF6036] text-white text-sm font-bold transition-colors shadow-sm"
                >
                  <FileText size={16} />
                  <span>Open Original {isPdf ? 'PDF' : 'Certificate'}</span>
                  <ArrowUpRight size={16} />
                </a>
              )}

              {award.verifyUrl && (
                <a
                  href={award.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-black/5 text-[#151515] border border-black/15 text-sm font-bold transition-colors"
                >
                  <ExternalLink size={15} />
                  <span>Verify Online</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>

        {/* 3-Column Metrics Strip */}
        {Array.isArray(award.metrics) && award.metrics.length > 0 && (
          <div className="mt-20 pt-14 border-t border-black/10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
            {award.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.2,
                  ease: FRAMER_EASE
                }}
                className="flex flex-col"
              >
                <div className="text-2xl sm:text-3xl font-black tracking-tight text-[#151515] leading-snug">
                  {metric.value}
                </div>
                <div className="mt-2 text-xs font-bold uppercase tracking-widest text-[#626262]">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Date-wise Previous / Next Certificate Navigation Footer */}
      {(prevAward || nextAward) && (
        <section className="max-w-[1200px] mx-auto px-6 sm:px-10 pb-24 sm:pb-32">
          <div className="border-t border-black/10 pt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            {prevAward ? (
              <button
                type="button"
                onClick={() => onSelectAward && onSelectAward(prevAward)}
                className="group text-left p-6 sm:p-7 rounded-2xl border border-black/10 bg-black/[0.015] hover:bg-[#151515] hover:text-white transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#626262] group-hover:text-white/60 mb-2">
                  <ArrowLeft size={14} />
                  <span>Newer Certificate · {prevAward.date || prevAward.year}</span>
                </div>
                <div className="text-xl sm:text-2xl font-black tracking-tight">
                  {prevAward.recognition}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#FF6036]">
                  {prevAward.platform}
                </div>
              </button>
            ) : (
              <div className="hidden md:block" />
            )}

            {nextAward && (
              <button
                type="button"
                onClick={() => onSelectAward && onSelectAward(nextAward)}
                className="group text-right p-6 sm:p-7 rounded-2xl border border-black/10 bg-black/[0.015] hover:bg-[#151515] hover:text-white transition-all duration-300 cursor-pointer flex flex-col items-end"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#626262] group-hover:text-white/60 mb-2">
                  <span>Older Certificate · {nextAward.date || nextAward.year}</span>
                  <ArrowRight size={14} />
                </div>
                <div className="text-xl sm:text-2xl font-black tracking-tight">
                  {nextAward.recognition}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#FF6036]">
                  {nextAward.platform}
                </div>
              </button>
            )}
          </div>
        </section>
      )}
    </motion.article>
  );
}
