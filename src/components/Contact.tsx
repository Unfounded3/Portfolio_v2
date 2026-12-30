import { ArrowUpRight, Mail } from 'lucide-react';

export function Contact() {
  return (
    <footer id="contact" className="py-14">
      <h2 className="font-display text-ink text-2xl font-bold tracking-tight">Contact</h2>
      <p className="text-ink-muted mt-2 text-sm">
        Blacksburg, VA — open to research collaborations and software engineering roles.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium">
        <a
          href="mailto:ksailalit@vt.edu"
          className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1.5 transition-colors"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          ksailalit@vt.edu
        </a>
        <a
          href="mailto:ksailalit@gmail.com"
          className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1.5 transition-colors"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          ksailalit@gmail.com
        </a>
        <a
          href="https://github.com/Unfounded3"
          target="_blank"
          rel="noreferrer"
          className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 transition-colors"
        >
          GitHub
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/in/sai-lalit-chandra/"
          target="_blank"
          rel="noreferrer"
          className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 transition-colors"
        >
          LinkedIn
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
