import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../../data/portfolioData';
import { CINEMATIC_EASE, ScrambleText, SectionRevealHeading } from '../motion/MotionPrimitives';

export function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-800/70 bg-[#080B12]/22 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionRevealHeading number="05." title="Experience" id="experience-heading" />
        </div>

        <div className="relative pl-6 sm:pl-8">
          {/* Self-Drawing Vertical Timeline Rail */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
            className="absolute top-2 bottom-2 left-2 w-px origin-top bg-gradient-to-b from-[#3B82F6] via-slate-700 to-slate-800 sm:left-3"
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item) => (
              <motion.article
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18, x: 12 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.04 }}
                transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
                className="relative rounded-2xl border border-slate-800/90 bg-[#0D121B]/90 p-6 transition-colors hover:border-[#3B82F6]/45 sm:p-8"
              >
                {/* Animated Timeline Marker */}
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15, ease: CINEMATIC_EASE }}
                  className="absolute top-8 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#3B82F6] bg-[#06080D] sm:-left-[27px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                </motion.span>

                <div className="flex flex-col justify-between gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      <ScrambleText text={item.role} as="span" duration={0.3} />
                    </h3>
                    <div className="mt-1.5 flex items-center gap-2 text-sm text-[#93C5FD]">
                      <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <ScrambleText text={item.company} as="span" duration={0.3} />
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm">
                    <Calendar className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    <ScrambleText text={item.period} as="span" className="font-mono-tabular" duration={0.3} />
                  </div>
                </div>

                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.responsibilities.map((point, idx) => (
                    <motion.li
                      key={point}
                      initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.38,
                        delay: 0.08 + idx * 0.04,
                        ease: CINEMATIC_EASE,
                      }}
                      className="flex items-start gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]"
                      />
                      <ScrambleText text={point} as="span" duration={0.36} />
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
