import { Terminal } from 'lucide-react';

export function Navbar() {
  return (
    <header className="border-subtle bg-bg/95 sticky top-0 z-20 border-b backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
      >
        <a
          href="#top"
          className="font-display text-ink inline-flex items-center gap-2 text-base font-bold tracking-tight"
        >
          <Terminal className="text-accent h-4 w-4" aria-hidden="true" />
          <span>Sai Lalit</span>
        </a>

        <div className="text-ink-muted flex items-center gap-5 text-sm font-medium">
          <a href="#projects" className="hover:text-accent-ink transition-colors">
            Projects
          </a>
          <a href="#homelab" className="hover:text-accent-ink transition-colors">
            Homelab
          </a>
          <a href="#assistant" className="hover:text-accent-ink transition-colors">
            Assistant
          </a>
          <a href="#contact" className="hover:text-accent-ink transition-colors">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
