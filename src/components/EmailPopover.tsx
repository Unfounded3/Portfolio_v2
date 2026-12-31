import { Check, Copy, Mail, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { FLUID_EASE } from './Reveal';

const EMAILS = [
  { label: 'School', address: 'ksailalit@vt.edu' },
  { label: 'Personal', address: 'ksailalit@gmail.com' },
] as const;

export interface EmailPopoverProps {
  label?: string;
}

export function EmailPopover({ label = 'Email' }: EmailPopoverProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        window.requestAnimationFrame(() => triggerRef.current?.focus());
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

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

  const morphTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 360, damping: 32 };

  return (
    <motion.div
      ref={containerRef}
      layout={!shouldReduceMotion}
      transition={morphTransition}
      animate={{
        backgroundColor: open ? 'var(--email-popover-bg)' : 'var(--brand-accent-fill)',
        borderColor: open ? 'var(--email-popover-border)' : 'var(--brand-accent-fill)',
      }}
      style={{
        borderRadius: open ? 16 : 9999,
        borderWidth: '1.5px',
        borderStyle: 'solid',
        backdropFilter: open ? 'blur(22px) saturate(160%)' : 'none',
        WebkitBackdropFilter: open ? 'blur(22px) saturate(160%)' : 'none',
        boxShadow: open
          ? 'var(--email-popover-shadow)'
          : '0 2px 8px -2px rgba(20, 102, 166, 0.35)',
      }}
      className={
        open
          ? 'email-popover-morph-open mx-auto w-[min(calc(100vw-3rem),22.5rem)] overflow-hidden text-left'
          : 'mx-auto inline-flex overflow-hidden transition-[filter] hover:brightness-95'
      }
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {!open ? (
          <motion.button
            ref={triggerRef}
            key="email-closed"
            type="button"
            layout="position"
            aria-expanded={open}
            aria-controls="hero-email-panel"
            onClick={() => setOpen(true)}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: FLUID_EASE }}
            className="inline-flex cursor-pointer items-center justify-center gap-2 px-5 py-2 text-sm font-medium whitespace-nowrap text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{label}</span>
          </motion.button>
        ) : (
          <motion.div
            key="email-open"
            id="hero-email-panel"
            role="dialog"
            aria-label="Email addresses"
            layout="position"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.22,
              delay: shouldReduceMotion ? 0 : 0.06,
              ease: FLUID_EASE,
            }}
            className="p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-ink-muted inline-flex items-center gap-1.5 font-mono text-[11px] font-medium">
                <Mail className="text-accent h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </span>
              <button
                type="button"
                onClick={handleClose}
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
                    className="email-popover-row flex items-center justify-between gap-2 rounded-xl px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-ink-muted text-[10px] font-medium tracking-wide uppercase">
                        {item.label}
                      </p>
                      <a
                        href={`mailto:${item.address}`}
                        className="email-popover-link hover:text-accent-secondary block truncate text-xs font-semibold underline underline-offset-2 transition-colors sm:text-sm"
                      >
                        {item.address}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleCopy(item.address)}
                      aria-label={`Copy ${item.address}`}
                      className="email-popover-copy hover:border-accent inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors active:scale-95"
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
        )}
      </AnimatePresence>
    </motion.div>
  );
}
