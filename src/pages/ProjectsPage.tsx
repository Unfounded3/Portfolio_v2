import { ArrowUpRight } from 'lucide-react';

interface ProjectSpec {
  id: string;
  name: string;
  period: string;
  roleOrContext: string;
  status: string;
  stack: string;
  bullets: string[];
  links?: { label: string; href: string }[];
  note?: string;
}

const PROJECTS: ProjectSpec[] = [
  {
    id: 'irdm',
    name: 'VTURCS / IRDM — Research-Opportunity Matching',
    period: 'Sep 2026 – Present',
    roleOrContext: 'Undergraduate Researcher · VTURCS Team 1',
    status: 'Active',
    stack: 'Python 3.13, PyTorch (CPU), all-MiniLM-L6-v2, BM25, Flask, Docker, pytest',
    bullets: [
      'Ranks Virginia Tech research listings using Keyword (BM25), Semantic (all-MiniLM-L6-v2 cosine similarity), and Hybrid (0.6 keyword + 0.4 semantic) retrieval.',
      'Presented findings on semantic vs. keyword search at the VT Research Symposium (Dec 2026); 40 pytest checks passing.',
    ],
    links: [{ label: 'VTURCS/IRDM', href: 'https://github.com/VTURCS/IRDM' }],
  },
  {
    id: 'hokielens',
    name: 'HokieLens',
    period: 'Sep 2026',
    roleOrContext: 'VTHacks 14',
    status: 'Completed',
    stack:
      'React 18, TypeScript, Vite, Tailwind CSS, FastAPI, Vitest, RTL, MSW, Playwright',
    bullets: [
      'Full-stack course-planning web app for Virginia Tech students to assemble schedules, visualize campus walking gaps, and evaluate expected GPA, commute warnings, and section-swap risks.',
      'Implemented opt-in dark mode, accessibility improvements, unit/component tests (Vitest, React Testing Library, MSW), and Playwright end-to-end tests.',
    ],
    links: [
      { label: 'hokielens.courses', href: 'https://hokielens.courses/' },
      { label: 'rohaktiwari/vthax14', href: 'https://github.com/rohaktiwari/vthax14' },
    ],
    note: 'Earlier hackathon copy preserved at Unfounded3/VTHax14.',
  },
  {
    id: 'reviewfinder',
    name: 'ReviewFinder v2',
    period: 'Sep 2025 – Dec 2026',
    roleOrContext: 'VTHacks 13 (Rebuilt)',
    status: 'Completed',
    stack:
      'JavaScript, Chrome MV3, Node.js, Express, Gemini API (@google/genai), SerpAPI',
    bullets: [
      'Rebuilt a Manifest V3 Chrome extension and Express backend comparing nearby restaurants side-by-side using Google Maps reviews (SerpAPI) and structured Gemini JSON, merging factual metadata directly from SerpAPI to prevent hallucinations.',
      'Added parallel review fetches (Promise.allSettled), 30-minute TTL caching, rate-limit/retry handling, safe DOM rendering (zero innerHTML), and redesigned popup UI with mock preview modes.',
    ],
    links: [
      {
        label: 'Unfounded3/restaurant-summarizer',
        href: 'https://github.com/Unfounded3/restaurant-summarizer',
      },
    ],
    note: 'Original hackathon version tagged v1-hackathon.',
  },
  {
    id: 'portfolio-v2',
    name: 'Personal Portfolio v2 & AI Assistant',
    period: 'Dec 2026 – Present',
    roleOrContext: 'Personal Project',
    status: 'Active / Phase 4 Planned',
    stack: 'Vite, React, TypeScript, Tailwind CSS v4, HashRouter',
    bullets: [
      'Sharp editorial × engineering spec-sheet rebuild targeting Cloudflare Pages / GitHub Pages (with optional Dell public-web Docker readiness later).',
      'Portfolio AI assistant is scoped as Planned / Phase 4: cloud LLM API + FastAPI RAG on the Dell Debian 13 node (no local LLM on the 2nd-gen i3).',
    ],
    links: [
      {
        label: 'Unfounded3/Portfolio_v2',
        href: 'https://github.com/Unfounded3/Portfolio_v2',
      },
    ],
  },
  {
    id: 'ultrasonic-hrm',
    name: 'Ultrasonic Heart Rate Monitor',
    period: 'May 2025',
    roleOrContext: 'Personal Hardware Project',
    status: 'Completed',
    stack: 'Arduino Mega, Ultrasonic Sensors, C++, Signal Filtering, LED Interface',
    bullets: [
      'Built a wearable heart rate monitor using ultrasonic sensors and an Arduino Mega for real-time data capture, with C++ noise-filtering signal processing and an LED interface.',
      'Validated measurement accuracy against an Apple Watch Series 10, demonstrating strong correlation and reliable readings.',
    ],
    note: 'No public GitHub repository.',
  },
  {
    id: 'nmeis-assistant',
    name: 'AI-Enabled School Chatbot (NMEIS Assistant)',
    period: 'Apr 2024 – Jun 2024',
    roleOrContext: 'New Middle East International School',
    status: 'Private Repo',
    stack: 'Python, Streamlit, Gemini API',
    bullets: [
      'Built a conversational AI chatbot automating inquiries on school policies, faculty, and general institutional information.',
      'Integrated institutional data to support appointment scheduling and student application workflows.',
    ],
    note: 'Private repository (nmeis-assistant) — not publicly linked.',
  },
];

