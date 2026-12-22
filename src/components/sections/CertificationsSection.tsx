import { motion, useReducedMotion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATION_ITEMS } from '../../data/portfolioData';
import { CINEMATIC_EASE, ScrambleText, SectionRevealHeading } from '../motion/MotionPrimitives';

export function CertificationsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-slate-800/70 bg-[#080B12]/22 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionRevealHeading
            number="07."
            title="Certifications"
            id="certifications-heading"
            subtitle="Foundational technical certifications supporting web design, object-oriented Java, algorithmic problem solving, and Python development."
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATION_ITEMS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.04 }}
              transition={{
                duration: 0.48,
                delay: Math.min(idx * 0.07, 0.25),
                ease: CINEMATIC_EASE,
              }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-[#0D121B]/90 p-6 transition-colors duration-200 hover:border-[#3B82F6]/55"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full border border-[#3B82F6]/15 transition-colors group-hover:border-[#3B82F6]/35"
              />
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono-tabular text-xs font-medium text-[#60A5FA]">
                    {cert.number}
                  </span>
                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, -2, 0] }}
                    transition={{
                      duration: 3.8 + idx * 0.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Award
                      className="h-5 w-5 text-slate-400 transition-colors group-hover:text-[#93C5FD]"
                      aria-hidden="true"
                    />
                  </motion.div>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  <ScrambleText text={cert.title} as="span" duration={0.3} />
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  <ScrambleText text={cert.focus} as="span" duration={0.34} />
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
