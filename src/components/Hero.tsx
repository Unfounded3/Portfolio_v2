import { ArrowRight, ArrowUpRight } from 'lucide-react';

const PROFILE_SPECS = [
  { label: 'INSTITUTION', value: 'Virginia Tech (CoE)' },
  { label: 'DEGREE', value: 'BS CS · Math Minor' },
  { label: 'RESEARCH', value: 'VTURCS Lab (IR / MiniLM)' },
  { label: 'FOCUS', value: 'Applied AI & Systems' },
  { label: 'ASSISTANT', value: 'Planned · Phase 4' },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="border-border border-b pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24"
    >
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="border-border bg-surface text-accent-secondary inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase">
            <span className="bg-accent h-2 w-2 rounded-full" aria-hidden="true" />
            <span>Virginia Tech CS &apos;28 · VTURCS Lab</span>
          </div>

          <h1 className="font-display text-ink mt-6 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            Sai Lalit
          </h1>

          <p className="font-display text-ink/85 mt-3 max-w-xl text-xl leading-snug font-semibold tracking-tight sm:text-2xl">
            Building applied AI, retrieval systems, and resilient infrastructure.
          </p>

          <p className="text-ink-muted mt-5 max-w-xl text-base leading-relaxed">
            Computer Science undergraduate (Mathematics minor) and researcher in the
            VTURCS Lab benchmarking semantic search, crafting LLM-powered tools, and
            architecting a self-hosted homelab.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="bg-accent-ink hover:bg-accent-secondary inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="border-accent bg-surface text-ink hover:bg-subtle inline-flex items-center rounded-md border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              Get in Touch
            </a>
          </div>

          <div className="border-border mt-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t pt-5 font-mono text-xs">
            <div className="text-ink-muted flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Blacksburg, VA</span>
              <span className="text-border" aria-hidden="true">
                ·
              </span>
              <span>GPA 3.80/4.0</span>
              <span className="text-border" aria-hidden="true">
                ·
              </span>
              <span>Dec 2028</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/Unfounded3"
                target="_blank"
                rel="noreferrer"
                className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 font-medium transition-colors"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/sai-lalit-chandra/"
                target="_blank"
                rel="noreferrer"
                className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 font-medium transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <aside
          aria-label="Profile blueprint summary"
          className="relative lg:col-span-5 lg:mt-2"
        >
          <span
            aria-hidden="true"
            className="border-accent/60 absolute -top-1.5 -left-1.5 h-3 w-3 border-t-2 border-l-2"
          />
          <span
            aria-hidden="true"
            className="border-accent/60 absolute -right-1.5 -bottom-1.5 h-3 w-3 border-r-2 border-b-2"
          />

          <div className="border-border bg-surface rounded-xl border shadow-xs">
            <div className="border-border bg-subtle/60 flex items-center justify-between rounded-t-xl border-b px-4 py-3 font-mono text-[11px]">
              <span className="text-ink font-medium tracking-wider uppercase">
                sys.profile // v2
              </span>
              <span className="text-accent-secondary inline-flex items-center gap-1.5 font-medium uppercase">
                <span
                  className="bg-accent-secondary h-1.5 w-1.5 rounded-full"
                  aria-hidden="true"
                />
                Active
              </span>
            </div>

            <dl className="divide-subtle divide-y px-4 py-2">
              {PROFILE_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <dt className="text-ink-muted shrink-0 font-mono text-[11px] tracking-wider">
                    {spec.label}
                  </dt>
                  <dd className="text-ink text-right text-sm font-medium">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="border-border text-ink-muted flex items-center justify-between border-t px-4 py-2.5 font-mono text-[10px] tracking-wider uppercase">
              <span>37.2296° N, 80.4139° W</span>
              <span>Blacksburg, VA</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