const IRDM_BENCHMARKS = [
  {
    dataset: 'prototype (8 × 4, k=5)',
    method: 'BM25 (Keyword)',
    ndcg: '0.7046',
    p5: '0.5500',
    r5: '0.7417',
  },
  {
    dataset: 'prototype (8 × 4, k=5)',
    method: 'MiniLM (Semantic)',
    ndcg: '0.8846',
    p5: '0.6500',
    r5: '0.8875',
  },
  {
    dataset: 'prototype (8 × 4, k=5)',
    method: 'Hybrid (0.6 / 0.4)',
    ndcg: '0.8364',
    p5: '0.6500',
    r5: '0.8875',
  },
  {
    dataset: 'vt_furf (44 × 24 scorable, k=5)',
    method: 'Keyword (BM25)',
    ndcg: '0.4852',
    p5: '0.3083',
    r5: '0.4608',
  },
  {
    dataset: 'vt_furf (44 × 24 scorable, k=5)',
    method: 'Semantic (MiniLM)',
    ndcg: '0.8079',
    p5: '0.4417',
    r5: '0.7192',
  },
  {
    dataset: 'vt_furf (44 × 24 scorable, k=5)',
    method: 'Hybrid (0.6 / 0.4)',
    ndcg: '0.6228',
    p5: '0.3917',
    r5: '0.6326',
  },
] as const;

