import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { Timeline } from '../components/Timeline';

interface OverviewPageProps {
  onOpenAssistant: () => void;
  /** Optional portrait image URL — leave omitted for pure typography. */
  portraitSrc?: string;
  portraitAlt?: string;
}

const AT_A_GLANCE = [
  {
    label: 'Currently',
    value: 'Undergraduate researcher at the VTURCS Lab, Virginia Tech (since Sep 2026)',
  },
  {
    label: 'Previously',
    value: 'Drone Simulation Intern at Brahmastra (Jun–Jul 2023)',
  },
  {
    label: 'Education',
    value: 'B.S. in Computer Science, Minor in Mathematics · GPA 3.80 / 4.0',
  },
  {
    label: 'Tools I reach for',
    value: 'Python, TypeScript, React, FastAPI, Node.js, C++, Docker, Linux',
  },
] as const;

export function OverviewPage({
  onOpenAssistant,
  portraitSrc,
  portraitAlt = 'Portrait of Sai Lalit Chandra Kakumani',
}: OverviewPageProps) {
  return (
    <div className="space-y-20">
      <section className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* Sticky left intro column on desktop */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          {portraitSrc ? (
            <img
              src={portraitSrc}
              alt={portraitAlt}
              className="mb-6 h-20 w-20 rounded-full object-cover"
            />
          ) : null}

          <p className="text-accent-secondary text-xs font-medium tracking-wide">
            Virginia Tech · Blacksburg, VA
          </p>

          <h1 className="font-display text-ink mt-3 text-3xl leading-[1.08] font-bold tracking-[-0.03em] sm:text-4xl xl:text-[2.75rem]">
            Sai Lalit Chandra Kakumani
          </h1>

          <p className="font-display mt-4 text-xl leading-[1.28] font-medium tracking-tight sm:text-2xl">
            <span className="text-ink">Computer Science student &amp; researcher </span>
            <span className="text-ink-muted">
              building useful AI tools and home servers.
            </span>
          </p>

          <div className="text-ink-muted mt-6 space-y-3.5 text-sm leading-relaxed sm:text-[15px]">
            <p>
              I&apos;m a Computer Science student at Virginia Tech (with a minor in
              Mathematics, graduating December 2028) and an undergraduate researcher in
              the VTURCS Lab.
            </p>
            <p>
              Most of my time goes into search and retrieval systems, practical apps built
              with language models, and setting up my own home server. I like taking an
              idea from a rough question to something people can actually use and test.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="bg-accent-fill hover:bg-accent-fill-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-colors"
            >
              <span>See my projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={onOpenAssistant}
              className="liquid-glass-sheen border-border bg-surface/70 text-ink hover:border-accent/60 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors"
            >
              <span>About the AI assistant</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="text-ink-muted mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <Link
              to="/homelab"
              className="text-accent-ink hover:text-accent-secondary underline underline-offset-4 transition-colors"
            >
              Homelab
            </Link>
            <Link
              to="/contact"
              className="text-accent-ink hover:text-accent-secondary underline underline-offset-4 transition-colors"
            >
              Contact
            </Link>
            <a
              href="https://github.com/Unfounded3"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink inline-flex items-center gap-0.5 underline underline-offset-4 transition-colors"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/sai-lalit-chandra/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink inline-flex items-center gap-0.5 underline underline-offset-4 transition-colors"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <dl className="divide-border/70 border-border/70 mt-10 divide-y border-t">
            {AT_A_GLANCE.map((item) => (
              <div key={item.label} className="grid grid-cols-12 gap-3 py-3 text-xs">
                <dt className="text-ink-muted col-span-4 font-medium">{item.label}</dt>
                <dd className="text-ink col-span-8 leading-relaxed">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right scrolling chronological timeline */}
        <div className="lg:col-span-7">
          <Timeline />
        </div>
      </section>

      <Reveal className="border-border space-y-10 border-t pt-12">
        <div className="grid gap-3 md:grid-cols-12 md:items-baseline">
          <p className="text-ink-muted text-sm font-medium md:col-span-3">
            Certifications
          </p>
          <p className="text-ink text-sm leading-relaxed md:col-span-9 md:text-[15px]">
            Virtual experience programs with GE Aerospace (Energy Design), Cognizant
            (Agile/Waterfall), Accenture (Data Analytics), and Tata Group (Data
            Visualization).
          </p>
        </div>

        <div className="grid gap-8 pt-2 sm:grid-cols-3">
          <Link to="/projects" className="group border-border border-t pt-5">
            <p className="font-display text-ink group-hover:text-accent-ink inline-flex items-center gap-1.5 text-lg font-bold tracking-tight transition-colors">
              <span>Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </p>
            <p className="text-ink-muted mt-1.5 text-sm leading-relaxed">
              Research, hackathon apps, hardware experiments, and earlier builds.
            </p>
          </Link>

          <Link to="/homelab" className="group border-border border-t pt-5">
            <p className="font-display text-ink group-hover:text-accent-ink inline-flex items-center gap-1.5 text-lg font-bold tracking-tight transition-colors">
              <span>Homelab</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </p>
            <p className="text-ink-muted mt-1.5 text-sm leading-relaxed">
              My Debian 13 home server, what&apos;s running on it, and what I&apos;m
              building next.
            </p>
          </Link>

          <Link to="/contact" className="group border-border border-t pt-5">
            <p className="font-display text-ink group-hover:text-accent-ink inline-flex items-center gap-1.5 text-lg font-bold tracking-tight transition-colors">
              <span>Contact</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </p>
            <p className="text-ink-muted mt-1.5 text-sm leading-relaxed">
              Email addresses, GitHub, and LinkedIn if you want to reach out.
            </p>
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
