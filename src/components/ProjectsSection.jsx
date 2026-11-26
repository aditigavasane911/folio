import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectsSection({ projects = [], onSelectProject }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [activeTab, setActiveTab] = useState('featured'); // 'featured' (3 cards) or 'all' (4 cards)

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

  const defaultProjects = [
    {
      id: "auten",
      title: "Auten - AI Agency",
      category: "Web design & AI",
      year: "2026",
      shapeImage: "/images/shapes/shape-torus.png",
      image: "/images/projects/project-auten.jpg",
      description: "Campaign plans built around real audiences, autonomous AI workflows, and measurable conversion goals.",
      client: "Auten AI Studio",
      services: ["Web Design", "Frontend Engineering", "Conversion UX"]
    },
    {
      id: "renance",
      title: "Renance - Dashboard",
      category: "Product design & Telemetry",
      year: "2026",
      shapeImage: "/images/shapes/shape-cross.png",
      image: "/images/projects/project-renance.jpg",
      description: "Clear positioning and telemetry for growth, so every financial decision pulls in the right direction.",
      client: "Renance Capital",
      services: ["Product Design", "Design Systems", "Analytics Telemetry"]
    },
    {
      id: "sona",
      title: "Sona - Automation platform",
      category: "Systems architecture",
      year: "2025",
      shapeImage: "/images/shapes/shape-star.png",
      image: "/images/projects/project-sona.jpg",
      description: "From first sketch to launch-ready cloud product, shaping developer orchestration tools engineers love to use.",
      client: "Sona Technologies",
      services: ["Systems Architecture", "API Integration", "Product Design"]
    },
    {
      id: "kael",
      title: "Kael - Operations workflow",
      category: "Enterprise UX",
      year: "2025",
      shapeImage: "/images/shapes/shape-torus.png",
      image: "/images/projects/project-kael.jpg",
      description: "Operations workspace eliminating manual sales reporting bottlenecks, inventory friction, and lead routing delays.",
      client: "Kael Operations",
      services: ["Enterprise UX", "Workflow Automation", "Process Engineering"]
    }
  ];

  const allProjects = projects && projects.length > 0 ? projects : defaultProjects;
  // If 'featured', show the top 3 cards to perfectly match the 3-column Framer layout in the recording
  const displayProjects = activeTab === 'featured' ? allProjects.slice(0, 3) : allProjects;

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full bg-white py-24 sm:py-32 lg:py-36 overflow-hidden border-b border-black/5"
    >
      {/* Subtle Dot Pattern Background matching Framer Agenciex */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(circle, #151515 1.2px, transparent 1.2px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, #000 30%, transparent 100%)'
        }}
      />

      <div className="relative max-w-[1240px] w-full mx-auto px-6 sm:px-8 lg:px-10">
        {/* Section Header: Headline */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-14 sm:mb-18">
          <h2
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s cubic-bezier(0.5, 1, 0.89, 1) 0.15s, transform 0.6s cubic-bezier(0.5, 1, 0.89, 1) 0.15s'
            }}
            className="text-4xl sm:text-5xl lg:text-[60px] font-black tracking-tight text-[#151515] leading-[1.1]"
          >
            Projects engineered for scale,<br className="hidden sm:block" /> built with craft.
          </h2>

          {/* Optional Filter Pills if more than 3 projects available */}
          {allProjects.length > 3 && (
            <div
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 0.6s cubic-bezier(0.5, 1, 0.89, 1) 0.25s, transform 0.6s cubic-bezier(0.5, 1, 0.89, 1) 0.25s'
              }}
              className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#151515]/5 border border-black/5 mt-6"
            >
              <button
                type="button"
                onClick={() => setActiveTab('featured')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeTab === 'featured'
                    ? 'bg-white text-[#151515] shadow-sm'
                    : 'text-[#737373] hover:text-[#151515]'
                }`}
              >
                Featured (3)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeTab === 'all'
                    ? 'bg-white text-[#151515] shadow-sm'
                    : 'text-[#737373] hover:text-[#151515]'
                }`}
              >
                All Projects ({allProjects.length})
              </button>
            </div>
          )}
        </div>

        {/* Responsive Grid matching the Framer Agenciex card layout */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            displayProjects.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2 xl:grid-cols-4'
          } gap-6 sm:gap-8 justify-items-center`}
        >
          {displayProjects.map((project, index) => {
            // Framer exact stagger: 300ms, 600ms, 900ms, 1200ms
            const delayMs = 300 * (index + 1);

            return (
              <div
                key={project.id || project.title}
                onClick={() => onSelectProject && onSelectProject(project)}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.6s cubic-bezier(0.5, 1, 0.89, 1) ${delayMs}ms, transform 0.6s cubic-bezier(0.5, 1, 0.89, 1) ${delayMs}ms`,
                  background: 'linear-gradient(0deg, rgba(254, 243, 240, 0.5) 0%, #FFF6F3 100%)'
                }}
                className="group relative w-full max-w-[400px] h-[430px] rounded-[16px] overflow-hidden p-8 sm:p-10 flex flex-col justify-between cursor-pointer border border-[#FFDDD4]/60 transition-all duration-300 ease-out hover:shadow-[0px_20px_60px_0px_rgba(0,0,0,0.08)] hover:-translate-y-1 mx-auto"
              >
                {/* Circular Background Glow from Framer */}
                <div
                  className="absolute -left-[50px] -top-[70px] w-[400px] h-[400px] rounded-full bg-[#FFDDD4] opacity-20 pointer-events-none"
                />

                {/* Top Section: Title & Description */}
                <div className="relative z-10 flex flex-col">
                  <h3 className="text-2xl sm:text-[26px] font-bold text-[#151515] tracking-tight leading-tight group-hover:text-[#FF6036] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#666666] font-normal leading-relaxed mt-2.5 max-w-[280px]">
                    {project.description}
                  </p>
                </div>

                {/* Middle Spacer */}
                <div className="flex-1 min-h-[30px]" />

                {/* Bottom Row */}
                <div className="relative z-10 flex items-end justify-between w-full">
                  {/* Action Pill: Framer Agenciex Vibrant Orange Circle with ArrowUpRight */}
                  <div className="w-[50px] h-[50px] rounded-full bg-[#FF6036] text-white flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1">
                    <ArrowUpRight size={22} strokeWidth={2.2} />
                  </div>
                </div>

                {/* Bottom-Right Visual: Custom Phone Mockup (when provided) or 3D Glossy Shape */}
                {project.mockupImage ? (
                  <div className="pointer-events-none absolute -bottom-3 right-5 sm:right-6 w-[124px] sm:w-[132px] aspect-[1/2.02] rounded-[24px] bg-[#151515] p-[4px] shadow-[0_20px_45px_rgba(0,0,0,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.37,0,0.63,1)] group-hover:scale-105 group-hover:-translate-y-2">
                    <div className="relative w-full h-full rounded-[20px] bg-white overflow-hidden">
                      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-2.5 rounded-full bg-[#151515] z-10" />
                      <img
                        src={project.mockupImage}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top pt-3.5 block"
                      />
                    </div>
                  </div>
                ) : (
                  <img
                    src={project.shapeImage || "/images/shapes/shape-torus.png"}
                    alt={project.title}
                    loading="lazy"
                    className="absolute bottom-[30px] right-[24px] w-[165px] h-[165px] sm:w-[178px] sm:h-[178px] object-contain pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.37,0,0.63,1)] group-hover:scale-105"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Section Footer: Prompt matching Framer Agenciex */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s cubic-bezier(0.5, 1, 0.89, 1) 1000ms, transform 0.6s cubic-bezier(0.5, 1, 0.89, 1) 1000ms'
          }}
          className="flex justify-center text-center mt-14 sm:mt-18"
        >
          <p className="text-base sm:text-lg text-[#151515] font-normal">
            Interested in engineering or AI collaborations?{' '}
            <a
              href="#contact"
              className="font-semibold underline underline-offset-4 decoration-[#FF6036] hover:text-[#FF6036] transition-colors"
            >
              Get in touch.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