export function ProjectsPage() {
  return (
    <div className="space-y-14">
      <header className="border-border border-b pb-8">
        <p className="text-accent-secondary font-mono text-[11px] font-medium tracking-widest uppercase">
          Specification Index · Grounded in READMEs &amp; Resume
        </p>
        <h1 className="font-display text-ink mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Projects
        </h1>
        <p className="text-ink-muted mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
          Structured index of research, hackathon, systems, and hardware builds synced
          from{' '}
          <code className="bg-subtle text-ink border-border rounded-xs border px-1.5 py-0.5 font-mono text-xs">
            content/projects.md
          </code>
          .
        </p>
      </header>

      <section
        aria-label="Project specifications"
        className="divide-border border-border divide-y border-b"
      >
        {PROJECTS.map((project, index) => (
          <article key={project.id} className="grid gap-4 py-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="text-ink-muted font-mono text-[11px] tabular-nums">
                {String(index + 1).padStart(2, '0')} / {project.period}
              </p>
              <h2 className="font-display text-ink mt-1 text-xl font-bold tracking-tight">
                {project.name}
              </h2>
              <p className="text-ink-muted mt-1 text-xs">{project.roleOrContext}</p>
              <p className="text-accent-secondary mt-2 font-mono text-[10px] tracking-wider uppercase">
                {project.status}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              <p className="border-border bg-subtle text-ink border px-3 py-1.5 font-mono text-xs">
                {project.stack}
              </p>

              <ul className="text-ink-muted space-y-1.5 pl-4 text-sm leading-relaxed">
                {project.bullets.map((bullet) => (
                  <li key={bullet} className="list-disc">
                    {bullet}
                  </li>
                ))}
              </ul>

              {project.links || project.note ? (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs">
                  {project.links?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 font-mono font-medium transition-colors"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                  {project.note ? (
                    <span className="text-ink-muted font-mono text-[11px]">
                      {project.note}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </section>

      <section aria-label="VTURCS IRDM benchmark metrics">
        <p className="text-accent-secondary font-mono text-[10px] tracking-widest uppercase">
          Verified README Metrics · VTURCS/IRDM
        </p>
        <h2 className="font-display text-ink mt-1 text-2xl font-bold tracking-tight">
          Retrieval Benchmark Table
        </h2>
        <div className="border-border bg-surface mt-4 overflow-x-auto border">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-border bg-subtle border-b font-mono text-[10px] tracking-wider uppercase">
                <th className="text-ink-muted px-4 py-2.5 font-medium">Dataset</th>
                <th className="text-ink-muted px-4 py-2.5 font-medium">Method</th>
                <th className="text-ink-muted px-4 py-2.5 text-right font-medium">
                  nDCG@5
                </th>
                <th className="text-ink-muted px-4 py-2.5 text-right font-medium">P@5</th>
                <th className="text-ink-muted px-4 py-2.5 text-right font-medium">R@5</th>
              </tr>
            </thead>
            <tbody className="divide-border divide-y font-mono text-xs tabular-nums">
              {IRDM_BENCHMARKS.map((row) => (
                <tr key={`${row.dataset}-${row.method}`}>
                  <td className="text-ink-muted px-4 py-2.5">{row.dataset}</td>
                  <td className="text-ink px-4 py-2.5 font-medium">{row.method}</td>
                  <td className="text-ink px-4 py-2.5 text-right font-medium">
                    {row.ndcg}
                  </td>
                  <td className="text-ink-muted px-4 py-2.5 text-right">{row.p5}</td>
                  <td className="text-ink-muted px-4 py-2.5 text-right">{row.r5}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-ink-muted mt-2 font-mono text-[11px]">
          Prototype weight sweep peaks at 0.4 keyword weight (nDCG 0.9030).
        </p>
      </section>

      <section aria-label="Archived projects">
        <h2 className="text-ink-muted mb-3 font-mono text-[10px] tracking-widest uppercase">
          Archived Repositories
        </h2>
        <div className="border-border divide-border border-y text-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-3 py-3">
            <div>
              <span className="text-ink font-semibold">Portfolio v1</span>
              <span className="text-ink-muted ml-2 text-xs">
                Original HTML/CSS/JS GitHub Pages archive (ChatBot link was a placeholder)
              </span>
            </div>
            <a
              href="https://unfounded3.github.io/Portfolio_v1/"
              target="_blank"
              rel="noreferrer"
              className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 font-mono text-xs font-medium"
            >
              Portfolio_v1
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-3 py-3">
            <div>
              <span className="text-ink font-semibold">Calculator</span>
              <span className="text-ink-muted ml-2 text-xs">
                Beginner interactive HTML/CSS/JS calculator (public archive, Apr 2025)
              </span>
            </div>
            <a
              href="https://github.com/Unfounded3/Calculator"
              target="_blank"
              rel="noreferrer"
              className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 font-mono text-xs font-medium"
            >
              Calculator
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
