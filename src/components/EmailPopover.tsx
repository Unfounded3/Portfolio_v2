import { Check, Copy, Mail, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { FLUID_EASE } from './Reveal';

export interface EmailPopoverProps {
  triggerLabel?: string;
}

const EMAILS = [
  { label: 'School', address: 'ksailalit@vt.edu' },
  { label: 'Personal', address: 'ksailalit@gmail.com' },
] as const;

export function EmailPopover({ triggerLabel = 'Email' }: EmailPopoverProps) {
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
        triggerRef.current?.focus();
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
    <div ref={containerRef} className="relative inline-flex flex-col items-center">
      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.button
            ref={triggerRef}
            key="email-pill"
            type="button"
            layout={!shouldReduceMotion}
            aria-expanded={open}
            aria-controls="hero-email-panel"
            onClick={() => setOpen(true)}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.24, ease: FLUID_EASE }}
            className="bg-accent-fill hover:bg-accent-fill-hover active:bg-accent-fill-hover inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{triggerLabel}</span>
          </motion.button>
        ) : (
          <motion.div
            key="email-squiggle"
            id="hero-email-panel"
            role="dialog"
            aria-label="Email addresses"
            layout={!shouldReduceMotion}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.92, y: -4 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.34, ease: FLUID_EASE }}
            className="relative w-[min(calc(100vw-2.5rem),22rem)] text-left text-white"
          >
            {/* Organic SVG squiggle / wave contour matching #1466A6 button family */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 156"
              preserveAspectRatio="none"
              className="text-accent-fill pointer-events-none absolute -inset-x-2 -inset-y-2.5 h-[calc(100%+20px)] w-[calc(100%+16px)] drop-shadow-[0_14px_30px_rgba(20,102,166,0.28)]"
            >
              <motion.path
                fill="currentColor"
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        d: 'M24,20 C82,8 140,26 196,15 C252,5 304,22 336,16 C352,20 356,50 352,78 C349,108 355,134 336,142 C282,152 224,134 166,144 C108,154 56,136 22,142 C6,136 4,106 8,78 C11,48 4,24 24,20 Z',
                      }
                }
                animate={
                  shouldReduceMotion
                    ? {
                        d: 'M20,16 C76,4 134,24 192,12 C250,0 302,20 340,12 C356,22 358,52 353,78 C348,108 358,136 338,144 C284,156 224,134 166,146 C108,156 54,138 20,144 C4,136 2,106 7,78 C11,48 3,24 20,16 Z',
                      }
                    : {
                        d: [
                          'M20,16 C76,4 134,24 192,12 C250,0 302,20 340,12 C356,22 358,52 353,78 C348,108 358,136 338,144 C284,156 224,134 166,146 C108,156 54,138 20,144 C4,136 2,106 7,78 C11,48 3,24 20,16 Z',
                          'M22,12 C80,22 142,4 200,14 C258,24 304,6 338,18 C354,28 352,58 356,82 C359,110 350,138 334,142 C278,134 218,156 160,142 C102,130 56,154 22,140 C6,132 10,104 5,78 C1,52 6,18 22,12 Z',
                          'M20,16 C76,4 134,24 192,12 C250,0 302,20 340,12 C356,22 358,52 353,78 C348,108 358,136 338,144 C284,156 224,134 166,146 C108,156 54,138 20,144 C4,136 2,106 7,78 C11,48 3,24 20,16 Z',
                        ],
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 9, repeat: Infinity, ease: 'easeInOut' }
                }
              />
            </svg>

            <div className="relative z-10 px-4 py-3.5 sm:px-5">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email me</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close email panel"
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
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
                      className="flex items-center justify-between gap-2 rounded-xl bg-white/12 px-3 py-2 backdrop-blur-xs"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium tracking-wide text-white/75 uppercase">
                          {item.label}
                        </p>
                        <a
                          href={`mailto:${item.address}`}
                          className="block truncate text-xs font-semibold text-white underline underline-offset-2 transition-opacity hover:opacity-85 sm:text-sm"
                        >
                          {item.address}
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleCopy(item.address)}
                        aria-label={`Copy ${item.address}`}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1466a6] transition-transform hover:bg-white/90 active:scale-95"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3" aria-hidden="true" />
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
