import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Braces,
  Cpu,
  Database,
  FileCode2,
  Lock,
  Search,
  Server,
  Wrench,
  Workflow,
  X,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { countUniqueTechnologies, filterSkillCategories } from '../../utils/portfolioLogic';
import { CINEMATIC_EASE, ScrambleText, SectionRevealHeading } from '../motion/MotionPrimitives';

const CATEGORY_ICONS: Record<string, typeof Braces> = {
  languages: FileCode2,
  frontend: Braces,
  backend: Server,
  database: Database,
  security: Lock,
  datascience: Cpu,
  api: Workflow,
  tools: Wrench,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredCategoryId, setHoveredCategoryId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredCategories = useMemo(
    () => filterSkillCategories(SKILL_CATEGORIES, activeCategory, searchQuery),
    [activeCategory, searchQuery],
  );

  const totalUnique = useMemo(() => countUniqueTechnologies(SKILL_CATEGORIES), []);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#080B12]/22 py-20 lg:py-28"
    >
      {/* Animated Connecting Lattice Geometry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 180"
        className="pointer-events-none absolute top-0 right-0 left-0 h-44 w-full opacity-35"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 90 Q 300 20, 600 90 T 1200 90"
          fill="none"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="1.2"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.04 }}
          transition={{ duration: 1.4, ease: CINEMATIC_EASE }}
        />
        <motion.path
          d="M0 125 Q 300 170, 600 110 T 1200 125"
          fill="none"
          stroke="rgba(147, 197, 253, 0.16)"
          strokeWidth="1"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.04 }}
          transition={{ duration: 1.6, delay: 0.15, ease: CINEMATIC_EASE }}
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionRevealHeading
            number="03."
            title="Technical Skills"
            id="skills-heading"
            subtitle={`Eight core engineering disciplines spanning ${totalUnique} technologies across languages, frameworks, relational persistence, security, and data processing.`}
          />

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <label htmlFor="skill-search" className="sr-only">
              Filter technical skills
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="skill-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter technologies (e.g. FastAPI)"
              className="w-full rounded-lg border border-slate-800 bg-[#0D121B] py-2.5 pr-9 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill filter"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Continuous Engineering Stack Stream */}
        <div
          aria-hidden="true"
          className="relative mt-8 overflow-hidden rounded-lg border border-slate-800/80 bg-[#0A0F18]/90 py-2.5"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0A0F18] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0A0F18] to-transparent" />
          <div className="animate-marquee-stream flex w-max items-center gap-6 px-4 text-xs font-medium text-slate-400">
            {[
              'Java',
              'Python',
              'React.js',
              'FastAPI',
              'Spring Boot',
              'Node.js',
              'PostgreSQL',
              'MySQL',
              'JWT Authentication',
              'RBAC',
              'Scikit-learn',
              'Pandas',
              'REST APIs',
              'Three.js',
              'Java',
              'Python',
              'React.js',
              'FastAPI',
              'Spring Boot',
              'Node.js',
              'PostgreSQL',
              'MySQL',
              'JWT Authentication',
              'RBAC',
              'Scikit-learn',
              'Pandas',
              'REST APIs',
              'Three.js',
            ].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
                <span className="font-mono-tabular text-slate-300">{item}</span>
                <span className="text-[10px] text-[#3B82F6]">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Category Filter Buttons */}
        <div
          role="toolbar"
          aria-label="Filter skills by category"
          className="mt-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className={`rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeCategory === 'all'
                ? 'border-[#3B82F6] bg-[#2563EB] text-white'
                : 'border-slate-800 bg-[#0D121B] text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isSelected}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isSelected
                    ? 'border-[#3B82F6] bg-[#2563EB] text-white'
                    : 'border-slate-800 bg-[#0D121B] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <span className="font-mono-tabular mr-1.5 opacity-80">{category.number}.</span>
                {category.title}
              </button>
            );
          })}
        </div>

        {/* 8 Animated Skill Category Cards */}
        {filteredCategories.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-800 bg-[#0D121B] p-8 text-center">
            <p className="text-sm text-slate-300">No technologies matched "{searchQuery}".</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-lg border border-slate-700 bg-[#131A26] px-4 py-2 text-xs font-medium text-white hover:border-[#3B82F6]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {filteredCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Braces;
              const isDimmed = hoveredCategoryId !== null && hoveredCategoryId !== category.id;
              // Distinct entrance vectors across categories
              const enterX = idx % 4 === 0 ? -14 : idx % 4 === 3 ? 14 : 0;

              return (
                <motion.article
                  key={category.id}
                  onMouseEnter={() => setHoveredCategoryId(category.id)}
                  onMouseLeave={() => setHoveredCategoryId(null)}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, y: 20, x: enterX, scale: 0.97 }
                  }
                  whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.04 }}
                  transition={{
                    duration: 0.48,
                    delay: Math.min(idx * 0.055, 0.35),
                    ease: CINEMATIC_EASE,
                  }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className={`group relative flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 ${
                    isDimmed
                      ? 'border-slate-800/60 bg-[#0D121B]/75 opacity-75'
                      : 'border-slate-800/90 bg-[#0D121B] hover:border-[#3B82F6]/60'
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono-tabular text-xs font-medium text-[#60A5FA]">
                        {category.number}
                      </span>
                      <div>
                        <Icon
                          className="h-4 w-4 text-slate-400 transition-colors group-hover:text-[#93C5FD]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-white">
                      <ScrambleText text={category.title} as="span" duration={0.3} />
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      <ScrambleText text={category.summary} as="span" duration={0.34} />
                    </p>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-1.5 border-t border-slate-800/80 pt-4">
                    {category.technologies.map((tech, techIdx) => (
                      <motion.li
                        key={tech}
                        initial={prefersReduced ? false : { opacity: 0, x: -6 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{
                          duration: 0.3,
                          delay: Math.min(idx * 0.03 + techIdx * 0.02, 0.28),
                          ease: CINEMATIC_EASE,
                        }}
                        className="flex items-center justify-between rounded-md border border-slate-800/70 bg-[#090D14] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors group-hover:border-slate-700/90 group-hover:text-white"
                      >
                        <ScrambleText
                          text={tech}
                          as="span"
                          duration={0.28}
                          delay={Math.min(techIdx * 0.02, 0.1)}
                        />
                      </motion.li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
