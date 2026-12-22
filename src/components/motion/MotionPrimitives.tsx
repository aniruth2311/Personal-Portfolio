import { useRef, useState, useEffect, type MouseEvent, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useInView } from 'framer-motion';
import {
  SCRAMBLE_FRAME_INTERVAL_MS,
  clampScrambleDurationMs,
  computeScrambleFrame,
} from '../../utils/scrambleLogic';

export const CINEMATIC_EASE = [0.16, 1, 0.3, 1] as const;

interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  mode?: 'words' | 'chars';
}

export function KineticText({
  text,
  className = '',
  delay = 0,
  stagger = 0.045,
  as = 'span',
  mode = 'words',
}: KineticTextProps) {
  const prefersReduced = useReducedMotion();
  const tokens = mode === 'chars' ? Array.from(text) : text.split(' ');
  const Tag = motion[as];

  if (prefersReduced) {
    const PlainTag = as;
    return <PlainTag className={className}>{text}</PlainTag>;
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '105%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: {
                  duration: 0.65,
                  ease: CINEMATIC_EASE,
                },
              },
            }}
          >
            {token === ' ' ? '\u00A0' : token}
            {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface SectionRevealHeadingProps {
  number: string;
  title: string;
  id: string;
  subtitle?: string;
}

export function SectionRevealHeading({
  number,
  title,
  id,
  subtitle,
}: SectionRevealHeadingProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div>
        <div className="mb-2 flex items-baseline gap-3">
          <span className="font-mono-tabular text-sm font-medium text-[#60A5FA]">
            {number}
          </span>
          <h2
            id={id}
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]"
          >
            <ScrambleText text={title} as="span" duration={0.34} />
          </h2>
        </div>
        <div
          aria-hidden="true"
          className="mt-3 h-px w-28 bg-gradient-to-r from-[#3B82F6] via-[#93C5FD]/60 to-transparent"
        />
        {subtitle && (
          <p className="mt-4 max-w-2xl text-sm text-slate-400 sm:text-base">
            <ScrambleText text={subtitle} as="span" duration={0.36} />
          </p>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="mb-2 flex items-baseline gap-3">
        <motion.span
          variants={{
            hidden: { opacity: 0, x: -12 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.4, ease: CINEMATIC_EASE },
            },
          }}
          className="font-mono-tabular text-sm font-medium text-[#60A5FA]"
        >
          {number}
        </motion.span>
        <div>
          <h2
            id={id}
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]"
          >
            <ScrambleText text={title} as="span" duration={0.34} />
          </h2>
        </div>
      </div>

      {/* Animated cobalt-to-slate structural rule */}
      <motion.div
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          visible: {
            scaleX: 1,
            transition: { duration: 0.6, delay: 0.05, ease: CINEMATIC_EASE },
          },
        }}
        className="mt-3 h-px w-28 origin-left bg-gradient-to-r from-[#3B82F6] via-[#93C5FD]/60 to-transparent"
      />

      {subtitle && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.42, delay: 0.06, ease: CINEMATIC_EASE },
            },
          }}
          className="mt-4 max-w-2xl text-sm text-slate-400 sm:text-base"
        >
          <ScrambleText text={subtitle} as="span" duration={0.38} delay={0.04} />
        </motion.p>
      )}
    </motion.div>
  );
}

interface MagneticControlProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({
  children,
  className = '',
  strength = 0.18,
}: MagneticControlProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({
      x: Math.max(-7, Math.min(7, dx)),
      y: Math.max(-6, Math.min(6, dy)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 24, mass: 0.4 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function TopScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#BAE6FD]"
    />
  );
}

interface ScrollToTopButtonProps {
  visible: boolean;
  onClick: () => void;
}

export function ScrollToTopButton({ visible, onClick }: ScrollToTopButtonProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Scroll back to top"
      initial={false}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0, pointerEvents: 'auto' as const }
          : { opacity: 0, scale: 0.85, y: 12, pointerEvents: 'none' as const }
      }
      whileHover={prefersReduced ? undefined : { scale: 1.06, y: -2 }}
      transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
      className="fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#3B82F6]/50 bg-[#0D121B]/95 text-[#93C5FD] shadow-lg transition-colors hover:border-[#60A5FA] hover:bg-[#131C2B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </motion.button>
  );
}

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'p' | 'span';
  duration?: number;
  delay?: number;
}

