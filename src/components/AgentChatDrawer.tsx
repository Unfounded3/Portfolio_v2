import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FLUID_EASE } from './Reveal';

interface AgentChatDrawerProps {
  open: boolean;
  onClose: () => void;
}

const ASSISTANT_FACTS = [
  { label: 'Status', value: 'Planned for Phase 4 — not live yet' },
  { label: 'Backend', value: 'FastAPI retrieval service over my portfolio notes' },
  { label: 'Model', value: 'Cloud language model API (no local LLM on the older i3)' },
  { label: 'Host', value: 'My private Debian 13 home server' },
  { label: 'Earlier work', value: 'NMEIS school chatbot (private repo)' },
] as const;

export function AgentChatDrawer({ open, onClose }: AgentChatDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="assistant-drawer-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/35 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: FLUID_EASE }}
            className="liquid-glass-drawer relative z-10 flex h-full w-full max-w-md flex-col sm:rounded-l-3xl"
          >
            <div className="border-border flex items-start justify-between border-b px-7 pt-7 pb-5">
              <div>
                <span className="border-border bg-subtle/80 text-accent-secondary inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wide">
                  Planned · Phase 4
                </span>
                <h2
                  id="assistant-drawer-title"
                  className="font-display text-ink mt-3 text-xl font-bold tracking-tight"
                >
                  About the AI assistant
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI assistant drawer"
                className="border-border bg-surface/70 text-ink hover:border-accent/60 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6">
              <p className="text-ink-muted text-sm leading-relaxed">
                This drawer isn&apos;t live yet—I&apos;d rather show what&apos;s planned
                than put up a placeholder chat box. Once Phase 4 is ready, it will answer
                questions about my background and projects using a FastAPI retrieval
                backend on my home server connected to a cloud language model API (my
                2nd-gen i3 isn&apos;t meant for running local models).
              </p>

              <dl className="divide-border border-border mt-8 divide-y border-y">
                {ASSISTANT_FACTS.map((item) => (
                  <div key={item.label} className="py-3.5 text-sm">
                    <dt className="text-ink-muted font-mono text-[11px]">{item.label}</dt>
                    <dd className="text-ink mt-0.5 font-medium">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <p className="text-ink-muted mb-3 text-xs font-medium">
                  In the meantime, explore directly
                </p>
                <div className="flex flex-col gap-2">
                  <Link
                    to="/projects"
                    onClick={onClose}
                    className="hover:bg-subtle/70 text-ink hover:text-accent-ink flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                  >
                    <span>Projects &amp; research</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/homelab"
                    onClick={onClose}
                    className="hover:bg-subtle/70 text-ink hover:text-accent-ink flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                  >
                    <span>Homelab &amp; roadmap</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    onClick={onClose}
                    className="hover:bg-subtle/70 text-ink hover:text-accent-ink flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                  >
                    <span>Get in touch</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-border text-ink-muted border-t px-7 py-4 text-xs">
              Static site hosted for Cloudflare Pages or GitHub Pages.
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
