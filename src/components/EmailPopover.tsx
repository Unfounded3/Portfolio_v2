import { Check, Copy, Mail, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { FLUID_EASE } from './Reveal';

const EMAILS = [
  { label: 'School', address: 'ksailalit@vt.edu' },
  { label: 'Personal', address: 'ksailalit@gmail.com' },
] as const;

export interface EmailPopoverButtonProps {
  open: boolean;
  onToggle: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  label?: string;
}

export function EmailPopoverButton({
  open,
  onToggle,
  triggerRef,
  label = 'Email',
}: EmailPopoverButtonProps) {
  return (
    <button
      ref={triggerRef}
      type="button"
      aria-expanded={open}
      aria-controls="hero-email-panel"
      onClick={onToggle}
      className="bg-accent-fill hover:bg-accent-fill-hover inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors"
    >
      <Mail className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export interface EmailPopoverPanelProps {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function EmailPopoverPanel({ open, onClose, triggerRef }: EmailPopoverPanelProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open, onClose, triggerRef]);

  const handleCopy = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(address);
      window.setTimeout(() => {
        setCopied((prev) => (prev === address ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id="hero-email-panel"
          role="dialog"
          aria-label="Email addresses"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -6, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: FLUID_EASE }}
          className="email-popover-surface absolute top-full left-1/2 z-40 mt-3 w-[min(calc(100vw-2.5rem),22rem)] -translate-x-1/2 rounded-2xl p-4 text-left"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-ink-muted inline-flex items-center gap-1.5 font-mono text-[11px] font-medium">
              <Mail className="text-accent h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                triggerRef.current?.focus();
              }}
              aria-label="Close email panel"
              className="text-ink-muted hover:bg-subtle hover:text-ink inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-2">
            {EMAILS.map((item) => {
              const isCopied = copied === item.address;
              return (
                <div
                  key={item.address}
                  className="bg-subtle/75 flex items-center justify-between gap-2 rounded-xl px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-ink-muted text-[10px] font-medium tracking-wide uppercase">
                      {item.label}
                    </p>
                    <a
                      href={`mailto:${item.address}`}
                      className="text-accent-ink hover:text-accent-secondary block truncate text-xs font-semibold underline underline-offset-2 transition-colors sm:text-sm"
                    >
                      {item.address}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleCopy(item.address)}
                    aria-label={`Copy ${item.address}`}
                    className="border-border bg-surface text-ink hover:border-accent inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors active:scale-95"
                  >
                    {isCopied ? (
                      <>
                        <Check
                          className="text-accent-secondary h-3 w-3"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
