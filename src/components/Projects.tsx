import { FolderGit2 } from 'lucide-react';

export function Projects() {
  return (
    <section id="projects" className="border-subtle border-b py-14">
      <div className="flex items-center gap-2">
        <FolderGit2 className="text-accent h-5 w-5" aria-hidden="true" />
        <h2 className="font-display text-ink text-2xl font-bold tracking-tight">
          Projects
        </h2>
      </div>
      <p className="text-ink-muted mt-3 max-w-2xl text-sm leading-relaxed">
        Starter shell ready for grounded project entries from{' '}
        <code className="bg-subtle text-ink rounded px-1.5 py-0.5 font-mono text-xs">
          content/projects.md
        </code>{' '}
        (VTURCS/IRDM, HokieLens, ReviewFinder v2, Ultrasonic Heart Rate Monitor,
        AI-Enabled School Chatbot, and Portfolio_v1 / Calculator archives).
      </p>
    </section>
  );
}
