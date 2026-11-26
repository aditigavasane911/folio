import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, Mail } from 'lucide-react';

export default function Navbar({ navLinks = [], brand = 'Agencie', brandAccent = 'x', logoUrl }) {
  const [activeLink, setActiveLink] = useState('#hero');
  const [hoveredRect, setHoveredRect] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navContainerRef = useRef(null);

  // Update sliding pill rect on link hover
  const handleMouseEnter = (e) => {
    const target = e.currentTarget;
    const container = navContainerRef.current;
    if (!target || !container) return;

    const targetRect = target.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    setHoveredRect({
      left: targetRect.left - containerRect.left,
      top: targetRect.top - containerRect.top,
      width: targetRect.width,
      height: targetRect.height
    });
  };

  const handleMouseLeave = () => {
    setHoveredRect(null);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className="fixed top-5 left-0 right-0 z-40 px-6 sm:px-10 lg:px-16 flex items-center justify-between max-w-[1920px] w-full mx-auto pointer-events-none">
        {/* Brand Wordmark / Logo */}
        <a
          href="#hero"
          className="pointer-events-auto flex items-center gap-3 text-2xl sm:text-3xl font-black tracking-tight text-[#151515] hover:opacity-90 transition-opacity"
        >
          {logoUrl ? (
            <img src={logoUrl} alt={brand} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-contain" />
          ) : (
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#151515] flex items-center justify-center text-white text-base font-black shadow-md">
              A
            </span>
          )}
          <span className="flex items-center tracking-tight font-black">
            <span>{brand}</span>
            {brandAccent && <span className="text-[#FF6036]">{brandAccent}</span>}
          </span>
        </a>

        {/* Desktop Pill Navigation with Sliding Highlight */}
        <nav
          ref={navContainerRef}
          onMouseLeave={handleMouseLeave}
          className="hidden md:inline-flex pointer-events-auto relative items-center gap-0.5 p-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/10 shadow-sm"
          style={{ minWidth: 'max-content' }}
        >
          {/* Animated Sliding Orange Pill */}
          <span
            aria-hidden="true"
            className="absolute rounded-full bg-[#FF6036] transition-all duration-300 ease-out pointer-events-none"
            style={{
              left: hoveredRect ? `${hoveredRect.left}px` : '6px',
              top: hoveredRect ? `${hoveredRect.top}px` : '6px',
              width: hoveredRect ? `${hoveredRect.width}px` : (activeLink === '#hero' ? '76px' : '0px'),
              height: hoveredRect ? `${hoveredRect.height}px` : '38px',
              opacity: hoveredRect || activeLink === '#hero' ? 1 : 0
            }}
          />

          {/* Navigation Links with Rolling Text Animation */}
          {navLinks.map((item) => {
            const isHome = item.href === '#hero';
            const showWhite = hoveredRect ? false : (isHome && activeLink === '#hero');

            return (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={handleMouseEnter}
                onClick={() => setActiveLink(item.href)}
                className={`relative z-10 inline-flex items-center justify-center px-5 py-2.5 rounded-full text-[14px] font-semibold leading-none transition-colors duration-200 group ${
                  showWhite ? 'text-white' : 'text-[#151515]'
                }`}
              >
                {/* Rolling Text Container */}
                <span className="relative inline-block overflow-hidden h-[1.3em]">
                  <span className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                    <span className={`flex items-center justify-center h-[1.3em] ${showWhite ? 'text-white' : 'text-[#151515] group-hover:text-white'}`}>
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex items-center justify-center h-[1.3em] text-white"
                    >
                      {item.label}
                    </span>
                  </span>
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right "Get in touch" Button matching Framer */}
        <div className="hidden md:flex pointer-events-auto items-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 hover:bg-white text-[#151515] text-sm font-bold border border-black/10 shadow-sm transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Mail size={16} />
            <span>Get in touch</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden pointer-events-auto">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-11 h-11 rounded-full bg-white/80 backdrop-blur-md border border-black/10 flex items-center justify-center text-[#151515] shadow-sm active:scale-95 transition-all"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm md:hidden flex flex-col justify-start pt-24 px-6 pb-8 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 shadow-2xl border border-black/10 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-4 border-b border-black/10">
              <div className="flex items-center gap-2.5">
                {logoUrl && (
                  <img src={logoUrl} alt={brand} className="w-8 h-8 rounded-full object-contain" />
                )}
                <span className="text-xl font-black text-[#151515]">
                  {brand}{brandAccent && <span className="text-[#FF6036]">{brandAccent}</span>}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl text-base font-bold text-[#151515] hover:bg-[#FFF6F3] hover:text-[#FF6036] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FF6036] text-white font-bold text-sm shadow-md"
            >
              <Mail size={16} />
              <span>Get in touch</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
