import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { EmailPopoverButton, EmailPopoverPanel } from './EmailPopover';
import { FLUID_EASE } from './Reveal';

export function ParallaxHero() {
  const heroRef = useRef<HTMLElement>(null);
  const emailTriggerRef = useRef<HTMLButtonElement>(null);
  const [emailOpen, setEmailOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Staggered vertical drift across 4 ridge layers (static when reduced motion is preferred)
  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 68],
  );
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.78],
    shouldReduceMotion ? [1, 1] : [1, 0],
  );
  const ridgeFarY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 38],
  );
  const ridgeMidY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 68],
  );
  const ridgeNearY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 102],
  );
  const ridgeFrontY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 18],
  );

  const handleScrollToTimeline = () => {
    const el =
      document.getElementById('stack-bridge') ?? document.getElementById('timeline');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[92vh] w-full flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-44 text-center md:px-12"
      style={{
        background: 'linear-gradient(180deg, var(--sky-top) 0%, var(--sky-bottom) 100%)',
      }}
    >
      {/* Centered editorial hero content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: FLUID_EASE }}
        className="relative z-10 mx-auto max-w-2xl"
      >
        <p className="text-accent-secondary font-mono text-xs font-medium tracking-wide sm:text-[13px]">
          Virginia Tech CS &apos;28 · Math Minor · VTURCS Lab
        </p>

        <h1 className="font-display text-ink mt-4 text-4xl leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-5xl md:text-6xl lg:text-[3.75rem]">
          Sai Lalit Chandra Kakumani
        </h1>

        <p className="text-ink-muted mx-auto mt-5 max-w-2xl text-base leading-relaxed text-balance sm:text-lg">
          Most of my time goes into search and retrieval prototypes, practical LLM tools,
          and my Debian 13 home server. I like turning rough ideas from class, lab work,
          or hackathons into things people can actually test and use.
        </p>

        {/* Centered action row — overlay popover causes 0px layout shift */}
        <div className="relative mt-9 inline-flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleScrollToTimeline}
            className="bg-accent-fill hover:bg-accent-fill-hover inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors"
          >
            <span>Scroll to timeline</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>

          <EmailPopoverButton
            open={emailOpen}
            onToggle={() => setEmailOpen((prev) => !prev)}
            triggerRef={emailTriggerRef}
          />

          <EmailPopoverPanel
            open={emailOpen}
            onClose={() => setEmailOpen(false)}
            triggerRef={emailTriggerRef}
          />
        </div>

        <div className="text-ink-muted mt-6 flex items-center justify-center gap-6 text-sm">
          <a
            href="https://github.com/Unfounded3"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent-ink inline-flex items-center gap-1 underline underline-offset-4 transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/sai-lalit-chandra/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent-ink inline-flex items-center gap-1 underline underline-offset-4 transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* 4-layer muted vector Blue Ridge foothills parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%]"
      >
        <motion.svg
          style={{ y: ridgeFarY }}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-16 h-[72%] w-full will-change-transform"
        >
          <path
            d="M0,190 C140,140 260,120 390,155 C520,190 640,95 810,120 C980,145 1100,82 1260,118 C1340,136 1400,155 1440,148 L1440,320 L0,320 Z"
            fill="var(--ridge-far)"
          />
        </motion.svg>

        <motion.svg
          style={{ y: ridgeMidY }}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-8 h-[66%] w-full will-change-transform"
        >
          <path
            d="M0,205 C180,150 310,200 480,160 C650,120 790,185 970,135 C1150,85 1300,155 1440,125 L1440,320 L0,320 Z"
            fill="var(--ridge-mid)"
          />
        </motion.svg>

        <motion.svg
          style={{ y: ridgeNearY }}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-2 h-[54%] w-full will-change-transform"
        >
          <path
            d="M0,218 C160,180 340,235 540,185 C740,135 900,208 1120,168 C1280,138 1370,175 1440,190 L1440,320 L0,320 Z"
            fill="var(--ridge-near)"
          />
        </motion.svg>

        <motion.svg
          style={{ y: ridgeFrontY }}
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-2 h-[38%] w-full will-change-transform"
        >
          <path
            d="M0,110 C240,68 480,125 760,88 C1040,51 1260,96 1440,74 L1440,200 L0,200 Z"
            fill="var(--ridge-front)"
          />
        </motion.svg>
      </div>
    </section>
  );
}
