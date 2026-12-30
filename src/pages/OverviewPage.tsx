import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Timeline } from '../components/Timeline';

interface OverviewPageProps {
  onOpenAssistant: () => void;
}

const PROFILE_ROWS = [
  { label: 'FULL NAME', value: 'Sai Lalit Chandra Kakumani' },
  { label: 'LOCATION', value: 'Blacksburg, VA' },
  { label: 'EDUCATION', value: 'Virginia Tech — BS CS, Minor in Mathematics' },
  { label: 'TERM / GPA', value: 'Aug 2025 – Dec 2028 · GPA 3.80 / 4.0' },
  { label: 'RESEARCH', value: 'VTURCS Undergraduate Research Lab (Sep 2026 – Present)' },
  { label: 'INTERNSHIP', value: 'Brahmastra — Drone Simulation Intern (Jun–Jul 2023)' },
  {
    label: 'CREDENTIALS',
    value:
      'GE Aerospace (Energy Design) · Cognizant (Agile/Waterfall) · Accenture (Data Analytics) · Tata Group (Data Visualization)',
  },
  {
    label: 'AI ASSISTANT',
    value: 'Planned / Phase 4 — Cloud LLM API + FastAPI RAG (no local LLM on Dell)',
  },
] as const;

export function OverviewPage({ onOpenAssistant }: OverviewPageProps) {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="text-accent-secondary font-mono text-[11px] font-medium tracking-widest uppercase">
            Engineering Index · Portfolio v2
          </p>
          <h1 className="font-display text-ink mt-3 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Sai Lalit
          </h1>
          <p className="font-display text-ink/85 mt-3 text-xl leading-snug font-semibold tracking-tight sm:text-2xl">
            Computer Science student building applied AI, retrieval systems, and
            self-hosted infrastructure.
          </p>
          <p className="text-ink-muted mt-4 max-w-xl text-sm leading-relaxed sm:text-base">
            Undergraduate researcher in the VTURCS Lab benchmarking BM25, MiniLM semantic
            search, and hybrid retrieval. Focused on grounded LLM tooling, full-stack
            verification, and private LAN systems engineering.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="bg-accent-fill hover:bg-accent-fill-hover inline-flex items-center gap-2 rounded-xs px-4 py-2 text-sm font-medium text-white transition-colors"
            >
              <span>Browse Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/timeline"
              className="border-border bg-surface text-ink hover:border-accent hover:bg-subtle inline-flex items-center rounded-xs border px-4 py-2 text-sm font-medium transition-colors"
            >
              Full Timeline
            </Link>
            <button
              type="button"
              onClick={onOpenAssistant}
              className="text-accent-ink hover:text-accent-secondary inline-flex cursor-pointer items-center gap-1 px-2 py-2 font-mono text-xs font-medium transition-colors"
            >
              Ask AI Spec
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <aside
          aria-label="Profile specification sheet"
          className="border-border bg-surface self-start border lg:col-span-5"
        >
          <div className="border-border bg-subtle flex items-center justify-between border-b px-4 py-2.5 font-mono text-[10px] tracking-widest uppercase">
            <span className="text-ink font-medium">Spec Sheet</span>
            <span className="text-accent-secondary">2026-12</span>
          </div>
          <dl className="divide-border divide-y px-4">
            {PROFILE_ROWS.slice(0, 6).map((row) => (
              <div key={row.label} className="grid grid-cols-12 gap-2 py-2.5 text-xs">
                <dt className="text-ink-muted col-span-4 font-mono text-[10px] tracking-wider">
                  {row.label}
                </dt>
                <dd className="text-ink col-span-8 font-medium tabular-nums">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <div>
            <p className="text-ink-muted font-mono text-[10px] tracking-widest uppercase">
              Chronology Preview
            </p>
            <h2 className="font-display text-ink mt-1 text-2xl font-bold tracking-tight">
              Selected Milestones (2023 – Roadmap)
            </h2>
          </div>
          <Link
            to="/timeline"
            className="text-accent-ink hover:text-accent-secondary inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium transition-colors"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <Timeline compact />
      </section>

      <section>
        <h2 className="text-ink-muted mb-3 font-mono text-[10px] tracking-widest uppercase">
          Additional Specifications
        </h2>
        <div className="border-border divide-border border-y">
          <div className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4">
            <span className="text-ink-muted font-mono text-[11px] tracking-wider uppercase sm:col-span-3">
              Certifications
            </span>
            <p className="text-ink text-sm sm:col-span-9">{PROFILE_ROWS[6].value}</p>
          </div>
          <div className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4">
            <span className="text-ink-muted font-mono text-[11px] tracking-wider uppercase sm:col-span-3">
              AI Architecture
            </span>
            <p className="text-ink text-sm sm:col-span-9">{PROFILE_ROWS[7].value}</p>
          </div>
        </div>
      </section>

      <section aria-label="Section index" className="grid gap-px sm:grid-cols-3">
        <Link
          to="/projects"
          className="border-border bg-surface hover:border-accent group border p-5 transition-colors"
        >
          <p className="text-ink-muted font-mono text-[10px] tracking-widest uppercase">
            01 / Projects
          </p>
          <p className="font-display text-ink group-hover:text-accent-ink mt-2 text-lg font-bold transition-colors">
            Builds &amp; Benchmarks
          </p>
          <p className="text-ink-muted mt-1 text-xs leading-relaxed">
            VTURCS/IRDM metrics, HokieLens, ReviewFinder v2, hardware, and archives.
          </p>
        </Link>
        <Link
          to="/homelab"
          className="border-border bg-surface hover:border-accent group border p-5 transition-colors"
        >
          <p className="text-ink-muted font-mono text-[10px] tracking-widest uppercase">
            02 / Homelab
          </p>
          <p className="font-display text-ink group-hover:text-accent-ink mt-2 text-lg font-bold transition-colors">
            Dell Debian 13 &amp; Endgame
          </p>
          <p className="text-ink-muted mt-1 text-xs leading-relaxed">
            Private LAN host spec (redacted), Docker networks, dual Pi 2B plan, Phases
            2–8.
          </p>
        </Link>
        <Link
          to="/contact"
          className="border-border bg-surface hover:border-accent group border p-5 transition-colors"
        >
          <p className="text-ink-muted font-mono text-[10px] tracking-widest uppercase">
            03 / Contact
          </p>
          <p className="font-display text-ink group-hover:text-accent-ink mt-2 text-lg font-bold transition-colors">
            Direct Channels
          </p>
          <p className="text-ink-muted mt-1 text-xs leading-relaxed">
            Academic &amp; personal email addresses, GitHub, and LinkedIn.
          </p>
        </Link>
      </section>
    </div>
  );
}
