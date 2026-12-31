import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import type { Theme } from '../hooks/useTheme';
import { FLUID_EASE } from './Reveal';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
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
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const { pathname } = useLocation();

  const activeKey =
    NAV_ITEMS.find((item) =>
      item.end ? pathname === item.to : pathname.startsWith(item.to),
    )?.to ?? '/';
  const bubbleKey = hoveredKey ?? activeKey;

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 w-full px-4 pt-3 sm:px-6 md:px-10 lg:px-14">
      <nav
        aria-label="Primary navigation"
        className="liquid-glass pointer-events-auto mx-auto flex max-w-[1440px] items-center justify-between gap-4 rounded-full px-4 py-2 sm:px-6"
      >
        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className="font-display text-ink hover:text-accent-ink shrink-0 rounded-full text-sm font-bold tracking-tight whitespace-nowrap transition-colors sm:text-[15px]"
        >
          <span className="hidden lg:inline">Sai Lalit Chandra Kakumani</span>
          <span className="lg:hidden">Sai Lalit</span>
        </NavLink>

        {/* Hover-following Liquid Glass bubble track (separate layoutId from filter bar) */}
        <div
          className="hidden items-center gap-1 md:flex"
          onPointerLeave={() => setHoveredKey(null)}
        >
          {NAV_ITEMS.map((item) => {
            const isBubbleTarget = bubbleKey === item.to;
            const isActive = activeKey === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                    setHoveredKey(item.to);
                  }
                }}
                className={[
                  'relative rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
                  isActive || isBubbleTarget
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink',
                ].join(' ')}
              >
                {isBubbleTarget ? (
                  <motion.span
                    layoutId="nav-glass-bubble"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="liquid-glass-pill-active pointer-events-none absolute inset-0 rounded-full"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Controls kept separate from the 4-tab bubble track */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenAssistant}
            className="liquid-glass-sheen border-border bg-surface/65 text-ink hover:border-accent/60 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium whitespace-nowrap transition-colors"
          >
            <span>Ask AI</span>
            <span className="text-accent-secondary hidden font-mono text-[10px] tracking-wide sm:inline">
              Phase 4
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="border-border bg-surface/65 text-ink hover:border-accent/60 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors"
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
            className="border-border bg-surface/65 text-ink hover:border-accent/60 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: FLUID_EASE }}
            className="liquid-glass pointer-events-auto mx-auto mt-2 max-w-[1440px] rounded-2xl p-2 md:hidden"
          >
            <div className="flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    [
                      'rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'liquid-glass-pill-active text-ink'
                        : 'text-ink-muted hover:text-ink hover:bg-subtle/60',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
