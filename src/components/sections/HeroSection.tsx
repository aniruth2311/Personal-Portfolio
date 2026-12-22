import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';
import {
  CINEMATIC_EASE,
  KineticText,
  MagneticWrapper,
  ScrambleText,
} from '../motion/MotionPrimitives';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-slate-800/70 bg-[#06080D]/15"
    >
      {/* Subtle read-contrast scrim leaving the fixed thunderstorm lightning canvas visible behind content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#06080D]/55 via-[#06080D]/20 to-transparent"
      />

      {/* Giant Full-Width Uppercase PORTFOLIO Poster Backdrop (Obsidian / Cobalt / Ice-Blue) */}
      <div
        aria-hidden="true"
        data-testid="hero-portfolio-backdrop"
        className="pointer-events-none absolute inset-x-0 top-2 z-[1] flex select-none justify-center overflow-hidden px-2 sm:top-4 lg:top-3"
      >
        <span
          className="font-display block w-full max-w-[1380px] text-center text-[clamp(3.6rem,15.2vw,13.4rem)] leading-[0.86] font-extrabold tracking-[0.11em] uppercase"
          style={{
            backgroundImage:
              'linear-gradient(to bottom, rgba(255, 255, 255, 0.70), rgba(147, 197, 253, 0.55), rgba(59, 130, 246, 0.20))',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(224, 242, 254, 0.35)',
            textShadow:
              '0 0 28px rgba(147, 197, 253, 0.35), 0 0 8px rgba(255, 255, 255, 0.18)',
          }}
        >
          PORTFOLIO
        </span>
      </div>

      {/* Main Hero Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1220px] flex-1 flex-col justify-center px-4 pt-16 pb-6 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28 lg:pb-8">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6">
            {/* Greeting */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: CINEMATIC_EASE }}
              className="mb-2 text-sm font-medium tracking-wider text-[#93C5FD] uppercase sm:text-base"
            >
              <ScrambleText text="Hello, I'm" as="span" duration={0.25} />
            </motion.div>

            {/* Name Kinetic Reveal */}
            <h1 id="hero-heading" className="font-display tracking-tight text-white">
              <KineticText
                text="A. ANIRUTH"
                mode="chars"
                delay={0.08}
                stagger={0.028}
                as="span"
                className="block text-4xl font-bold leading-[1.02] tracking-[-0.025em] sm:text-5xl lg:text-[4.2rem]"
              />
            </h1>

            {/* Professional Role */}
            <div className="mt-3 flex items-center gap-3 overflow-hidden">
              <motion.span
                aria-hidden="true"
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.22, ease: CINEMATIC_EASE }}
                className="hidden h-[2px] w-8 origin-left bg-[#3B82F6] sm:block"
              />
              <KineticText
                text="FULL STACK DEVELOPER"
                mode="words"
                delay={0.22}
                stagger={0.055}
                as="span"
                className="font-display block text-lg font-semibold tracking-wider text-slate-200 sm:text-xl lg:text-[1.5rem]"
              />
            </div>

            {/* Concise High-Impact Introduction */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: CINEMATIC_EASE }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
              style={{ textWrap: 'balance' }}
            >
              <ScrambleText
                text="Building intelligent full-stack web applications, AI-powered solutions, and interactive 3D experiences—turning real-world ideas into clean, scalable digital products."
                as="span"
                duration={0.38}
                delay={0.08}
              />
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.65, ease: CINEMATIC_EASE }}
              className="mt-6 flex flex-wrap items-center gap-3.5 lg:mt-7 lg:gap-4"
            >
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2.5 rounded-lg border border-slate-700 bg-[#0D121B]/90 px-6 py-3.5 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6]/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Mail className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>Get In Touch</span>
                </button>
              </MagneticWrapper>
            </motion.div>

            {/* Location Indicator below CTA buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.75, ease: CINEMATIC_EASE }}
              className="mt-5 flex items-center gap-2 text-sm text-slate-300 sm:mt-6"
            >
              <MapPin className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <ScrambleText text="Based in Chennai, India" as="span" duration={0.3} />
            </motion.div>
          </div>

          {/* Right Column: Single Strictly Stationary Prominent Portrait Positioned Below Backdrop Headline */}
          <div className="flex justify-center lg:col-span-6 lg:mt-3 lg:justify-end">
            <div className="w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[315px]">
              {/* Strictly Static Portrait — Zero Card Background, Border, Frame, Shadow, Mask, or Overlays */}
              <div data-testid="hero-portrait-static-frame">
                <img
                  src="/assets/aistudio/portrait_cutout.png"
                  alt="Portrait of A. Aniruth, Full Stack Developer"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Anchor & Scroll Cue */}
      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-4 pb-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-t border-slate-800/70 pt-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
            <span className="font-mono-tabular text-[#93C5FD]">01</span>
            <ScrambleText text="Full Stack Engineering" as="span" duration={0.3} />
            <span aria-hidden="true" className="text-slate-700">·</span>
            <ScrambleText text="AI Systems" as="span" duration={0.26} delay={0.03} />
            <span aria-hidden="true" className="text-slate-700">·</span>
            <ScrambleText text="Interactive Web" as="span" duration={0.28} delay={0.05} />
          </div>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="group inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-[#93C5FD]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
