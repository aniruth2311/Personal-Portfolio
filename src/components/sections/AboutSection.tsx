import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Cpu, Globe2, Layers, MapPin, Sparkles, Terminal } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';
import { CINEMATIC_EASE, ScrambleText, SectionRevealHeading } from '../motion/MotionPrimitives';

const FOCUS_PILLARS = [
  {
    icon: Code2,
    title: 'Full-Stack Systems',
    detail: 'Frontend interfaces, REST APIs, and relational databases.',
    stackSummary: 'React · Node.js · FastAPI · PostgreSQL · MySQL',
  },
  {
    icon: Sparkles,
    title: 'AI Integration',
    detail: 'Applied machine learning, NLP pipelines, and Gemini workflows.',
    stackSummary: 'Scikit-learn · TF-IDF · Classification · Gemini API',
  },
  {
    icon: Terminal,
    title: 'Interactive 3D',
    detail: 'WebGL and Three.js spatial visualization experiences.',
    stackSummary: 'Three.js · WebGL · Spatial Visualization',
  },
];

const ARCHITECTURE_TIERS = [
  {
    id: 'ui',
    tier: 'Layer 01',
    title: 'Client Interface & State',
    tech: 'React · TypeScript · Tailwind CSS · HTML5',
    icon: Layers,
  },
  {
    id: 'api',
    tier: 'Layer 02',
    title: 'API Services & Intelligence',
    tech: 'FastAPI · Express.js · Spring Boot · Scikit-learn',
    icon: Cpu,
  },
  {
    id: 'data',
    tier: 'Layer 03',
    title: 'Relational Persistence & Security',
    tech: 'PostgreSQL · MySQL · JWT · RBAC',
    icon: Globe2,
  },
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const activePillar = FOCUS_PILLARS[activePillarIdx];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#06080D]/18 py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionRevealHeading
            number="02."
            title="About Me"
            id="about-heading"
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.5, delay: 0.08, ease: CINEMATIC_EASE }}
            className="font-display max-w-xl text-xl font-semibold leading-snug text-slate-200 sm:text-2xl"
            style={{ textWrap: 'balance' }}
          >
            <ScrambleText
              text="Transforming full-stack architecture and artificial intelligence into practical, human-centered web experiences."
              as="span"
              duration={0.36}
            />
          </motion.p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Narrative & Interactive Pillars Column */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800/85 bg-[#0D121B]/90 p-6 sm:p-8 lg:col-span-7">
            <div>
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
                className="mb-6 flex flex-wrap items-center gap-3 border-b border-slate-800/80 pb-5 text-sm"
              >
                <ScrambleText text={PORTFOLIO_PROFILE.name} as="span" className="font-semibold text-white" duration={0.28} />
                <span aria-hidden="true" className="text-slate-600">·</span>
                <ScrambleText text={PORTFOLIO_PROFILE.role} as="span" className="text-[#93C5FD]" duration={0.3} />
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                  <ScrambleText text={PORTFOLIO_PROFILE.location} as="span" duration={0.3} />
                </span>
              </motion.div>

              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <motion.p
                    key={paragraph}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: CINEMATIC_EASE,
                    }}
                  >
                    <ScrambleText text={paragraph} as="span" duration={0.36} delay={idx * 0.03} />
                  </motion.p>
                ))}
              </div>
            </div>

            {/* Interactive Focus Areas */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
              {FOCUS_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isActive = idx === activePillarIdx;
                return (
                  <motion.button
                    key={pillar.title}
                    type="button"
                    onMouseEnter={() => setActivePillarIdx(idx)}
                    onClick={() => setActivePillarIdx(idx)}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.04 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.1 + idx * 0.06,
                      ease: CINEMATIC_EASE,
                    }}
                    className={`group rounded-lg border p-4 text-left transition-colors duration-200 ${
                      isActive
                        ? 'border-[#3B82F6]/70 bg-[#101827]'
                        : 'border-slate-800/90 bg-[#090D14] hover:border-[#3B82F6]/45'
                    }`}
                  >
                    <Icon
                      className="mb-2 h-4 w-4 text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <ScrambleText
                      text={pillar.title}
                      as="p"
                      className="text-sm font-semibold text-slate-100"
                      duration={0.28}
                    />
                    <ScrambleText
                      text={pillar.detail}
                      as="p"
                      className="mt-1 text-xs leading-relaxed text-slate-400"
                      duration={0.34}
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interactive Geometric Axis Systems Stack Panel (Zero Portrait, No Plain Rectangular Wrapper) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0D121B]/90 p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <ScrambleText
                  text="SYSTEM ARCHITECTURE"
                  as="span"
                  className="font-mono-tabular tracking-wider text-[#93C5FD]"
                  duration={0.3}
                />
                <ScrambleText text="Chennai · India" as="span" className="text-slate-500" duration={0.28} />
              </div>

              {/* Restored Interactive Geometric Axis Diagram (Directly on Panel Surface) */}
              <div
                data-testid="system-architecture-axis"
                data-active-pillar={activePillar.title}
                className="mt-4 flex flex-col items-center"
              >
                <svg
                  viewBox="0 0 320 154"
                  className="h-36 w-full max-w-[320px]"
                  role="img"
                  aria-label={`System architecture tri-axis highlighting ${activePillar.title}`}
                >
                  {/* Subtle Coordinate Grid & Concentric Calibrations */}
                  <line
                    x1="28"
                    y1="74"
                    x2="292"
                    y2="74"
                    stroke="rgba(148,163,184,0.12)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <line
                    x1="160"
                    y1="14"
                    x2="160"
                    y2="142"
                    stroke="rgba(148,163,184,0.12)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <circle
                    cx="160"
                    cy="74"
                    r="52"
                    fill="none"
                    stroke="rgba(59,130,246,0.18)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="160"
                    cy="74"
                    r="26"
                    fill="rgba(37,99,235,0.08)"
                    stroke="rgba(147,197,253,0.28)"
                    strokeWidth="1"
                  />

                  {/* Connecting Tri-Axis Triangle Lattice */}
                  <polygon
                    points="64,38 256,38 160,126"
                    fill="rgba(37,99,235,0.05)"
                    stroke="rgba(148,163,184,0.22)"
                    strokeWidth="1"
                  />

                  {/* Axis 0: Full-Stack Systems (Top-Left Vector) */}
                  <line
                    x1="160"
                    y1="74"
                    x2="64"
                    y2="38"
                    stroke={activePillarIdx === 0 ? '#60A5FA' : 'rgba(148,163,184,0.32)'}
                    strokeWidth={activePillarIdx === 0 ? 2.2 : 1.2}
                  />
                  {/* Axis 1: AI Integration (Top-Right Vector) */}
                  <line
                    x1="160"
                    y1="74"
                    x2="256"
                    y2="38"
                    stroke={activePillarIdx === 1 ? '#60A5FA' : 'rgba(148,163,184,0.32)'}
                    strokeWidth={activePillarIdx === 1 ? 2.2 : 1.2}
                  />
                  {/* Axis 2: Interactive 3D (Bottom Vertical Vector) */}
                  <line
                    x1="160"
                    y1="74"
                    x2="160"
                    y2="126"
                    stroke={activePillarIdx === 2 ? '#60A5FA' : 'rgba(148,163,184,0.32)'}
                    strokeWidth={activePillarIdx === 2 ? 2.2 : 1.2}
                  />

                  {/* Axis Endpoint Nodes */}
                  {[
                    { idx: 0, x: 64, y: 38, label: '01 FULL-STACK', tx: 64, ty: 24, anchor: 'middle' as const },
                    { idx: 1, x: 256, y: 38, label: '02 AI / NLP', tx: 256, ty: 24, anchor: 'middle' as const },
                    { idx: 2, x: 160, y: 126, label: '03 INTERACTIVE 3D', tx: 160, ty: 145, anchor: 'middle' as const },
                  ].map((node) => {
                    const isSelected = activePillarIdx === node.idx;
                    return (
                      <g
                        key={node.label}
                        className="cursor-pointer"
                        onClick={() => setActivePillarIdx(node.idx)}
                      >
                        {isSelected && (
                          <motion.circle
                            layoutId={prefersReduced ? undefined : 'about-axis-halo'}
                            cx={node.x}
                            cy={node.y}
                            r="11"
                            fill="rgba(59,130,246,0.18)"
                            stroke="#93C5FD"
                            strokeWidth="1.2"
                            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                          />
                        )}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isSelected ? 5 : 3.8}
                          fill={isSelected ? '#3B82F6' : '#0D121B'}
                          stroke={isSelected ? '#E0F2FE' : '#64748B'}
                          strokeWidth="1.5"
                        />
                        <text
                          x={node.tx}
                          y={node.ty}
                          textAnchor={node.anchor}
                          fill={isSelected ? '#93C5FD' : '#64748B'}
                          fontSize="9"
                          fontWeight={isSelected ? '700' : '500'}
                          letterSpacing="0.08em"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Central Origin Core */}
                  <circle cx="160" cy="74" r="5" fill="#2563EB" stroke="#BAE6FD" strokeWidth="1.5" />
                </svg>

                {/* Open Active Pillar Readout Aligned to Axis (No Plain Box Wrapper) */}
                <div className="mt-2 w-full border-t border-slate-800/75 pt-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-white">
                      <ScrambleText text={activePillar.title} as="span" duration={0.28} />
                    </h3>
                    <span className="font-mono-tabular text-[11px] text-[#60A5FA]">
                      AXIS 0{activePillarIdx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    <ScrambleText text={activePillar.detail} as="span" duration={0.32} />
                  </p>
                  <p className="font-mono-tabular mt-2 text-[11px] text-[#93C5FD]">
                    <ScrambleText text={activePillar.stackSummary} as="span" duration={0.34} />
                  </p>
                </div>
              </div>
            </div>

            {/* Layered Vertical Architecture Tiers */}
            <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-5">
              {ARCHITECTURE_TIERS.map((layer, idx) => {
                const Icon = layer.icon;
                return (
                  <motion.div
                    key={layer.id}
                    initial={prefersReduced ? false : { opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.06 + idx * 0.05,
                      ease: CINEMATIC_EASE,
                    }}
                    className="rounded-xl border border-slate-800/85 bg-[#090D14]/95 p-4"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 font-semibold text-slate-100">
                        <Icon className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                        <ScrambleText text={layer.title} as="span" duration={0.3} />
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[#60A5FA]">
                        {layer.tier}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400">
                      <ScrambleText text={layer.tech} as="span" duration={0.32} />
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
