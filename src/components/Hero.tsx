import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="border-subtle border-b py-16 md:py-24">
      <p className="text-accent-secondary font-mono text-xs tracking-widest uppercase">
        Virginia Tech CS &apos;28 · VTURCS Lab
      </p>
      <h1 className="font-display text-ink mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
        Sai Lalit
      </h1>
      <p className="text-ink-muted mt-4 max-w-2xl text-base leading-relaxed md:text-lg">
        Computer Science student (Mathematics minor, GPA 3.80/4.0) and undergraduate
        researcher in the VTURCS Lab building applied AI, retrieval systems, and
        self-hosted infrastructure.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#projects"
          className="bg-accent-ink hover:bg-accent-secondary inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-white transition-colors"
        >
          View Projects
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="#contact"
          className="border-accent text-ink hover:bg-subtle inline-flex items-center rounded-md border bg-white px-4 py-2 text-sm font-medium transition-colors"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
