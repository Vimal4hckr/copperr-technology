import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

// Power3.out cubic-bezier equivalent: smooth deceleration with zero overshoot/bounce
export const POWER3_OUT = [0.215, 0.61, 0.355, 1] as const;
export const ARCHITECTURAL_EASE = POWER3_OUT;
export const CRITICALLY_DAMPED_SPRING = {
  type: 'spring' as const,
  stiffness: 100,
  damping: 30,
  mass: 1,
};

/**
 * Shared IntersectionObserver hook that triggers once when an element enters
 * the lower ~88-90% of the viewport, preventing premature triggers and flicker.
 */
export function useScrollReveal(options?: {
  immediate?: boolean;
  rootMargin?: string;
  threshold?: number;
}) {
  const {
    immediate = false,
    rootMargin = '0px 0px -10% 0px',
    threshold = 0.02,
  } = options || {};

  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [revealed, setRevealed] = useState<boolean>(Boolean(immediate || reduced));

  useEffect(() => {
    if (immediate || reduced) {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight * 0.9
          ) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, reduced, rootMargin, threshold]);

  return { ref, revealed, reduced: Boolean(reduced) };
}

/**
 * Ultra-thin compositor-only reading progress rail attached to header bottom edge.
 */
export function ScrollProgressLine({ className = '' }: { className?: string }) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
      className={`pointer-events-none h-[2px] bg-[#B85A26] ${className}`}
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Universal Hurricane Labs-style bottom-to-top scroll reveal.
 * Starts at opacity 0, translateY(54px) and rises smoothly into place once in view.
 */
