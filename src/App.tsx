import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThunderstormBackdrop } from './components/background/ThunderstormBackdrop';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import {
  ScrollToTopButton,
  TopScrollProgressBar,
} from './components/motion/MotionPrimitives';
import { AboutSection } from './components/sections/AboutSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import {
  ContactSection,
  type ProjectInquirySelection,
} from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { PORTFOLIO_SECTIONS } from './data/portfolioData';

function PortfolioPage() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProjectInquiry, setSelectedProjectInquiry] =
    useState<ProjectInquirySelection | null>(null);
  const location = useLocation();

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleRequestProjectDemo = useCallback(
    (projectTitle: string) => {
      setSelectedProjectInquiry((prev) => ({
        title: projectTitle,
        nonce: (prev?.nonce ?? 0) + 1,
      }));
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const timer = window.setTimeout(() => scrollToSection(targetId), 80);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash, scrollToSection]);

  useEffect(() => {
    const sectionIds = PORTFOLIO_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const nextShow = window.scrollY > 540;
      setShowBackToTop((prev) => (prev !== nextShow ? nextShow : prev));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#06080D] text-[#F1F5F9]">
      <ThunderstormBackdrop />
      <TopScrollProgressBar />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      <main className="relative z-10">
        <HeroSection onNavigate={scrollToSection} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onRequestProjectDemo={handleRequestProjectDemo} />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection
          selectedProjectInquiry={selectedProjectInquiry}
          onClearProjectInquiry={() => setSelectedProjectInquiry(null)}
        />
      </main>
      <Footer onNavigate={scrollToSection} />
      <ScrollToTopButton visible={showBackToTop} onClick={() => scrollToSection('home')} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<PortfolioPage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
