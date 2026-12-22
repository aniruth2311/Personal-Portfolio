import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronUp, Info, Lock, Mail } from 'lucide-react';
import { FEATURED_PROJECTS, PORTFOLIO_PROFILE } from '../../data/portfolioData';
import { buildProjectDemoMailto } from '../../utils/portfolioLogic';
import {
  CINEMATIC_EASE,
  MagneticWrapper,
  SectionRevealHeading,
  ScrambleText,
} from '../motion/MotionPrimitives';
import { ProjectArtwork } from '../projects/ProjectArtwork';

interface ProjectsSectionProps {
  onRequestProjectDemo: (projectTitle: string) => void;
}

export function ProjectsSection({ onRequestProjectDemo }: ProjectsSectionProps) {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const [focusedProjectIdx, setFocusedProjectIdx] = useState<number>(0);
  const prefersReduced = useReducedMotion();

  const toggleDetails = (projectId: string) => {
    setExpandedProjectId((prev) => (prev === projectId ? null : projectId));
  };

  const focusProject = (index: number, projectId: string) => {
    setFocusedProjectIdx(index);
    const el = document.getElementById(`project-card-${projectId}`);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-b border-slate-800/70 bg-[#06080D]/18 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionRevealHeading
            number="04."
            title="Featured Projects"
            id="projects-heading"
            subtitle="Three full-stack, AI-integrated engineering platforms. All source repositories are private; visitors interested in source code, walkthroughs, or live demos can reach out directly."
          />

          <div className="inline-flex items-center gap-2 text-xs text-slate-400">
            <Lock className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
            <ScrambleText
              text="Private Repositories · Direct Demo Requests Only"
              as="span"
              duration={0.32}
            />
          </div>
        </div>

        {/* Project Index Switcher (Non-Rotating) */}
        <div className="mb-10 flex flex-col justify-between gap-4 rounded-xl border border-slate-800/80 bg-[#0A0F18]/90 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/45 bg-[#0D121B]">
              <span className="font-mono-tabular text-xs font-semibold text-[#93C5FD]">
                0{focusedProjectIdx + 1}
              </span>
            </div>
            <div>
              <ScrambleText
                text="Engineering Project Index"
                as="p"
                className="text-xs font-semibold text-white"
                duration={0.28}
              />
              <ScrambleText
                text="Select a system below to focus and inspect its blueprint & stack"
                as="p"
                className="text-[11px] text-slate-400"
                duration={0.34}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {FEATURED_PROJECTS.map((proj, idx) => {
              const isCurrent = idx === focusedProjectIdx;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => focusProject(idx, proj.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isCurrent
                      ? 'border-[#3B82F6] bg-[#2563EB] text-white'
                      : 'border-slate-800 bg-[#0D121B] text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <span className="font-mono-tabular mr-1.5 opacity-80">{proj.number}</span>
                  {proj.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-12">
          {FEATURED_PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            const isExpanded = expandedProjectId === project.id;
            const mailtoHref = buildProjectDemoMailto(PORTFOLIO_PROFILE.email, project.title);

            return (
              <motion.article
                id={`project-card-${project.id}`}
                key={project.id}
                onViewportEnter={() => setFocusedProjectIdx(index)}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.04 }}
                transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
                className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0D121B]/90 transition-colors duration-300 hover:border-[#3B82F6]/40"
              >
                <div className="grid grid-cols-1 items-stretch gap-0 lg:grid-cols-12">
                  {/* Abstract Domain Visual Column */}
                  <div
                    className={`p-6 sm:p-8 lg:col-span-5 ${
                      isReversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                    } border-b border-slate-800/80 lg:border-b-0`}
                  >
                    <ProjectArtwork project={project} />
                  </div>

                  {/* Narrative & Primary Actions Column */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                        <motion.span
                          initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
                          className="font-mono-tabular text-sm font-semibold text-[#60A5FA]"
                        >
                          {project.number}
                        </motion.span>
                        <span aria-hidden="true">·</span>
                        <ScrambleText text={project.category} as="span" duration={0.32} />
                      </div>

                      <div className="overflow-hidden">
                        <motion.h3
                          initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                          whileInView={{ y: '0%', opacity: 1 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{ duration: 0.5, delay: 0.06, ease: CINEMATIC_EASE }}
                          className="font-display mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                        >
                          <ScrambleText text={project.title} as="span" duration={0.3} />
                        </motion.h3>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                        <ScrambleText text={project.description} as="span" duration={0.38} />
                      </p>

                      {/* Key Features with subtle stagger */}
                      <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-5 text-sm text-slate-300">
                        {project.highlights.map((item, hIdx) => (
                          <motion.li
                            key={item}
                            initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{
                              duration: 0.36,
                              delay: Math.min(0.06 + hIdx * 0.04, 0.25),
                              ease: CINEMATIC_EASE,
                            }}
                            className="flex items-start gap-2.5"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                            />
                            <ScrambleText text={item} as="span" duration={0.36} />
                          </motion.li>
                        ))}
                      </ul>

                      {/* Primary Tech Preview (Deduplicated Inline Text List) */}
                      <div className="mt-5 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                        <ScrambleText text="Core Stack: " as="span" className="font-medium text-slate-200" duration={0.26} />
                        <ScrambleText
                          text={Array.from(
                            new Set(
                              project.stackGroups
                                .slice(0, 3)
                                .flatMap((g) => g.items.slice(0, 3)),
                            ),
                          ).join(' · ')}
                          as="span"
                          duration={0.34}
                        />
                      </div>

                      {project.importantNote && (
                        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-slate-800 bg-[#090D14] p-3.5 text-xs leading-relaxed text-slate-300">
                          <Info
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]"
                            aria-hidden="true"
                          />
                          <ScrambleText text={project.importantNote} as="span" duration={0.36} />
                        </div>
                      )}
                    </div>

                    {/* Action Bar */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-6">
                      <MagneticWrapper strength={0.14}>
                        <button
                          type="button"
                          onClick={() => onRequestProjectDemo(project.title)}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD] sm:text-sm"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Request Project Details &amp; Demo</span>
                        </button>
                      </MagneticWrapper>

                      <button
                        type="button"
                        onClick={() => toggleDetails(project.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`project-details-${project.id}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111722] px-4 py-2.5 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-[#3B82F6]/60 hover:text-white sm:text-sm"
                      >
                        <span>
                          {isExpanded ? 'Hide Architecture & Stack' : 'Inspect Architecture & Stack'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expandable Deep Technical Architecture & Stack Drawer */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`project-details-${project.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
                      className="overflow-hidden border-t border-slate-800/90 bg-[#090D14]/95"
                    >
                      <div className="space-y-8 p-6 sm:p-8">

                        {project.problemAndWorkflow && (
                          <div className="space-y-6 rounded-xl border border-slate-800 bg-[#0D121B] p-5 sm:p-6">
                            <div>
                              <h4 className="font-display text-base font-semibold text-white">
                                <ScrambleText text="Problem Addressed" as="span" duration={0.28} />
                              </h4>
                              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                                <ScrambleText text={project.problemAndWorkflow.problem} as="span" duration={0.36} />
                              </p>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                              {project.problemAndWorkflow.roles.map((r) => (
                                <div
                                  key={r.role}
                                  className="rounded-lg border border-slate-800/80 bg-[#090D14] p-4"
                                >
                                  <h5 className="text-sm font-semibold text-[#93C5FD]">
                                    <ScrambleText text={r.role} as="span" duration={0.26} />
                                  </h5>
                                  <ul className="mt-2 space-y-1 text-xs text-slate-300">
                                    {r.actions.map((action) => (
                                      <li key={action}>· {action}</li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>

                            <div>
                              <h5 className="text-sm font-semibold text-white">
                                <ScrambleText text="AI Capabilities" as="span" duration={0.28} />
                              </h5>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                                <ScrambleText
                                  text={project.problemAndWorkflow.aiCapabilities.join(' · ')}
                                  as="span"
                                  duration={0.34}
                                />
                              </p>
                            </div>
                          </div>
                        )}

                        <div>
                          <h4 className="font-display mb-4 text-base font-semibold text-white">
                            <ScrambleText text="Complete Technology Stack" as="span" duration={0.3} />
                          </h4>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {project.stackGroups.map((group) => (
                              <div
                                key={group.layer}
                                className="rounded-xl border border-slate-800/80 bg-[#0D121B] p-4"
                              >
                                <h5 className="text-xs font-semibold tracking-wide text-[#93C5FD]">
                                  <ScrambleText text={group.layer} as="span" duration={0.28} />
                                </h5>
                                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                                  <ScrambleText text={group.items.join(' · ')} as="span" duration={0.34} />
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                       </div>
                     </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
