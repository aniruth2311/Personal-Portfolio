import { motion, useReducedMotion } from 'framer-motion';
import { Activity, Cpu, Globe2, Layers, ShieldCheck, Workflow } from 'lucide-react';
import type { FeaturedProject } from '../../data/portfolioData';
import { ScrambleText } from '../motion/MotionPrimitives';

interface ProjectArtworkProps {
  project: FeaturedProject;
}

export function ProjectArtwork({ project }: ProjectArtworkProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="group relative flex h-full min-h-[320px] w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/80 bg-[#0A0F18]/90 p-6 transition-colors duration-300 hover:border-[#3B82F6]/50">
      {/* Subtle ambient radial mesh */}
      <div
        className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-300 group-hover:opacity-90"
        style={{
          backgroundImage:
            'radial-gradient(circle at 28% 24%, rgba(37, 99, 235, 0.18), transparent 58%), radial-gradient(circle at 78% 76%, rgba(147, 197, 253, 0.1), transparent 52%)',
        }}
      />

      <div className="relative flex h-full flex-col justify-between">
        {/* Top schematic header */}
        <div className="flex items-center justify-between text-xs text-slate-400">
          <ScrambleText
            text={`PROJECT ${project.number}`}
            as="span"
            className="font-mono-tabular tracking-wider text-[#93C5FD]"
            duration={0.28}
          />
          <ScrambleText
            text="Abstract Domain Blueprint"
            as="span"
            className="text-slate-500"
            duration={0.32}
          />
        </div>

        {/* Central Domain Artwork */}
        <div className="my-5 flex items-center justify-center">
          {project.id === 'medivision-ai' && (
            <div className="flex w-full max-w-[300px] flex-col items-center">
              <div className="h-44 w-full">
                <svg viewBox="0 0 260 166" className="h-full w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="mv-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="130"
                    cy="83"
                    r="66"
                    fill="none"
                    stroke="rgba(148,163,184,0.2)"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="130"
                    cy="83"
                    r="46"
                    fill="none"
                    stroke="#3B82F6"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                    strokeDasharray="10 6"
                  />
                  <circle
                    cx="130"
                    cy="83"
                    r="24"
                    fill="rgba(37,99,235,0.14)"
                    stroke="#93C5FD"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                  {/* Stylized Anatomy Lattice */}
                  <path
                    d="M 85 33 C 110 58, 150 58, 175 33 M 85 133 C 110 108, 150 108, 175 133"
                    fill="none"
                    stroke="url(#mv-grad)"
                    strokeWidth="1.5"
                  />
                  {/* Continuous ECG Waveform Sweep */}
                  <motion.path
                    d="M 24 83 L 68 83 L 80 64 L 92 104 L 106 54 L 120 96 L 134 83 L 236 83"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={prefersReduced ? false : { pathLength: 0.15, opacity: 0.5 }}
                    animate={
                      prefersReduced
                        ? undefined
                        : { pathLength: [0.15, 1, 1], opacity: [0.6, 1, 0.6] }
                    }
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <circle cx="130" cy="83" r="4" fill="#BAE6FD" />
                </svg>
              </div>
              <div className="relative z-10 mt-2 flex w-full items-center justify-end gap-1.5 text-[11px] text-slate-400">
                <Activity className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <ScrambleText text="3D Anatomy · Preventive AI" as="span" duration={0.3} />
              </div>
            </div>
          )}

          {project.id === 'rescuenet' && (
            <div className="flex w-full max-w-[300px] flex-col items-center">
              <div className="h-44 w-full" data-testid="rescuenet-orbital-blueprint">
                <svg viewBox="0 0 260 166" className="h-full w-full" aria-hidden="true">
                  {/* Concentric Orbital Geospatial Axes */}
                  <ellipse
                    cx="130"
                    cy="83"
                    rx="95"
                    ry="52"
                    fill="none"
                    stroke="rgba(148,163,184,0.18)"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="130"
                    cy="83"
                    rx="70"
                    ry="38"
                    fill="none"
                    stroke="rgba(96,165,250,0.34)"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="130"
                    cy="83"
                    rx="44"
                    ry="22"
                    fill="rgba(37,99,235,0.12)"
                    stroke="#3B82F6"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />

                  {/* Restored Continuous Moving Orbital Lines Traveling Along Geospatial Axes */}
                  {!prefersReduced && (
                    <>
                      <ellipse
                        data-testid="rescuenet-orbital-line-outer"
                        cx="130"
                        cy="83"
                        rx="95"
                        ry="52"
                        fill="none"
                        stroke="#93C5FD"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeDasharray="96 380"
                        className="animate-rescuenet-orbit-outer"
                      />
                      <ellipse
                        data-testid="rescuenet-orbital-line-inner"
                        cx="130"
                        cy="83"
                        rx="70"
                        ry="38"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeDasharray="76 274"
                        className="animate-rescuenet-orbit-inner"
                      />
                      <g
                        data-testid="rescuenet-axis-sweep"
                        className="animate-rescuenet-axis-sweep"
                      >
                        <line
                          x1="130"
                          y1="83"
                          x2="200"
                          y2="83"
                          stroke="#60A5FA"
                          strokeOpacity="0.72"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <circle cx="200" cy="83" r="3" fill="#E0F2FE" />
                      </g>
                    </>
                  )}

                  {/* Geospatial coordination vectors */}
                  <line
                    x1="55"
                    y1="52"
                    x2="130"
                    y2="83"
                    stroke="#93C5FD"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="204"
                    y1="56"
                    x2="130"
                    y2="83"
                    stroke="#93C5FD"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="176"
                    y1="126"
                    x2="130"
                    y2="83"
                    stroke="#60A5FA"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />
                  {/* Sector Nodes */}
                  <circle cx="55" cy="52" r="4.5" fill="#1E293B" stroke="#93C5FD" strokeWidth="1.5" />
                  <circle cx="204" cy="56" r="4.5" fill="#1E293B" stroke="#93C5FD" strokeWidth="1.5" />
                  <circle cx="176" cy="126" r="4.5" fill="#1E293B" stroke="#60A5FA" strokeWidth="1.5" />
                  <circle cx="130" cy="83" r="6" fill="#2563EB" stroke="#BAE6FD" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="relative z-10 mt-2 flex w-full items-center justify-end gap-1.5 text-[11px] text-slate-400">
                <Globe2 className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <ScrambleText text="Digital Twin · Geospatial" as="span" duration={0.3} />
              </div>
            </div>
          )}

          {project.id === 'resolveiq-ai' && (
            <div className="flex w-full max-w-[300px] flex-col items-center">
              <div className="h-44 w-full">
                <svg viewBox="0 0 260 166" className="h-full w-full" aria-hidden="true">
                  {/* Multi-role routing architecture */}
                  <rect
                    x="24"
                    y="32"
                    width="54"
                    height="28"
                    rx="6"
                    fill="#111827"
                    stroke="rgba(148,163,184,0.4)"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="24"
                    y="106"
                    width="54"
                    height="28"
                    rx="6"
                    fill="#111827"
                    stroke="rgba(148,163,184,0.4)"
                    strokeWidth="1.2"
                  />
                  <motion.rect
                    x="105"
                    y="66"
                    width="56"
                    height="34"
                    rx="7"
                    fill="rgba(37,99,235,0.22)"
                    stroke="#3B82F6"
                    strokeWidth="1.6"
                    animate={prefersReduced ? undefined : { y: [66, 63, 66] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <rect
                    x="188"
                    y="32"
                    width="50"
                    height="28"
                    rx="6"
                    fill="#111827"
                    stroke="rgba(147,197,253,0.48)"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="188"
                    y="106"
                    width="50"
                    height="28"
                    rx="6"
                    fill="#111827"
                    stroke="rgba(147,197,253,0.48)"
                    strokeWidth="1.2"
                  />

                  <path
                    d="M 78 46 C 92 46, 92 83, 105 83"
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M 78 120 C 92 120, 92 83, 105 83"
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M 161 83 C 174 83, 174 46, 188 46"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M 161 83 C 174 83, 174 120, 188 120"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="1.4"
                  />

                  {/* Animated Routing Signal Packets */}
                  {!prefersReduced && (
                    <>
                      <motion.circle
                        r="3"
                        fill="#93C5FD"
                        animate={{
                          cx: [78, 92, 105, 161, 174, 188],
                          cy: [46, 64, 83, 83, 64, 46],
                          opacity: [0, 1, 1, 1, 1, 0],
                        }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                      />
                      <motion.circle
                        r="3"
                        fill="#60A5FA"
                        animate={{
                          cx: [78, 92, 105, 161, 174, 188],
                          cy: [120, 102, 83, 83, 102, 120],
                          opacity: [0, 1, 1, 1, 1, 0],
                        }}
                        transition={{ duration: 2.8, delay: 1.4, repeat: Infinity, ease: 'linear' }}
                      />
                    </>
                  )}

                  <circle cx="133" cy="83" r="4" fill="#BAE6FD" />
                </svg>
              </div>
              <div
                data-testid="resolveiq-blueprint-label"
                className="relative z-10 mt-2 flex w-full items-center justify-end gap-1.5 text-[11px] text-slate-400"
              >
                <Workflow className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <ScrambleText text="AI Triage · RBAC Matrix" as="span" duration={0.3} />
              </div>
            </div>
          )}
        </div>

        {/* Structured Layer Matrix Preview */}
        <div className="mt-auto space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {project.stackGroups.slice(0, 4).map((group) => (
              <div
                key={group.layer}
                className="rounded-lg border border-slate-800/80 bg-[#070B12] px-3 py-2 transition-colors group-hover:border-slate-700/90"
              >
                <ScrambleText
                  text={group.layer}
                  as="p"
                  className="text-[11px] font-medium text-[#93C5FD]"
                  duration={0.28}
                />
                <p className="mt-0.5 truncate text-[11px] text-slate-400">
                  <ScrambleText
                    text={group.items.slice(0, 2).join(', ')}
                    as="span"
                    duration={0.3}
                  />
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              <ScrambleText
                text={`${project.stackGroups.length} Architecture Layers`}
                as="span"
                duration={0.3}
              />
            </span>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <ScrambleText text="Full-Stack + AI" as="span" duration={0.28} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
