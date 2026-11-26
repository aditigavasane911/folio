import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate
} from 'framer-motion';
import {
  Code,
  Layers,
  Terminal,
  Database,
  Cpu,
  Workflow,
  Cloud,
  Trophy,
  Plus
} from 'lucide-react';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function ToolsSection() {
  const [activeIndex, setActiveIndex] = useState(0); // Default first panel open
  const [isMobile, setIsMobile] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  // Scroll-driven reveal matching Agenciex: sweeps open (10% -> 100%) on scroll down and closes (100% -> 10%) on scroll up
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start center']
  });

  const bgWidth = useTransform(scrollYProgress, [0, 1], ['10%', '100%']);
  const clipRightInset = useMotionValue(0);
  const clipPath = useMotionTemplate`inset(-300px ${clipRightInset}px -300px -300px)`;

  // Measure window for responsive layout mode (horizontal on >= 860px, vertical on mobile)
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 860);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Sync content clip-path right inset with the expanding dark background edge
  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mq = window.matchMedia('(max-width: 991px)');
    const updateCompact = () => setIsCompactViewport(mq.matches);
    updateCompact();
    mq.addEventListener('change', updateCompact);

    const metrics = { left: 0, width: 0, sectionWidth: 1 };

    const updateClip = () => {
      const progress = Math.min(1, Math.max(0, scrollYProgress.get()));
      const revealedWidth = metrics.sectionWidth * (0.1 + 0.9 * progress);
      clipRightInset.set(
        Math.max(0, metrics.left + metrics.width - revealedWidth)
      );
    };

    const measure = () => {
      const contentEl = contentRef.current;
      const sectionEl = sectionRef.current;
      if (!contentEl || !sectionEl) return;
      const contentRect = contentEl.getBoundingClientRect();
      const sectionRect = sectionEl.getBoundingClientRect();
      metrics.left = contentRect.left - sectionRect.left;
      metrics.width = contentRect.width;
      metrics.sectionWidth = sectionRect.width || 1;
      updateClip();
    };

    measure();
    const unsubscribeScroll = scrollYProgress.on('change', updateClip);
    window.addEventListener('resize', measure);

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(measure)
        : null;
    if (ro && contentRef.current) ro.observe(contentRef.current);
    if (ro && sectionRef.current) ro.observe(sectionRef.current);

    return () => {
      mq.removeEventListener('change', updateCompact);
      window.removeEventListener('resize', measure);
      unsubscribeScroll();
      ro?.disconnect();
    };
  }, [scrollYProgress, clipRightInset]);

  const toolCategories = [
    {
      id: 'dev-environments',
      index: '01',
      title: 'Development Environments & IDEs',
      shortTitle: 'IDEs & Editors',
      category: 'Core Engineering',
      icon: Terminal,
      tone: '#FF6036',
      coverColor: '#17181C',
      image: '/images/tools/art-copper.png',
      tools: [
        { name: 'Visual Studio Code (VS Code)', logo: '/images/tool-logos/vscode.svg' },
        { name: 'Antigravity IDE', logo: '/images/tool-logos/antigravity.svg' },
        { name: 'IntelliJ IDEA', logo: '/images/tool-logos/intellij.svg' },
        { name: 'Android Studio', logo: '/images/tool-logos/androidstudio.svg' }
      ]
    },
    {
      id: 'ui-ux-design',
      index: '02',
      title: 'UI/UX Design & Prototyping',
      shortTitle: 'Design & Prototyping',
      category: 'Product & Craft',
      icon: Layers,
      tone: '#DDA7B8',
      coverColor: '#1C181B',
      image: '/images/tools/art-rose.png',
      tools: [
        { name: 'Figma', logo: '/images/tool-logos/figma.svg' },
        { name: 'Canva', logo: '/images/tool-logos/canva.svg' },
        { name: 'Framer', logo: '/images/tool-logos/framer.svg' },
        { name: 'Google Stitch', logo: '/images/tool-logos/stitch.png', rounded: true },
        { name: 'Draw.io', logo: '/images/tool-logos/drawio.svg' },
        { name: 'Lovable', logo: '/images/tool-logos/lovable.svg' }
      ]
    },
    {
      id: 'api-testing',
      index: '03',
      title: 'API Development & Testing',
      shortTitle: 'API & Testing',
      category: 'Service Architecture',
      icon: Code,
      tone: '#82BEDF',
      coverColor: '#161B21',
      image: '/images/tools/art-blue.png',
      tools: [
        { name: 'Postman', logo: '/images/tool-logos/postman.svg' },
        { name: 'Swagger / OpenAPI', logo: '/images/tool-logos/swagger.svg' }
      ]
    },
    {
      id: 'version-control',
      index: '04',
      title: 'Version Control & Collaboration',
      shortTitle: 'Version Control',
      category: 'Team & Workflow',
      icon: Layers,
      tone: '#9CC4AE',
      coverColor: '#171D1A',
      image: '/images/tools/art-celadon.png',
      tools: [
        { name: 'Git', logo: '/images/tool-logos/git.svg' },
        { name: 'GitHub', logo: '/images/tool-logos/github.svg' },
        { name: 'Notion', logo: '/images/tool-logos/notion.svg' }
      ]
    },
    {
      id: 'database-backend',
      index: '05',
      title: 'Database & Backend Management',
      shortTitle: 'Databases & Backend',
      category: 'Data Infrastructure',
      icon: Database,
      tone: '#AE8EE7',
      coverColor: '#1B1724',
      image: '/images/tools/art-violet.png',
      tools: [
        { name: 'MySQL Workbench', logo: '/images/tool-logos/mysql.svg' },
        { name: 'Supabase', logo: '/images/tool-logos/supabase.svg' },
        { name: 'Firebase', logo: '/images/tool-logos/firebase.svg' },
        { name: 'XAMPP', logo: '/images/tool-logos/xampp.svg' },
        { name: 'MongoDB', logo: '/images/tool-logos/mongodb.svg' }
      ]
    },
    {
      id: 'ai-ml-data',
      index: '06',
      title: 'AI, ML & Data Science Tools',
      shortTitle: 'AI & Data Science',
      category: 'Intelligence & Models',
      icon: Cpu,
      tone: '#FF7A59',
      coverColor: '#201817',
      image: '/images/tools/art-copper.png',
      tools: [
        { name: 'Google Colab', logo: '/images/tool-logos/googlecolab.svg' },
        { name: 'Jupyter Notebook', logo: '/images/tool-logos/jupyter.svg' },
        { name: 'Kaggle', logo: '/images/tool-logos/kaggle.svg' },
        { name: 'ChatGPT', logo: '/images/tool-logos/chatgpt.svg' },
        { name: 'Google Gemini', logo: '/images/tool-logos/gemini.svg' },
        { name: 'Hugging Face', logo: '/images/tool-logos/huggingface.svg' }
      ]
    },
    {
      id: 'automation-workflows',
      index: '07',
      title: 'Automation & AI Workflows',
      shortTitle: 'Automation Workflows',
      category: 'Agentic Automation',
      icon: Workflow,
      tone: '#56B4D3',
      coverColor: '#151C21',
      image: '/images/tools/art-blue.png',
      tools: [
        { name: 'n8n', logo: '/images/tool-logos/n8n.svg' }
      ]
    },
    {
      id: 'deployment-platforms',
      index: '08',
      title: 'Deployment & Development Platforms',
      shortTitle: 'Cloud & Deployment',
      category: 'Infrastructure & Edge',
      icon: Cloud,
      tone: '#A4CD89',
      coverColor: '#171D17',
      image: '/images/tools/art-celadon.png',
      tools: [
        { name: 'Vercel', logo: '/images/tool-logos/vercel.svg' },
        { name: 'Netlify', logo: '/images/tool-logos/netlify.svg' },
        { name: 'Replit', logo: '/images/tool-logos/replit.svg' },
        { name: 'Firebase Hosting', logo: '/images/tool-logos/firebase.svg' }
      ]
    },
    {
      id: 'competitive-programming',
      index: '09',
      title: 'Competitive Programming & Learning Platforms',
      shortTitle: 'Competitive Coding',
      category: 'Algorithms & Logic',
      icon: Trophy,
      tone: '#F5B852',
      coverColor: '#221C16',
      image: '/images/tools/art-rose.png',
      tools: [
        { name: 'Unstop', logo: '/images/tool-logos/unstop.png', rounded: true },
        { name: 'CodeChef', logo: '/images/tool-logos/codechef.svg' },
        { name: 'LeetCode', logo: '/images/tool-logos/leetcode.svg' }
      ]
    }
  ];

  return (
    <section
      id="tools"
      ref={sectionRef}
      className="relative w-full bg-white text-white py-24 sm:py-32 overflow-x-clip border-b border-black/10"
    >
      {/* Expanding Dark Canvas Background matching scroll-linked wipe animation */}
      <motion.div
        aria-hidden="true"
        style={{ width: isCompactViewport ? '100%' : bgWidth }}
        className="absolute top-0 bottom-0 left-0 bg-[#0F1013] overflow-hidden z-0 pointer-events-none shadow-[16px_0_48px_rgba(0,0,0,0.12)]"
      >
        <div className="relative w-screen min-w-full h-full">
          {/* Background Subtle Gradient & Glow */}
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FF6036]/20 via-transparent to-transparent" />
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />
        </div>
      </motion.div>

      <motion.div
        ref={contentRef}
        style={isCompactViewport ? undefined : { clipPath }}
        className="relative z-10 max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12"
      >
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-[#FF6036] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF6036]" />
              <span>Tools I Use</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
              Engineering stack, creative suites{' '}
              <span className="text-[#FF6036]">&amp; applied platforms</span>.
            </h2>
          </div>

          {/* Category counter indicator */}
          <div className="flex items-center gap-3 text-xs font-mono tracking-wider text-white/40 uppercase">
            <span className="text-[#FF6036] font-bold text-sm">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span>/</span>
            <span>{String(toolCategories.length).padStart(2, '0')} Categories</span>
          </div>
        </div>

        {/* =========================================================================
            DESKTOP APERTURE ACCORDION (Horizontal Expanding Track)
           ========================================================================= */}
        {!isMobile ? (
          <div
            ref={containerRef}
            className="flex flex-row gap-2.5 w-full h-[540px] items-stretch select-none"
          >
            {toolCategories.map((item, index) => {
              const isOpen = activeIndex === index;
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={item.id}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  layout
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 32,
                    mass: 0.9
                  }}
                  style={{
                    backgroundColor: item.coverColor,
                    borderColor: isOpen ? `${item.tone}40` : 'rgba(255, 255, 255, 0.08)'
                  }}
                  className={`relative rounded-2xl overflow-hidden border cursor-pointer transition-colors duration-300 flex ${
                    isOpen ? 'flex-1 min-w-[500px]' : 'w-[84px] flex-shrink-0'
                  }`}
                >
                  {/* Active Tone Glow Backdrop */}
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.08 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{ backgroundColor: item.tone }}
                      className="absolute inset-0 pointer-events-none"
                    />
                  )}

                  {/* LEFT SPINE / COLLAPSED STATE */}
                  <div className="w-[84px] h-full flex flex-col justify-between items-center py-6 px-3 flex-shrink-0 relative z-10">
                    {/* Index & Status Mark */}
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-[11px] font-mono tracking-wider font-semibold text-white/40">
                        {item.index}
                      </span>
                      {/* Plus / Active Circular Indicator */}
                      <div
                        style={{
                          borderColor: isOpen ? item.tone : 'rgba(255, 255, 255, 0.15)',
                          backgroundColor: isOpen ? `${item.tone}20` : 'transparent'
                        }}
                        className="w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300"
                      >
                        {isOpen ? (
                          <span
                            style={{ backgroundColor: item.tone }}
                            className="w-2 h-2 rounded-full"
                          />
                        ) : (
                          <Plus size={14} className="text-white/40" />
                        )}
                      </div>
                    </div>

                    {/* Vertical Title (Rotated 180deg for natural bottom-up reading) */}
                    <div className="flex-1 flex items-center justify-center my-6">
                      <span
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)',
                          color: isOpen ? '#FFFFFF' : 'rgba(255, 255, 255, 0.6)'
                        }}
                        className="text-sm font-semibold tracking-wide whitespace-nowrap transition-colors"
                      >
                        {item.shortTitle}
                      </span>
                    </div>

                    {/* Category Icon */}
                    <div
                      style={{ color: isOpen ? item.tone : 'rgba(255, 255, 255, 0.3)' }}
                      className="transition-colors"
                    >
                      <IconComponent size={18} />
                    </div>
                  </div>

                  {/* EXPANDED CONTENT AREA */}
                  <AnimatePresence mode="wait">
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="flex-1 h-full p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden z-10"
                      >
                        {/* Top Info: Category Title */}
                        <div className="relative z-10 max-w-xl pt-1">
                          <h3 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-tight">
                            {item.title}
                          </h3>
                        </div>

                        {/* Clean Typographic Tools List with Official Logos (No Pill Boxes) */}
                        <div className="relative z-10 my-auto py-4">
                          <div
                            className={`grid ${
                              item.tools.length >= 4
                                ? 'grid-cols-1 sm:grid-cols-2'
                                : 'grid-cols-1'
                            } gap-x-8 gap-y-5 max-w-xl`}
                          >
                            {item.tools.map((tool) => (
                              <div
                                key={tool.name}
                                className="flex items-center gap-3.5 text-white/90 hover:text-white transition-colors group/tool"
                              >
                                <img
                                  src={tool.logo}
                                  alt={tool.name}
                                  className={`w-6 h-6 lg:w-7 lg:h-7 object-contain flex-shrink-0 transition-transform duration-300 group-hover/tool:scale-110 ${
                                    tool.rounded ? 'rounded-md' : ''
                                  }`}
                                />
                                <span className="text-lg lg:text-[20px] font-bold tracking-tight leading-snug">
                                  {tool.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* =========================================================================
              MOBILE APERTURE ACCORDION (Vertical Stacked Panels)
             ========================================================================= */
          <div className="flex flex-col gap-3 w-full">
            {toolCategories.map((item, index) => {
              const isOpen = activeIndex === index;
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: item.coverColor,
                    borderColor: isOpen ? `${item.tone}50` : 'rgba(255, 255, 255, 0.1)'
                  }}
                  className="rounded-2xl border overflow-hidden transition-all duration-300"
                >
                  {/* Mobile Header Trigger */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? -1 : index)}
                    className="w-full py-4 px-5 flex items-center justify-between text-left gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-semibold text-white/40">
                        {item.index}
                      </span>
                      <div
                        style={{ color: isOpen ? item.tone : 'rgba(255, 255, 255, 0.4)' }}
                        className="transition-colors"
                      >
                        <IconComponent size={18} />
                      </div>
                      <span className="text-base font-bold text-white tracking-tight">
                        {item.title}
                      </span>
                    </div>

                    <div
                      style={{
                        borderColor: isOpen ? item.tone : 'rgba(255, 255, 255, 0.2)',
                        backgroundColor: isOpen ? `${item.tone}25` : 'transparent'
                      }}
                      className="w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-transform duration-300"
                    >
                      <Plus
                        size={14}
                        style={{
                          transform: isOpen ? 'rotate(45deg)' : 'none',
                          color: isOpen ? item.tone : 'rgba(255, 255, 255, 0.6)'
                        }}
                        className="transition-transform duration-300"
                      />
                    </div>
                  </button>

                  {/* Mobile Body Content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-5 pb-6 pt-3 border-t border-white/5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-2">
                          {item.tools.map((tool) => (
                            <div
                              key={tool.name}
                              className="flex items-center gap-3 text-white/90"
                            >
                              <img
                                src={tool.logo}
                                alt={tool.name}
                                className={`w-5 h-5 object-contain flex-shrink-0 ${
                                  tool.rounded ? 'rounded-md' : ''
                                }`}
                              />
                              <span className="text-base font-bold tracking-tight">
                                {tool.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </section>
  );
}
