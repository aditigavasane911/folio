import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Sparkles
} from 'lucide-react';
import PhoneDeckCarousel from './PhoneDeckCarousel';

const FRAMER_EASE = [0.5, 1, 0.89, 1];

export default function ProjectPage({
  project,
  allProjects = [],
  onBack,
  onSelectProject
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

  // Identical scroll-linked Dark Stage expansion & zoom as CertificatePage
  const { scrollYProgress: widthProgress } = useScroll({
    target: stageWrapperRef,
    offset: ['start 96%', 'start 22%']
  });

  const smoothWidthProgress = useSpring(widthProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.45
  });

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

  if (!project) return null;

  const currentIndex = allProjects.findIndex((item) => item.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  const ghostPhrase = `${project.title || ''} · ${project.category || 'case study'}`.toLowerCase();

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: FRAMER_EASE }}
      className="relative w-full bg-white text-[#151515] overflow-x-clip"
    >
      {/* Top Hero Header (Exact match to CertificatePage Framer stagger & timing) */}
      <section className="relative max-w-[1200px] min-h-[60vh] flex flex-col justify-center mx-auto px-6 sm:px-10 pt-32 sm:pt-36 pb-12 sm:pb-16">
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
            <span>Back to Projects</span>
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
            <Layers size={14} />
            <span>
              {project.badgeText || project.category || 'CASE STUDY'} · {project.year || '2026'}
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
          {project.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: FRAMER_EASE }}
          className="mt-6 text-lg sm:text-xl lg:text-[22px] text-[#525252] max-w-3xl leading-relaxed"
        >
          {project.subtitle || project.description}
        </motion.p>
      </section>

      {/* Ghost Banner Seam + Scroll-Expanding Dark Showcase Stage */}
      <section ref={stageWrapperRef} className="relative w-full pb-8">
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
            {/* Warm Radial Dot Grid */}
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

            {/* Main Showcase Surface with Layered Offset Card */}
            <motion.div
              style={{ scale: cardScale }}
              className="relative z-10 w-full max-w-[920px] flex items-center justify-center my-2"
            >
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF6036] to-[#cf411c] rotate-[3.5deg] translate-x-4 translate-y-3 opacity-85 shadow-2xl"
              />

              <div className="relative z-10 w-full bg-white rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-[0_30px_70px_rgba(0,0,0,0.65)] ring-1 ring-white/20 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto max-h-[540px] object-contain mx-auto block"
                />
              </div>
            </motion.div>

            {/* Bottom Caption Inside Dark Stage */}
            <div className="relative z-10 mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-white/60 uppercase tracking-widest">
              <span className="inline-flex items-center gap-1.5 text-white/85">
                <Sparkles size={14} className="text-[#FF6036]" />
                {project.client || project.title}
              </span>
              <span className="text-white/25">·</span>
              <span>{project.category}</span>
              <span className="text-white/25">·</span>
              <span>{project.year}</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Editorial 2-Column Overview & Services */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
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
              PROJECT OVERVIEW
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-[#151515] leading-[1.06]">
              How we built it.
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
              {project.fullDescription || project.description}
            </p>

            {/* Skill & Architecture Pills */}
            {Array.isArray(project.services) && project.services.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-8">
                {project.services.map((service) => (
                  <span
                    key={service}
                    className="px-5 py-2.5 rounded-full border border-black/10 bg-white text-sm font-medium text-[#333] shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
                  >
                    {service}
                  </span>
                ))}
              </div>
            )}

            {/* Optional Live / Repo Buttons */}
            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap items-center gap-3.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#151515] hover:bg-[#FF6036] text-white text-sm font-bold transition-colors shadow-sm"
                  >
                    <span>Launch Project</span>
                    <ArrowUpRight size={16} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-black/5 text-[#151515] border border-black/15 text-sm font-bold transition-colors"
                  >
                    <span>View Repository</span>
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </div>

        {/* 3-Column Metrics Strip */}
        {Array.isArray(project.metrics) && project.metrics.length > 0 && (
          <div className="mt-20 pt-14 border-t border-black/10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
            {project.metrics.map((metric, idx) => (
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

      {/* Additional Interactive Animation: Layered Phone Deck Iris Carousel from Screen Recording */}
      {Array.isArray(project.screens) && project.screens.length > 0 && (
        <section className="w-full py-12 sm:py-20 border-t border-black/10 bg-white">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 mb-4 sm:mb-6 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: FRAMER_EASE }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FF6036] text-white text-xs font-black uppercase tracking-wider mb-5 shadow-sm"
            >
              INTERACTIVE APP FLOW
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15, ease: FRAMER_EASE }}
              className="text-3xl sm:text-5xl font-black tracking-tight text-[#151515] leading-[1.08]"
            >
              Experience every screen in motion.
            </motion.h2>
          </div>

          <PhoneDeckCarousel screens={project.screens} />
        </section>
      )}

      {/* Previous / Next Project Switcher */}
      {(prevProject || nextProject) && (
        <section className="max-w-[1200px] mx-auto px-6 sm:px-10 pb-24 sm:pb-32">
          <div className="border-t border-black/10 pt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            {prevProject ? (
              <button
                type="button"
                onClick={() => onSelectProject && onSelectProject(prevProject)}
                className="group text-left p-6 sm:p-7 rounded-2xl border border-black/10 bg-black/[0.015] hover:bg-[#151515] hover:text-white transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#626262] group-hover:text-white/60 mb-2">
                  <ArrowLeft size={14} />
                  <span>Previous Project · {prevProject.year}</span>
                </div>
                <div className="text-xl sm:text-2xl font-black tracking-tight">
                  {prevProject.title}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#FF6036]">
                  {prevProject.category}
                </div>
              </button>
            ) : (
              <div className="hidden md:block" />
            )}

            {nextProject && (
              <button
                type="button"
                onClick={() => onSelectProject && onSelectProject(nextProject)}
                className="group text-right p-6 sm:p-7 rounded-2xl border border-black/10 bg-black/[0.015] hover:bg-[#151515] hover:text-white transition-all duration-300 cursor-pointer flex flex-col items-end"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#626262] group-hover:text-white/60 mb-2">
                  <span>Next Project · {nextProject.year}</span>
                  <ArrowRight size={14} />
                </div>
                <div className="text-xl sm:text-2xl font-black tracking-tight">
                  {nextProject.title}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#FF6036]">
                  {nextProject.category}
                </div>
              </button>
            )}
          </div>
        </section>
      )}
    </motion.article>
  );
}
