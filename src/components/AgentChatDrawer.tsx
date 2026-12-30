import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

interface AgentChatDrawerProps {
  open: boolean;
  onClose: () => void;
}

const ASSISTANT_SPEC = [
  { label: 'STATUS', value: 'Planned / Phase 4 (not live)' },
  { label: 'BACKEND', value: 'FastAPI + RAG over grounded content/*.md' },
  { label: 'INFERENCE', value: 'Cloud LLM API (no local LLM on 2nd-gen i3)' },
  { label: 'HOST', value: 'Private LAN Dell Debian 13 node' },
  { label: 'PRIOR WORK', value: 'nmeis-assistant (private school chatbot)' },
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

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="assistant-drawer-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/45 transition-opacity"
      />

      <aside className="border-border bg-surface relative z-10 flex h-full w-full max-w-md flex-col border-l">
        <div className="border-border flex items-center justify-between border-b px-6 py-4">
          <div>
            <p className="text-accent-secondary font-mono text-[10px] tracking-widest uppercase">
              Planned / Phase 4
            </p>
            <h2
              id="assistant-drawer-title"
              className="font-display text-ink mt-0.5 text-lg font-bold tracking-tight"
            >
              Ask AI — Architecture Spec
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Ask AI drawer"
            className="border-border bg-bg text-ink hover:border-accent hover:bg-subtle inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xs border transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <p className="text-ink-muted text-sm leading-relaxed">
            Interactive Q&amp;A is intentionally disabled until the retrieval backend is
            deployed. The previous <code className="font-mono text-xs">Portfolio_v1</code>{' '}
            ChatBot navbar link was a non-functional placeholder; v2 tracks the real
            service as a Phase 4 milestone.
          </p>

          <dl className="border-border divide-border mt-6 divide-y border-y">
            {ASSISTANT_SPEC.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-3 items-baseline gap-3 py-3 text-sm"
              >
                <dt className="text-ink-muted col-span-1 font-mono text-[10px] tracking-wider">
                  {row.label}
                </dt>
                <dd className="text-ink col-span-2 font-medium">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 space-y-2">
            <p className="text-ink-muted font-mono text-[10px] tracking-wider uppercase">
              Explore Now
            </p>
            <div className="border-border divide-border flex flex-col divide-y border">
              <Link
                to="/projects"
                onClick={onClose}
                className="text-ink hover:bg-subtle hover:text-accent-ink flex items-center justify-between px-3.5 py-2.5 text-sm font-medium transition-colors"
              >
                <span>Grounded Projects Index</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/homelab"
                onClick={onClose}
                className="text-ink hover:bg-subtle hover:text-accent-ink flex items-center justify-between px-3.5 py-2.5 text-sm font-medium transition-colors"
              >
                <span>Homelab &amp; Phase 4 Topology</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                onClick={onClose}
                className="text-ink hover:bg-subtle hover:text-accent-ink flex items-center justify-between px-3.5 py-2.5 text-sm font-medium transition-colors"
              >
                <span>Direct Contact Directory</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-border bg-bg text-ink-muted border-t px-6 py-3 font-mono text-[10px] tracking-wider uppercase">
          Static frontend · Cloudflare Pages / GitHub Pages
        </div>
      </aside>
    </div>
  );
}
