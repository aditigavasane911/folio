import React, { useState } from 'react';
import { ArrowUpRight, Compass, Layers, Sparkles } from 'lucide-react';

export default function ServicesSection({ servicesOverview = [], industryTabs = [], onSelectProject }) {
  const [activeTabId, setActiveTabId] = useState(industryTabs[0]?.id || 'beauty');

  const activeTab = industryTabs.find((t) => t.id === activeTabId) || industryTabs[0];

  const serviceIcons = [Compass, Layers, Sparkles];

  return (
    <section id="services" className="relative w-full bg-white py-24 sm:py-32 overflow-hidden border-b border-black/10">
      <div className="max-w-[1920px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F7F7] border border-black/10 shadow-sm text-xs font-bold uppercase tracking-wider text-[#151515] mb-8">
          <span className="w-2 h-2 rounded-full bg-[#FF6036]" />
          <span>Agency services</span>
        </div>

        {/* Section Heading */}
        <div className="max-w-4xl mb-16 sm:mb-20">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#151515] leading-[1.05]">
            We help brands launch, <span className="text-[#FF6036]">stand out</span> and sell more.
          </h2>
        </div>

        {/* 3 Core Services Cards matching Framer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-24">
          {servicesOverview.map((item, i) => {
            const Icon = serviceIcons[i % serviceIcons.length];
            return (
              <div
                key={item.title}
                className="bg-[#F7F7F7] p-8 sm:p-10 rounded-3xl border border-black/5 hover:border-black/20 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-black/10 flex items-center justify-center text-[#FF6036] mb-8 group-hover:scale-110 group-hover:bg-[#FF6036] group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#151515] mb-4">{item.title}</h3>
                  <p className="text-[#626262] leading-relaxed text-base sm:text-lg">
                    {item.description}
                  </p>
                </div>

                <div className="pt-8 flex items-center gap-2 text-sm font-bold text-[#151515] group-hover:text-[#FF6036] transition-colors">
                  <span>Explore capability</span>
                  <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Industries We Work With Interactive Showcase */}
        <div className="bg-[#151515] text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle glow background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6036]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-12">
            {/* Header row */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#FF6036]">
                  INDUSTRIES WE WORK WITH
                </span>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mt-2">
                  Brands we build, across every shelf and screen.
                </h3>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FF6036] text-white font-bold text-sm hover:bg-[#e04a22] transition-colors self-start md:self-auto shrink-0 shadow-lg"
              >
                <span>Start a project</span>
                <ArrowUpRight size={18} />
              </a>
            </div>

            {/* Tab Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {industryTabs.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-5 py-2.5 rounded-full text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#151515] shadow-md scale-105'
                        : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {tab.name}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Panel */}
            {activeTab && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/5 border border-white/10 p-8 sm:p-10 rounded-2xl">
                <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                  <div>
                    <h4 className="text-2xl sm:text-3xl font-extrabold mb-4">{activeTab.name}</h4>
                    <p className="text-lg text-white/80 leading-relaxed max-w-2xl">
                      {activeTab.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/10">
                    <div>
                      <div className="text-3xl sm:text-4xl font-black text-[#FF6036]">
                        {activeTab.stat1.value}
                      </div>
                      <div className="text-xs uppercase tracking-wider text-white/60 mt-1 font-semibold">
                        {activeTab.stat1.label}
                      </div>
                    </div>
                    <div>
                      <div className="text-3xl sm:text-4xl font-black text-white">
                        {activeTab.stat2.value}
                      </div>
                      <div className="text-xs uppercase tracking-wider text-white/60 mt-1 font-semibold">
                        {activeTab.stat2.label}
                      </div>
                    </div>
                  </div>

                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6036] hover:text-white transition-colors self-start"
                  >
                    <span>View the case study</span>
                    <ArrowUpRight size={18} />
                  </a>
                </div>

                <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-[260px] sm:h-[320px] border border-white/10 shadow-lg group">
                  <img
                    src={activeTab.image}
                    alt={activeTab.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
