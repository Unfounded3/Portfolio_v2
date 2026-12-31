import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Timeline } from '../components/Timeline';

interface OverviewPageProps {
  /** Optional portrait image URL — leave omitted for pure typography. */
  portraitSrc?: string;
  portraitAlt?: string;
}

export function OverviewPage({
  portraitSrc,
  portraitAlt = 'Portrait of Sai Lalit Chandra Kakumani',
}: OverviewPageProps) {
  return (
    <div className="space-y-24">
      <section className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16 xl:gap-24">
        {/* Minimal sticky left intro column */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          {portraitSrc ? (
            <img
              src={portraitSrc}
              alt={portraitAlt}
              className="mb-6 h-20 w-20 rounded-full object-cover"
            />
          ) : null}

          <h1 className="font-display text-ink text-3xl leading-[1.08] font-bold tracking-[-0.03em] sm:text-4xl xl:text-[2.75rem]">
            Sai Lalit Chandra Kakumani
          </h1>

          <p className="font-display mt-5 text-xl leading-[1.3] font-medium tracking-tight sm:text-2xl">
            <span className="text-ink">Computer Science student &amp; researcher </span>
            <span className="text-ink-muted">
              building useful AI tools and home servers.
            </span>
          </p>

          <p className="text-ink-muted mt-6 max-w-md text-sm leading-relaxed sm:text-[15px]">
            I&apos;m a Computer Science student at Virginia Tech (minor in Mathematics,
            December 2028) and an undergraduate researcher in the VTURCS Lab. Most of my
            time goes into search systems, practical AI tools, and my Debian 13 home
            server.
          </p>

          <div className="text-ink-muted mt-8 flex items-center gap-6 text-sm">
            <a
              href="https://github.com/Unfounded3"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink inline-flex items-center gap-1 transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/sai-lalit-chandra/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink inline-flex items-center gap-1 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Clean scrolling chronological timeline */}
        <div className="min-w-0 lg:col-span-7">
          <Timeline />
        </div>
      </section>

      <Reveal className="border-border border-t pt-12">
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
      </Reveal>
    </div>
  );
}
