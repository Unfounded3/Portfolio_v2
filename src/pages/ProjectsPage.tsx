import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';

interface ProjectEntry {
  id: string;
  title: string;
  period: string;
  context?: string;
  status?: string;
  description: string;
  stack: string[];
  links?: { label: string; href: string }[];
  note?: string;
}

const PROJECTS: ProjectEntry[] = [
  {
    id: 'vturcs-irdm',
    title: 'VTURCS Research — Matching Students with Research Projects',
    period: 'Sep 2026 – Present',
    context: 'VTURCS Lab, Virginia Tech',
    status: 'Active research',
    description:
      "In the VTURCS Lab, my team built a prototype that matches students' rough interest descriptions to Virginia Tech research listings. It compares three ways of ranking listings—straight keyword matching (BM25), meaning-based search (all-MiniLM-L6-v2 embeddings), and a mix of both (60% keyword, 40% meaning). We tested it with Python 3.13, PyTorch (CPU), Flask, Docker, and 40 passing pytest tests, and presented what we found at the VT Research Symposium in December 2026. On 44 real Virginia Tech 2026–27 First Year FURF listings tested against 24 scorable synthetic student profiles (k=5), meaning-based search beat keyword search clearly—scoring 0.8079 nDCG@5 vs. 0.4852 (and 0.7192 vs. 0.4608 recall).",
    stack: [
      'Python 3.13',
      'PyTorch (CPU)',
      'all-MiniLM-L6-v2',
      'BM25',
      'Flask',
      'Docker',
      'pytest',
    ],
    links: [{ label: 'VTURCS/IRDM on GitHub', href: 'https://github.com/VTURCS/IRDM' }],
  },
  {
    id: 'hokielens',
    title: 'HokieLens',
    period: 'Sep 2026',
    context: 'VTHacks 14',
    status: 'Live web app',
    description:
      'A course-planning web app made for Virginia Tech students during VTHacks 14. Building a schedule normally means juggling course catalogs, campus walking times, and backup sections in separate tabs. HokieLens lets you assemble schedules on one screen, see walking gaps on a campus map, and check commute warnings, expected GPA, and swap risks. Built with React 18, TypeScript, Vite, Tailwind CSS, FastAPI, plus unit/component tests (Vitest, React Testing Library, MSW) and Playwright end-to-end checks. I also worked on opt-in dark mode and accessibility.',
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'FastAPI',
      'Vitest',
      'Playwright',
    ],
    links: [
      { label: 'hokielens.courses', href: 'https://hokielens.courses/' },
      { label: 'rohaktiwari/vthax14', href: 'https://github.com/rohaktiwari/vthax14' },
    ],
    note: 'Earlier copy from the hackathon is kept at Unfounded3/VTHax14.',
  },
  {
    id: 'reviewfinder-v2',
    title: 'ReviewFinder (v2)',
    period: 'Sep 2025 – Dec 2026',
    context: 'VTHacks 13, rebuilt',
    status: 'Completed',
    description:
      "A Chrome extension (Manifest V3) and Node.js/Express backend that puts nearby restaurants side by side and summarizes their Google Maps reviews. After the hackathon, I rebuilt it to pull real restaurant details and reviews through SerpAPI, then ask Gemini (@google/genai) for structured comparisons while keeping factual fields (rating, address, hours, price) grounded directly in SerpAPI data so the model doesn't make things up. Includes parallel review fetches (Promise.allSettled), a 30-minute in-memory cache, retry handling for rate limits, safe DOM rendering without innerHTML, and a redesigned popup with mock preview modes.",
    stack: ['Chrome MV3', 'JavaScript', 'Node.js', 'Express', 'Gemini API', 'SerpAPI'],
    links: [
      {
        label: 'Unfounded3/restaurant-summarizer',
        href: 'https://github.com/Unfounded3/restaurant-summarizer',
      },
    ],
    note: 'Original hackathon build tagged v1-hackathon.',
  },
  {
    id: 'ultrasonic-hrm',
    title: 'Ultrasonic Heart Rate Monitor',
    period: 'May 2025',
    context: 'Hardware project',
    status: 'Completed',
    description:
      'A wearable heart rate monitor built on an Arduino Mega using ultrasonic sensors and a small LED readout. I wrote C++ filtering code to clean up noisy sensor readings in real time, then checked the output against an Apple Watch Series 10. The readings tracked closely enough to confirm the approach worked.',
    stack: [
      'Arduino Mega',
      'Ultrasonic Sensors',
      'C++',
      'Signal Filtering',
      'LED Display',
    ],
    note: 'Hardware project without a public GitHub repo.',
  },
  {
    id: 'nmeis-assistant',
    title: 'AI-Enabled School Chatbot (NMEIS Assistant)',
    period: 'Apr – Jun 2024',
    context: 'New Middle East International School',
    status: 'Private repository',
    description:
      'A chatbot built with Python, Streamlit, and the Gemini API to answer everyday questions about school policies, faculty, admissions, and fees. It cut down repetitive back-and-forth by pulling from school data to help with appointment scheduling and student application workflows.',
    stack: ['Python', 'Streamlit', 'Gemini API'],
    note: 'Kept in a private GitHub repository (nmeis-assistant).',
  },
  {
    id: 'portfolio-ai',
    title: 'Personal Portfolio & AI Assistant',
    period: 'Dec 2026 – Present',
    context: 'This site',
    status: 'Planned / Phase 4',
    description:
      "This site—rebuilt with Vite, React, TypeScript, and Tailwind CSS v4 so it can be hosted cleanly on Cloudflare Pages or GitHub Pages (with the option to serve it from my own server later). The AI assistant is still planned for Phase 4. When it's built, it will run a FastAPI retrieval service on my home server that calls a cloud language model API rather than trying to run a local model on an older i3. The ChatBot button on my old site was just a placeholder.",
    stack: ['Vite', 'React', 'TypeScript', 'Tailwind CSS v4', 'FastAPI RAG (planned)'],
    links: [
      {
        label: 'Unfounded3/Portfolio_v2',
        href: 'https://github.com/Unfounded3/Portfolio_v2',
      },
    ],
  },
];

