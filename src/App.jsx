import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import TwistBandHero from './components/TwistBandHero';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import BigTextSection from './components/BigTextSection';
import ToolsSection from './components/ToolsSection';
import AwardsSection from './components/AwardsSection';
import MovingMarquees from './components/MovingMarquees';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import CertificatePage from './components/CertificatePage';
import ProjectPage from './components/ProjectPage';
import BottomLiquidGlass from './components/BottomLiquidGlass';
import { siteData } from './data/siteData';

const CERT_HASH_PREFIX = '#/certificate/';
const PROJECT_HASH_PREFIX = '#/project/';

function getIdFromHash(prefix) {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash || '';
  if (!hash.startsWith(prefix)) return null;
  return decodeURIComponent(hash.slice(prefix.length));
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedAwardId, setSelectedAwardId] = useState(() =>
    getIdFromHash(CERT_HASH_PREFIX)
  );
  const [selectedProjectPageId, setSelectedProjectPageId] = useState(() =>
    getIdFromHash(PROJECT_HASH_PREFIX)
  );

  const selectedAward = useMemo(
    () => siteData.awards.find((item) => item.id === selectedAwardId) || null,
    [selectedAwardId]
  );

  const selectedProjectPage = useMemo(
    () =>
      siteData.selectedProjects.find(
        (item) => item.id === selectedProjectPageId
      ) || null,
    [selectedProjectPageId]
  );

  useEffect(() => {
    const scrollToHashTarget = (rawHash) => {
      const targetId = (rawHash || '').replace(/^#/, '');
      if (!targetId) return;
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (targetId === 'hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      });
    };

    const handleHashChange = () => {
      const nextCertId = getIdFromHash(CERT_HASH_PREFIX);
      const nextProjectId = getIdFromHash(PROJECT_HASH_PREFIX);
      setSelectedAwardId(nextCertId);
      setSelectedProjectPageId(nextProjectId);

      if (nextCertId || nextProjectId) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        scrollToHashTarget(window.location.hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenCertificate = (item) => {
    if (!item?.id) return;
    setSelectedProjectPageId(null);
    setSelectedAwardId(item.id);
    window.location.hash = `${CERT_HASH_PREFIX}${encodeURIComponent(item.id)}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenProject = (item) => {
    if (!item?.id) return;
    setSelectedAwardId(null);
    setSelectedProject(null);
    setSelectedProjectPageId(item.id);
    window.location.hash = `${PROJECT_HASH_PREFIX}${encodeURIComponent(item.id)}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const returnToSection = (sectionId) => {
    setSelectedAwardId(null);
    setSelectedProjectPageId(null);
    window.location.hash = `#${sectionId}`;
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#151515] font-sans selection:bg-[#FF6036] selection:text-white">
      {/* Floating Glass Pill Navigation */}
      <Navbar
        navLinks={siteData.navLinks}
        brand={siteData.brand.name}
        brandAccent={siteData.brand.accent}
        logoUrl={siteData.brand.logoUrl}
      />

      {selectedAward ? (
        <CertificatePage
          award={selectedAward}
          allAwards={siteData.awards}
          onBack={() => returnToSection('awards')}
          onSelectAward={handleOpenCertificate}
        />
      ) : selectedProjectPage ? (
        <ProjectPage
          project={selectedProjectPage}
          allProjects={siteData.selectedProjects}
          onBack={() => returnToSection('projects')}
          onSelectProject={handleOpenProject}
        />
      ) : (
        <>

      {/* Hero Section: 3D Twist Band Showcase */}
      <TwistBandHero
        projects={siteData.heroProjects}
        onSelectProject={(proj) => setSelectedProject(proj)}
        hint="DRAG TO SPIN"
        autoSpeed={6}
        twist={34}
        tilt={20}
        radius={4.2}
      />

      {/* Stats Metric Row */}
      <StatsSection stats={siteData.brand.stats} />

      {/* About the Studio / Engineer Section */}
      <AboutSection brand={siteData.brand} />

      {/* Featured Projects Grid matching Menoa */}
      <ProjectsSection
        projects={siteData.selectedProjects}
        onSelectProject={handleOpenProject}
      />

      {/* Big Statement Section with Highlights & Metrics */}
      <BigTextSection />

      {/* Tools & Platforms: Aperture Accordion */}
      <ToolsSection />

      {/* Awards & Recognition Table */}
      <AwardsSection
        awards={siteData.awards}
        onSelectAward={handleOpenCertificate}
      />

      {/* Dual Contrasting Marquees (Orange & Charcoal Bands) */}
      <MovingMarquees marquees={siteData.marquees} />

      {/* Services Provided & SoftTech Client Showcase */}
      <TestimonialsSection services={siteData.servicesProvided} />
        </>
      )}

      {/* Footer with Wavy Ribbon Marquee & Giant Wordmark */}
      <Footer
        ribbonImages={siteData.ribbonImages}
        brand={siteData.brand.name}
        wordmark={siteData.brand.wordmark || "Aditi Anil Gavasane"}
        logoUrl={siteData.brand.logoUrl}
        brandAccent={siteData.brand.accent}
        contactEmail={siteData.brand.contactEmail}
        githubUrl={siteData.brand.githubUrl}
        linkedinUrl={siteData.brand.linkedinUrl}
        leetcodeUrl={siteData.brand.leetcodeUrl}
        resumeUrl={siteData.brand.resumeUrl}
        phone={siteData.brand.phone}
        address={siteData.brand.address}
      />

      {/* Interactive Project Viewer Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Ambient Bottom Viewport Liquid Glassmorphism Overlay */}
      <BottomLiquidGlass />
    </div>
  );
}
