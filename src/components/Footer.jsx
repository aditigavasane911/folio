import React from 'react';
import RibbonMarquee from './RibbonMarquee';
import { ArrowUpRight, FileText, Mail, MapPin, Phone } from 'lucide-react';

function LinkedInMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-7 h-7"
      role="img"
      aria-hidden="true"
    >
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M7.5 9.75H4.9v8.55h2.6V9.75zM6.2 5.7a1.52 1.52 0 1 0 0 3.04 1.52 1.52 0 0 0 0-3.04zm12.9 7.18c0-2.66-1.42-3.9-3.32-3.9-1.53 0-2.21.84-2.6 1.43v-1.22H10.7c.03.8 0 8.55 0 8.55h2.5v-4.78c0-.26.02-.51.1-.7.2-.5.67-1.03 1.46-1.03 1.03 0 1.44.78 1.44 1.93v4.58h2.5l-.1-4.86z"
      />
    </svg>
  );
}

export default function Footer({
  ribbonImages = [],
  brand = 'Archon',
  wordmark = 'Aditi Anil Gavasane',
  logoUrl = '/images/logo.png',
  brandAccent = '',
  contactEmail = 'aditigavsane@gmail.com',
  githubUrl = 'https://github.com/aditigavasane911',
  linkedinUrl = 'https://www.linkedin.com/in/aditi-gavasane-126b1232b/',
  leetcodeUrl = '',
  resumeUrl = '/resume/Aditi_Anil_Gavasane_Forward_Deployed_Engineer.pdf',
  phone = '+918856011818',
  address = 'Akluj, Maharashtra, India'
}) {
  const cleanPhoneHref = `tel:${String(phone).replace(/\s+/g, '')}`;
  const mapsHref = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
  const resumeHref =
    resumeUrl ||
    `mailto:${contactEmail}?subject=${encodeURIComponent('Request Resume / CV')}`;

  const iconLinks = [
    {
      label: 'GitHub',
      href: githubUrl,
      external: true,
      iconNode: (
        <img
          src="/images/tool-logos/github.svg"
          alt="GitHub"
          className="w-7 h-7 object-contain"
        />
      )
    },
    {
      label: 'LinkedIn',
      href: linkedinUrl,
      external: true,
      iconNode: <LinkedInMark />
    },
    {
      label: 'Resume / CV',
      href: resumeHref,
      external: Boolean(resumeUrl),
      iconNode: <FileText size={28} strokeWidth={1.9} className="text-[#FF6036]" />
    },
    ...(leetcodeUrl
      ? [
          {
            label: 'LeetCode',
            href: leetcodeUrl,
            external: true,
            iconNode: (
              <img
                src="/images/tool-logos/leetcode.svg"
                alt="LeetCode"
                className="w-7 h-7 object-contain"
              />
            )
          }
        ]
      : [])
  ];

  const contactDetails = [
    {
      label: contactEmail,
      href: `mailto:${contactEmail}`,
      external: false,
      icon: Mail
    },
    {
      label: phone,
      href: cleanPhoneHref,
      external: false,
      icon: Phone
    },
    {
      label: address,
      href: mapsHref,
      external: true,
      icon: MapPin
    }
  ];

  return (
    <footer id="contact" className="relative w-full bg-[#151515] text-white overflow-hidden pt-16">
      {/* Ribbon Stage with Wavy Sine Curve */}
      <div className="w-full relative mb-12 sm:mb-16">
        <RibbonMarquee
          images={ribbonImages}
          ribbonColor="#FF6036"
          cardColor="#151515"
          ribbonWidth={76}
          amplitude={60}
          wavelength={1100}
          cardWidth={92}
          cardHeight={122}
          gap={78}
          radius={10}
          speed={55}
          twistSpeed={0.6}
        />
      </div>

      <div className="max-w-[1920px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Call to Action matching Framer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-16 border-b border-white/10">
          <div className="md:col-span-8">
            <span className="text-xs uppercase font-bold tracking-widest text-[#FF6036] mb-2 block">
              GET IN TOUCH · LET’S MAKE GREAT WORK TOGETHER
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Have an engineering role, AI build, or hackathon idea? Let’s connect.
            </h2>
          </div>

          <div className="md:col-span-4 flex flex-col sm:flex-row md:justify-end gap-3">
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#FF6036] hover:bg-[#e04a22] text-white font-bold text-base transition-all duration-200 hover:scale-105 shadow-xl"
            >
              <Mail size={18} />
              <span>{contactEmail}</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        {/* Giant Wordmark with Logo spanning full screen */}
        <div className="py-10 sm:py-16 select-none overflow-hidden text-center -mx-6 sm:-mx-10 lg:-mx-16">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-[2vw] px-4 group">
            {logoUrl && (
              <div className="w-16 h-16 sm:w-[6.5vw] sm:h-[6.5vw] lg:w-[6vw] lg:h-[6vw] rounded-full bg-white p-2 sm:p-[0.75vw] flex items-center justify-center shadow-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={logoUrl}
                  alt={wordmark || brand}
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div className="text-[9.5vw] sm:text-[6.8vw] lg:text-[6.2vw] leading-[0.98] sm:leading-none font-black tracking-tighter text-white/90 group-hover:text-white transition-colors duration-300 whitespace-normal sm:whitespace-nowrap">
              {wordmark || 'Aditi Anil Gavasane'}
              {brandAccent && <span className="text-[#FF6036]">{brandAccent}</span>}
            </div>
          </div>
        </div>

        {/* Centered Contact & Logo Links Strip */}
        <div className="py-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          {/* Logo-Only Links: GitHub, LinkedIn, Resume/CV */}
          <div className="flex items-center justify-center gap-6">
            {iconLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className="inline-flex items-center justify-center p-1 hover:scale-110 hover:opacity-90 transition-transform duration-200"
              >
                {item.iconNode}
              </a>
            ))}
          </div>

          <span
            aria-hidden="true"
            className="hidden md:inline-block w-px h-5 bg-white/15"
          />

          {/* Direct Contact: Email, Phone & Address */}
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-white/80 hover:text-[#FF6036] transition-colors"
                >
                  <Icon size={15} className="text-[#FF6036] flex-shrink-0" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 pb-14 sm:pb-16 border-t border-white/5 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-white/50 text-center">
          <p>© 2026 {wordmark || brand}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