export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.82,
  distance = 54,
  immediate = false,
  className = '',
}: ScrollRevealProps) {
  const { ref, revealed, reduced } = useScrollReveal({ immediate });

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: distance }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={{ duration, delay, ease: POWER3_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const EditorialReveal = ScrollReveal;

interface EditorialRuleProps {
  delay?: number;
  immediate?: boolean;
  className?: string;
  colorClass?: string;
}

export function EditorialRule({
  delay = 0,
  immediate = false,
  className = '',
  colorClass = 'bg-[#B85A26]',
}: EditorialRuleProps) {
  const { ref, revealed, reduced } = useScrollReveal({ immediate });

  if (reduced) {
    return <div ref={ref} className={`h-[2px] w-10 ${colorClass} ${className}`} />;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={revealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
      transition={{ duration: 0.65, delay, ease: POWER3_OUT }}
      style={{ transformOrigin: 'left center' }}
      className={`h-[2px] w-10 ${colorClass} ${className}`}
    />
  );
}

interface ImageFrameRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Bottom-to-top vertical clip-mask image reveal inside an overflow-hidden frame,
 * paired with subtle hover scale (no distortion or exaggerated zoom).
 */
export function ImageFrameReveal({
  children,
  delay = 0.2,
  duration = 0.88,
  immediate = false,
  className = '',
}: ImageFrameRevealProps) {
  const { ref, revealed, reduced } = useScrollReveal({ immediate });

  if (reduced) {
    return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 54, clipPath: 'inset(20% 0% 0% 0%)' }}
        animate={
          revealed
            ? { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
            : { opacity: 0, y: 54, clipPath: 'inset(20% 0% 0% 0%)' }
        }
        transition={{ duration, delay, ease: POWER3_OUT }}
        className="w-full h-full group [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-[cubic-bezier(0.215,0.61,0.355,1)] hover:[&_img]:scale-[1.03]"
      >
        {children}
      </motion.div>
    </div>
  );
}

// Coordinated Stagger Context for grouped elements within the same horizontal band
const StaggerContext = createContext<{ revealed: boolean; reduced: boolean }>({
  revealed: false,
  reduced: false,
});

interface StaggerGroupProps {
  children: ReactNode;
  immediate?: boolean;
  className?: string;
}

export function StaggerGroup({
  children,
  immediate = false,
  className = '',
}: StaggerGroupProps) {
  const { ref, revealed, reduced } = useScrollReveal({ immediate });

  return (
    <StaggerContext.Provider value={{ revealed, reduced }}>
      <div ref={ref} className={className}>
        {children}
      </div>
    </StaggerContext.Provider>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  index: number;
  baseDelay?: number;
  stepDelay?: number;
  distance?: number;
  duration?: number;
  className?: string;
}

export function StaggerItem({
  children,
  index,
  baseDelay = 0.05,
  stepDelay = 0.11,
  distance = 54,
  duration = 0.8,
  className = '',
}: StaggerItemProps) {
  const { revealed, reduced } = useContext(StaggerContext);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const delay = baseDelay + Math.min(index, 8) * stepDelay;

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={{ duration, delay, ease: POWER3_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollParallaxFrameProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ScrollParallaxFrame({
  children,
  offset = 12,
  className = '',
}: ScrollParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Hurricane Labs-inspired rolling numeric digit reel counter.
 * Each digit smoothly scrolls through 0-9 into its final digit when visible.
 */
interface RollingDigitCounterProps {
  target: number;
  suffix?: string;
  className?: string;
}

const DIGIT_COLUMN = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function RollingDigitCounter({
  target,
  suffix = '',
  className = '',
}: RollingDigitCounterProps) {
  const { ref, revealed, reduced } = useScrollReveal({
    rootMargin: '0px 0px -6% 0px',
  });
  const digits = String(target).split('');

  if (reduced) {
    return (
      <span ref={ref} className={`inline-flex items-baseline tabular-nums ${className}`}>
        {target}
        {suffix}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline tabular-nums ${className}`}
      aria-label={`${target}${suffix}`}
    >
      {digits.map((ch, idx) => {
        const num = Number(ch);
        if (Number.isNaN(num)) {
          return <span key={`${idx}-${ch}`}>{ch}</span>;
        }
        return (
          <span
            key={`${idx}-${ch}`}
            aria-hidden="true"
            className="inline-block overflow-hidden h-[1.15em] leading-[1.15em] align-baseline"
          >
            <motion.span
              initial={{ y: '0%' }}
              animate={revealed ? { y: `-${num * 10}%` } : { y: '0%' }}
              transition={{
                duration: 0.95,
                delay: 0.08 + idx * 0.12,
                ease: POWER3_OUT,
              }}
              className="flex flex-col will-change-transform"
            >
              {DIGIT_COLUMN.map((d) => (
                <span key={d} className="block h-[1.15em] leading-[1.15em]">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

// Alias preserved for any existing callers
export const CountUpValue = RollingDigitCounter;

/**
 * Hurricane Labs-inspired smooth horizontal marquee ticker that pauses on hover
 * and turns into a clean wrapped flex layout under prefers-reduced-motion.
 */
interface CurriculumMarqueeProps {
  items: readonly string[];
  reverse?: boolean;
  className?: string;
}

export function CurriculumMarquee({
  items,
  reverse = false,
  className = '',
}: CurriculumMarqueeProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        {items.map((item) => (
          <span
            key={item}
            className="text-xs font-mono text-slate-600 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  const doubled = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden select-none group [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      <div
        className={`flex w-max gap-3 py-1 group-hover:[animation-play-state:paused] ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="text-xs font-mono text-slate-700 px-3.5 py-2 bg-[#FAFAFA] border border-slate-200 rounded-lg whitespace-nowrap shrink-0"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

interface InnerPageHeroProps {
  kicker: string;
  title: string;
  description: string;
  actions?: ReactNode;
  media?: ReactNode;
  breadcrumb?: ReactNode;
}

/**
 * Hurricane Labs-inspired inner-page hero with coordinated bottom-to-top stagger:
 * 1. Kicker label + rule -> 2. Heading -> 3. Description -> 4. Actions / Media.
 */
export function InnerPageHero({
  kicker,
  title,
  description,
  actions,
  media,
  breadcrumb,
}: InnerPageHeroProps) {
  return (
    <section className="relative bg-[#0B0F17] text-white py-16 lg:py-22 border-b border-white/10 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumb && (
          <ScrollReveal immediate delay={0} distance={24} duration={0.6} className="mb-6">
            {breadcrumb}
          </ScrollReveal>
        )}

        <div
          className={
            media
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'
              : 'max-w-4xl'
          }
        >
          <div className={media ? 'lg:col-span-7 space-y-5' : 'space-y-5'}>
            <ScrollReveal immediate delay={0.02} distance={36} duration={0.72}>
              <div className="flex items-center gap-3">
                <EditorialRule immediate colorClass="bg-[#D97736]" />
                <p className="text-xs font-mono tracking-wider text-[#D97736]">
                  {kicker}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.12} distance={50} duration={0.82}>
              <h1
                className="text-3xl sm:text-5xl font-display font-bold tracking-tight leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                {title}
              </h1>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.22} distance={48} duration={0.8}>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {description}
              </p>
            </ScrollReveal>

            {actions && (
              <ScrollReveal immediate delay={0.32} distance={40} duration={0.76} className="pt-2">
                {actions}
              </ScrollReveal>
            )}
          </div>

          {media && (
            <div className="lg:col-span-5">
              <ImageFrameReveal immediate delay={0.24} duration={0.88}>
                {media}
              </ImageFrameReveal>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