const IRDM_BENCHMARKS = [
  {
    dataset: 'prototype (8 × 4, k=5)',
    method: 'BM25 (keyword)',
    ndcg: '0.7046',
    p5: '0.5500',
    r5: '0.7417',
  },
  {
    dataset: 'prototype (8 × 4, k=5)',
    method: 'MiniLM (meaning)',
    ndcg: '0.8846',
    p5: '0.6500',
    r5: '0.8875',
  },
  {
    dataset: 'prototype (8 × 4, k=5)',
    method: 'Hybrid (60 / 40)',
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
    method: 'Hybrid (60 / 40)',
    ndcg: '0.6228',
    p5: '0.3917',
    r5: '0.6326',
  },
] as const;

export function ProjectsPage() {
  return (
    <div className="space-y-14">
      <section className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <h1 className="font-display text-ink text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
            Projects
          </h1>
          <p className="text-ink-muted mt-4 text-sm leading-relaxed sm:text-base">
            Things I&apos;ve researched, built, and shipped—along with a few older
            projects I keep around for context.
          </p>
          <p className="text-ink-muted mt-6 font-mono text-xs tabular-nums">
            {PROJECTS.length} active &amp; featured · 2 archived
          </p>
        </div>

        <div className="divide-border min-w-0 divide-y lg:col-span-8">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} className={index === 0 ? 'pb-8' : 'py-8'}>
              <article className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-ink-muted font-mono text-xs tabular-nums">
                    {project.period}
                    {project.context ? ` · ${project.context}` : ''}
                  </p>
                  {project.status ? (
                    <span className="text-accent-secondary text-xs font-medium">
                      {project.status}
                    </span>
                  ) : null}
                </div>

                <h2 className="font-display text-ink text-2xl font-bold tracking-tight sm:text-[1.65rem]">
                  {project.title}
                </h2>

                <p className="text-ink-muted max-w-3xl text-sm leading-relaxed sm:text-[15px]">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-band text-ink-muted rounded-full px-3 py-1 font-mono text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.links || project.note ? (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm">
                    {project.links?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 font-medium underline underline-offset-4 transition-colors"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                    {project.note ? (
                      <span className="text-ink-muted text-xs">{project.note}</span>
                    ) : null}
                  </div>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="font-display text-ink text-2xl font-bold tracking-tight">
            VTURCS Retrieval Results
          </h2>
          <p className="text-ink-muted mt-2 text-sm leading-relaxed">
            Numbers from the <code className="font-mono text-xs">VTURCS/IRDM</code> README
            comparing keyword, meaning-based, and hybrid rankings at k=5. On the prototype
            dataset, a weight sweep peaked at 0.4 keyword weight (nDCG 0.9030).
          </p>
        </div>

        <div className="min-w-0 lg:col-span-8">
          <div className="bg-band/70 w-full overflow-x-auto rounded-2xl p-2 sm:p-4">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-border border-b font-mono text-[11px] uppercase">
                  <th className="text-ink-muted px-3.5 py-2.5 font-medium">Dataset</th>
                  <th className="text-ink-muted px-3.5 py-2.5 font-medium">Method</th>
                  <th className="text-ink-muted px-3.5 py-2.5 text-right font-medium">
                    nDCG@5
                  </th>
                  <th className="text-ink-muted px-3.5 py-2.5 text-right font-medium">
                    P@5
                  </th>
                  <th className="text-ink-muted px-3.5 py-2.5 text-right font-medium">
                    R@5
                  </th>
                </tr>
              </thead>
              <tbody className="divide-border/70 divide-y font-mono text-xs tabular-nums">
                {IRDM_BENCHMARKS.map((row) => (
                  <tr key={`${row.dataset}-${row.method}`}>
                    <td className="text-ink-muted px-3.5 py-2.5">{row.dataset}</td>
                    <td className="text-ink px-3.5 py-2.5 font-medium">{row.method}</td>
                    <td className="text-ink px-3.5 py-2.5 text-right font-medium">
                      {row.ndcg}
                    </td>
                    <td className="text-ink-muted px-3.5 py-2.5 text-right">{row.p5}</td>
                    <td className="text-ink-muted px-3.5 py-2.5 text-right">{row.r5}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      <Reveal className="border-border grid gap-8 border-t pt-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="font-display text-ink text-xl font-bold tracking-tight">
            Earlier / Archived Work
          </h2>
        </div>
        <div className="divide-border min-w-0 divide-y lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3">
            <div>
              <p className="text-ink font-semibold">Personal Portfolio v1</p>
              <p className="text-ink-muted mt-0.5 text-sm">
                My original HTML, CSS, and JavaScript site on GitHub Pages, kept online as
                an archive.
              </p>
            </div>
            <a
              href="https://unfounded3.github.io/Portfolio_v1/"
              target="_blank"
              rel="noreferrer"
              className="text-accent-ink hover:text-accent-secondary inline-flex shrink-0 items-center gap-1 text-sm font-medium underline underline-offset-4"
            >
              Portfolio_v1
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-3 pt-3">
            <div>
              <p className="text-ink font-semibold">Calculator</p>
              <p className="text-ink-muted mt-0.5 text-sm">
                One of my first web projects: a simple HTML, CSS, and JavaScript
                calculator from April 2025.
              </p>
            </div>
            <a
              href="https://github.com/Unfounded3/Calculator"
              target="_blank"
              rel="noreferrer"
              className="text-accent-ink hover:text-accent-secondary inline-flex shrink-0 items-center gap-1 text-sm font-medium underline underline-offset-4"
            >
              Calculator
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