type ScramblePhase = 'idle' | 'scrambling' | 'done';

export function ScrambleText({
  text,
  className = '',
  as = 'span',
  duration = 0.32,
  delay = 0,
}: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const resolvedRef = useRef<HTMLSpanElement>(null);
  const iceRef = useRef<HTMLSpanElement>(null);
  const cobaltRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const hasTriggeredRef = useRef(false);
  const finishedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const [phase, setPhase] = useState<ScramblePhase>('idle');

  const clampedDurationMs = clampScrambleDurationMs(duration);

  useEffect(() => {
    const mediaReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || mediaReduced) {
      finishedRef.current = true;
      setPhase('done');
      return;
    }

    if (!isInView || finishedRef.current || hasTriggeredRef.current) {
      return;
    }

    hasTriggeredRef.current = true;

    const writeFrame = (progress: number) => {
      const next = computeScrambleFrame(text, progress);
      if (resolvedRef.current) resolvedRef.current.textContent = next.resolved;
      if (iceRef.current) iceRef.current.textContent = next.iceEdge;
      if (cobaltRef.current) cobaltRef.current.textContent = next.cobaltTail;
    };

    const startDecode = () => {
      const startTime = performance.now();
      let lastRenderTime = -SCRAMBLE_FRAME_INTERVAL_MS;

      setPhase('scrambling');

      const step = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / clampedDurationMs, 1);

        if (progress >= 1) {
          finishedRef.current = true;
          if (ref.current) {
            ref.current.setAttribute('data-scramble-duration-ms', String(Math.round(elapsed)));
          }
          rafRef.current = null;
          setPhase('done');
          return;
        }

        if (currentTime - lastRenderTime >= SCRAMBLE_FRAME_INTERVAL_MS) {
          lastRenderTime = currentTime;
          writeFrame(progress);
        }

        rafRef.current = window.requestAnimationFrame(step);
      };

      rafRef.current = window.requestAnimationFrame(step);
    };

    const delayMs = Math.max(0, Math.min(120, Math.round(delay * 1000)));
    if (delayMs > 0) {
      timerRef.current = window.setTimeout(startDecode, delayMs);
    } else {
      startDecode();
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (!finishedRef.current) {
        hasTriggeredRef.current = false;
      }
    };
  }, [isInView, text, clampedDurationMs, delay, prefersReduced]);

  const isInlineTag = as === 'span';
  const gridModeClass = isInlineTag ? 'inline-grid align-baseline' : 'grid';
  const dataState = prefersReduced ? 'reduced' : phase;

  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };

  const content =
    phase === 'scrambling' && !prefersReduced ? (
      <>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true" className={gridModeClass}>
          <span className="invisible col-start-1 row-start-1 select-none">{text}</span>
          <span className="col-start-1 row-start-1 overflow-hidden">
            <span ref={resolvedRef} />
            <span ref={iceRef} className="text-[#93C5FD]" />
            <span ref={cobaltRef} className="text-[#60A5FA]/80" />
          </span>
        </span>
      </>
    ) : (
      text
    );

  const sharedProps = {
    ref: setRef,
    className,
    'data-scramble-text': 'true',
    'data-scramble-state': dataState,
  };

  switch (as) {
    case 'h1':
      return <h1 {...sharedProps}>{content}</h1>;
    case 'h2':
      return <h2 {...sharedProps}>{content}</h2>;
    case 'h3':
      return <h3 {...sharedProps}>{content}</h3>;
    case 'h4':
      return <h4 {...sharedProps}>{content}</h4>;
    case 'h5':
      return <h5 {...sharedProps}>{content}</h5>;
    case 'p':
      return <p {...sharedProps}>{content}</p>;
    default:
      return <span {...sharedProps}>{content}</span>;
  }
}
