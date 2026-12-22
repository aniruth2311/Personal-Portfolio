import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE, PORTFOLIO_SECTIONS } from '../../data/portfolioData';
import { CINEMATIC_EASE, MagneticWrapper } from '../motion/MotionPrimitives';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const DESKTOP_NAV_IDS = ['about', 'skills', 'projects', 'experience', 'education'];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  const desktopLinks = PORTFOLIO_SECTIONS.filter((s) => DESKTOP_NAV_IDS.includes(s.id));

  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY > 24;
      setScrolled((prev) => (prev !== nextScrolled ? nextScrolled : prev));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-slate-800/90 bg-[#06080D]/95'
          : 'border-b border-transparent bg-[#06080D]/40'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean AA Monogram + Developer Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1"
              y="1"
              width="30"
              height="30"
              rx="7"
              fill="#0D121B"
              stroke="rgba(59,130,246,0.6)"
              strokeWidth="1.5"
            />
            <path
              d="M8.5 22.5L13 9.5L17.5 22.5M10.2 18.2H15.8M18.5 22.5L21.5 13L24.5 22.5M19.8 19H23.2"
              stroke="#F1F5F9"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-sm font-semibold tracking-tight text-slate-100 sm:text-base">
            {PORTFOLIO_PROFILE.name}
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links with Sliding Indicator */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {desktopLinks.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(section.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {section.shortLabel}
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'navbar-active-underline'}
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#3B82F6]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticWrapper strength={0.14} className="hidden sm:inline-block">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD]"
            >
              Get In Touch
            </button>
          </MagneticWrapper>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0D121B] text-slate-200 transition-colors hover:border-slate-700 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Responsive Mobile Navigation Drawer (All 8 Sections) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
            className="overflow-hidden border-t border-slate-800/80 bg-[#06080D] md:hidden"
          >
            <ul className="grid grid-cols-2 gap-2 px-4 py-4">
              {PORTFOLIO_SECTIONS.map((section, idx) => {
                const isActive = activeSection === section.id;
                return (
                  <motion.li
                    key={section.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: idx * 0.03,
                      ease: CINEMATIC_EASE,
                    }}
                  >
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(section.id);
                      }}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-[#2563EB]/70 bg-[#2563EB]/15 text-white'
                          : 'border-slate-800/80 bg-[#0D121B] text-slate-300 hover:text-white'
                      }`}
                    >
                      <span className="font-mono-tabular text-xs text-[#60A5FA]">
                        {section.number}
                      </span>
                      <span className="truncate">{section.label}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
