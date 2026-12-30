import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import type { Theme } from '../hooks/useTheme';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/timeline', label: 'Timeline', end: false },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/homelab', label: 'Homelab', end: false },
  { to: '/contact', label: 'Contact', end: false },
] as const;

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenAssistant: () => void;
}

export function Navbar({ theme, onToggleTheme, onOpenAssistant }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="border-border bg-bg sticky top-0 z-30 border-b">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-14 max-w-5xl items-stretch justify-between px-6 sm:px-8"
      >
        <div className="flex items-stretch gap-8">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="font-display text-ink hover:text-accent-ink flex items-center text-base font-bold tracking-tight transition-colors"
          >
            Sai Lalit
          </NavLink>

          <div className="hidden items-stretch gap-6 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    'relative flex items-center border-b-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'border-accent text-ink -mb-px'
                      : 'text-ink-muted hover:text-ink -mb-px border-transparent',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAssistant}
            className="border-border bg-surface text-ink hover:border-accent hover:bg-subtle inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-xs border px-2.5 text-xs font-medium transition-colors"
          >
            <span>Ask AI</span>
            <span className="text-accent-secondary font-mono text-[10px] tracking-wider uppercase">
              Phase 4
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="border-border bg-surface text-ink hover:border-accent hover:bg-subtle inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xs border transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="border-border bg-surface text-ink hover:bg-subtle inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xs border transition-colors md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div id="mobile-nav" className="border-border bg-surface border-t md:hidden">
          <div className="divide-subtle mx-auto flex max-w-5xl flex-col divide-y px-6 sm:px-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  [
                    'flex items-center justify-between py-3 text-sm font-medium transition-colors',
                    isActive
                      ? 'border-accent text-ink border-l-2 pl-3'
                      : 'text-ink-muted hover:text-ink',
                  ].join(' ')
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
