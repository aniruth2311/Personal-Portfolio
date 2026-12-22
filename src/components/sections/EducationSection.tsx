import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRightLeft, BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS } from '../../data/portfolioData';
import { CINEMATIC_EASE, ScrambleText, SectionRevealHeading } from '../motion/MotionPrimitives';

export function EducationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-800/70 bg-[#06080D]/18 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <SectionRevealHeading
            number="06."
            title="Education"
            id="education-heading"
            subtitle="Academic progression in Computer Science and Engineering, including first-year foundation and second-year transfer continuation."
          />
        </div>

        {/* Academic Transfer Context Banner */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.04 }}
          transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
          className="mb-10 flex items-start gap-3 rounded-xl border border-[#2563EB]/35 bg-[#0D121B]/90 p-4 sm:p-5"
        >
          <ArrowRightLeft
            className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]"
            aria-hidden="true"
          />
          <div className="text-sm leading-relaxed text-slate-300">
            <ScrambleText
              text="Academic Transfer Progression: "
              as="span"
              className="font-semibold text-white"
              duration={0.28}
            />
            <ScrambleText
              text="I completed my first year of B.E. Computer Science and Engineering at SMK Fomra Institute of Technology (September 2023 – August 2024) and transferred to Agni College of Technology (August 2024 – May 2027), continuing my degree from the second year."
              as="span"
              duration={0.38}
            />
          </div>
        </motion.div>

        {/* Self-Drawing Academic Timeline */}
        <div className="relative pl-6 sm:pl-8">
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 1.0, ease: CINEMATIC_EASE }}
            className="absolute top-2 bottom-2 left-2 w-px origin-top bg-gradient-to-b from-[#3B82F6] via-slate-700 to-slate-800 sm:left-3"
          />

          <div className="space-y-6">
            {EDUCATION_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16, x: 10 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.04 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(idx * 0.08, 0.25),
                  ease: CINEMATIC_EASE,
                }}
                className="relative rounded-2xl border border-slate-800/90 bg-[#0D121B]/90 p-6 transition-colors hover:border-[#3B82F6]/45"
              >
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(0.1 + idx * 0.08, 0.35),
                    ease: CINEMATIC_EASE,
                  }}
                  className={`absolute top-7 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[27px] ${
                    item.status
                      ? 'border-[#3B82F6] bg-[#2563EB]/20'
                      : 'border-slate-600 bg-[#06080D]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.status ? 'bg-[#60A5FA]' : 'bg-slate-500'
                    }`}
                  />
                </motion.span>

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <ScrambleText text={item.level} as="span" className="font-medium text-[#93C5FD]" duration={0.28} />
                      {item.status && (
                        <>
                          <span aria-hidden="true">·</span>
                          <ScrambleText text={item.status} as="span" className="font-medium text-slate-200" duration={0.28} />
                        </>
                      )}
                    </div>

                    <h3 className="font-display mt-1.5 text-lg font-bold text-white sm:text-xl">
                      <ScrambleText text={item.institution} as="span" duration={0.32} />
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-300">
                      <GraduationCap className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <ScrambleText text={item.degreeOrBoard} as="span" duration={0.34} />
                    </p>
                  </div>

                  <ScrambleText
                    text={item.period}
                    as="span"
                    className="font-mono-tabular text-xs font-medium text-slate-400 sm:text-sm"
                    duration={0.3}
                  />
                </div>

                {item.transferNote && (
                  <p className="mt-4 border-t border-slate-800/80 pt-3.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    <ScrambleText text={item.transferNote} as="span" duration={0.36} />
                  </p>
                )}

                {item.subjects && (
                  <div className="mt-4 border-t border-slate-800/80 pt-3.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                      <BookOpen className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                      <ScrambleText text="Subjects:" as="span" duration={0.26} />
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
                      <ScrambleText text={item.subjects.join(' · ')} as="span" duration={0.32} />
                    </p>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
