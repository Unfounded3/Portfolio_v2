import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#homelab', label: 'Homelab' },
  { href: '#assistant', label: 'Assistant', badge: 'Phase 4' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="border-border/80 bg-bg/90 sticky top-0 z-30 border-b backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5 sm:px-8"
      >
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="group inline-flex items-center gap-2.5 rounded-md"
        >
          <span
            aria-hidden="true"
            className="border-border bg-surface text-ink group-hover:border-accent relative inline-flex h-8 w-8 items-center justify-center rounded-md border font-mono text-xs font-medium transition-colors"
          >
            SL
            <span className="bg-accent absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-xs" />
          </span>
          <span className="font-display text-ink text-base font-bold tracking-tight">
            Sai Lalit
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-ink-muted hover:text-accent-ink inline-flex items-center gap-1.5 rounded-sm text-sm font-medium transition-colors"
            >
              <span>{link.label}</span>
              {'badge' in link ? (
                <span className="border-border bg-subtle text-accent-secondary rounded border px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium tracking-wide uppercase">
                  {link.badge}
                </span>
              ) : null}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="border-border bg-surface text-ink hover:bg-subtle inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors md:hidden"
        >
          {menuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {menuOpen ? (
        <div id="mobile-nav" className="border-border bg-surface border-t md:hidden">
          <div className="mx-auto flex max-w-5xl flex-col px-6 py-3 sm:px-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-ink hover:text-accent-ink border-subtle flex items-center justify-between border-b py-3 text-sm font-medium transition-colors last:border-b-0"
              >
                <span>{link.label}</span>
                {'badge' in link ? (
                  <span className="border-border bg-subtle text-accent-secondary rounded border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide uppercase">
                    {link.badge}
                  </span>
                ) : null}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
