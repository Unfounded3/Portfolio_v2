import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TIMELINE_ENTRIES,
  TIMELINE_ERAS,
  TIMELINE_FILTERS,
  type TimelineEntry,
  type TimelineFilter,
} from '../data/timeline';
import type { Theme } from '../hooks/useTheme';
import { FLUID_EASE } from './Reveal';

interface ParallaxTimelineProps {
  theme: Theme;
}

const ERA_COLORS = {
  light: ['#e1e7ec', '#dae2ea', '#d1dce6'] as const,
  dark: ['#141b22', '#17212b', '#1a2735'] as const,
};

function TimelineCardContent({ entry }: { entry: TimelineEntry }) {
  return (
    <div className="timeline-card-surface hover:bg-surface/65 rounded-2xl p-5 transition-colors sm:p-6">
      <p className="text-ink-muted font-mono text-xs tabular-nums">{entry.period}</p>

      <h3 className="font-display text-ink mt-1.5 text-lg font-bold tracking-tight sm:text-xl">
        {entry.title}
      </h3>

      <p className="text-ink-muted mt-2 text-sm leading-relaxed">{entry.summary}</p>

      {entry.link ? (
        entry.link.external ? (
          <a
            href={entry.link.to}
            target="_blank"
            rel="noreferrer"
            className="text-accent-ink hover:text-accent-secondary mt-3 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4 transition-colors"
          >
            <span>{entry.link.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            to={entry.link.to}
            className="text-accent-ink hover:text-accent-secondary mt-3 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4 transition-colors"
          >
            <span>{entry.link.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )
      ) : null}
    </div>
  );
}

export function ParallaxTimeline({ theme }: ParallaxTimelineProps) {
  const [filter, setFilter] = useState<TimelineFilter>('All');
  const [hoveredKey, setHoveredKey] = useState<TimelineFilter | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const bubbleKey = hoveredKey ?? filter;

  // Scroll-driven background shift across eras
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const palette = theme === 'dark' ? ERA_COLORS.dark : ERA_COLORS.light;
  const sectionBg = useTransform(
    sectionProgress,
    [0.12, 0.5, 0.85],
    [palette[0], palette[1], palette[2]],
  );

  // Moving vertical spine tied directly to rail scroll progress
  const { scrollYProgress: spineProgress } = useScroll({
    target: railRef,
    offset: ['start 72%', 'end 68%'],
  });
  const dotTop = useTransform(spineProgress, [0, 1], ['0%', '100%']);

  const filtered =
    filter === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.category === filter);

  const visibleEras = TIMELINE_ERAS.map((era) => ({
    era,
    entries: filtered.filter((entry) => entry.era === era),
  })).filter((group) => group.entries.length > 0);

  let cardIndex = 0;

  return (
    <motion.section
      id="timeline"
      ref={sectionRef}
      style={{
        backgroundColor: shouldReduceMotion ? palette[0] : sectionBg,
      }}
      className="relative w-full px-6 pt-16 pb-24 md:px-12 md:pt-20 md:pb-28 lg:px-16"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-ink text-3xl font-bold tracking-tight sm:text-4xl">
            Timeline
          </h2>

          {/* Hover-following Liquid Glass filter bar (separate layoutId from Navbar) */}
          <div
            role="tablist"
            aria-label="Filter timeline"
            onPointerLeave={() => setHoveredKey(null)}
            className="liquid-glass inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1"
          >
            {TIMELINE_FILTERS.map((tab) => {
              const isBubbleTarget = bubbleKey === tab;
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                      setHoveredKey(tab);
                    }
                  }}
                  onClick={() => setFilter(tab)}
                  className={[
                    'relative inline-flex shrink-0 cursor-pointer items-center rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm',
                    isActive || isBubbleTarget
                      ? 'text-ink'
                      : 'text-ink-muted hover:text-ink',
                  ].join(' ')}
                >
                  {isBubbleTarget ? (
                    <motion.span
                      layoutId="timeline-filter-bubble"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="liquid-glass-pill-active pointer-events-none absolute inset-0 rounded-full"
                    />
                  ) : null}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Moving SVG spine + alternating desktop cards / single left-aligned mobile spine */}
        <div ref={railRef} className="relative mx-auto mt-16 max-w-5xl md:mt-20">
          {/* Base subtle spine track */}
          <div
            aria-hidden="true"
            className="bg-border absolute top-0 bottom-0 left-5 w-[2px] md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-drawn #2493E2 SVG spine progress */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 2 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 bottom-0 left-5 h-full w-[2px] overflow-visible md:left-1/2 md:-translate-x-1/2"
          >
            <motion.line
              x1="1"
              y1="0"
              x2="1"
              y2="100"
              stroke="var(--brand-accent)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              style={{
                pathLength: shouldReduceMotion ? 1 : spineProgress,
              }}
            />
          </motion.svg>

          {/* Travelling leading node dot */}
          {!shouldReduceMotion ? (
            <motion.span
              aria-hidden="true"
              style={{ top: dotTop }}
              className="bg-accent ring-accent/25 pointer-events-none absolute left-5 z-10 h-3 w-3 -translate-x-[5px] -translate-y-1/2 rounded-full ring-4 md:left-1/2 md:-translate-x-1/2"
            />
          ) : null}

          <div className="space-y-16 md:space-y-20">
            {visibleEras.map((group) => (
              <div key={`${filter}-${group.era}`} className="space-y-10 md:space-y-12">
                {/* Era marker pill sitting directly on the spine */}
                <div className="relative flex justify-start pl-12 md:justify-center md:pl-0">
                  <span className="liquid-glass text-ink relative z-10 rounded-full px-4 py-1 font-mono text-xs font-medium tracking-wide tabular-nums">
                    {group.era}
                  </span>
                </div>

                <ol className="space-y-8 md:space-y-12">
                  {group.entries.map((entry) => {
                    const currentIdx = cardIndex++;
                    const isLeft = currentIdx % 2 === 0;

                    return (
                      <li
                        key={entry.id}
                        className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12"
                      >
                        {/* Spine node marker */}
                        <span
                          aria-hidden="true"
                          className="border-accent bg-bg absolute top-7 left-5 z-10 h-2.5 w-2.5 -translate-x-[4px] rounded-full border-2 md:left-1/2 md:-translate-x-1/2"
                        />

                        {/* Desktop horizontal connector tick */}
                        <span
                          aria-hidden="true"
                          className={[
                            'bg-border pointer-events-none absolute top-[32px] hidden h-px w-6 md:block',
                            isLeft ? 'right-1/2 mr-[2px]' : 'left-1/2 ml-[2px]',
                          ].join(' ')}
                        />

                        {/* Card wrapper: mobile always right of left-5 spine; desktop alternates */}
                        <motion.div
                          initial={{
                            opacity: shouldReduceMotion ? 1 : 0,
                            x: shouldReduceMotion ? 0 : isLeft ? -20 : 20,
                            scale: shouldReduceMotion ? 1 : 0.985,
                          }}
                          whileInView={{ opacity: 1, x: 0, scale: 1 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{ duration: 0.5, ease: FLUID_EASE }}
                          className={[
                            'pl-12 md:pl-0',
                            isLeft ? 'md:col-start-1 md:pr-2' : 'md:col-start-2 md:pl-2',
                          ].join(' ')}
                        >
                          <TimelineCardContent entry={entry} />
                        </motion.div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet Certifications line below the spine */}
        <div className="border-border mx-auto mt-24 max-w-4xl border-t pt-10 text-center">
          <p className="text-ink-muted text-xs font-medium tracking-wide uppercase">
            Certifications
          </p>
          <p className="text-ink mt-2 text-sm leading-relaxed">
            Virtual experience programs with GE Aerospace (Energy Design), Cognizant
            (Agile/Waterfall), Accenture (Data Analytics), and Tata Group (Data
            Visualization).
          </p>
        </div>
      </div>
    </motion.section>
  );
}
