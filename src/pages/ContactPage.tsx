import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface ContactRow {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  copyable?: boolean;
}

const CONTACT_ROWS: ContactRow[] = [
  {
    label: 'ACADEMIC EMAIL',
    value: 'ksailalit@vt.edu',
    href: 'mailto:ksailalit@vt.edu',
    copyable: true,
  },
  {
    label: 'PERSONAL EMAIL',
    value: 'ksailalit@gmail.com',
    href: 'mailto:ksailalit@gmail.com',
    copyable: true,
  },
  {
    label: 'GITHUB',
    value: 'github.com/Unfounded3',
    href: 'https://github.com/Unfounded3',
    external: true,
  },
  {
    label: 'LINKEDIN',
    value: 'linkedin.com/in/sai-lalit-chandra',
    href: 'https://www.linkedin.com/in/sai-lalit-chandra/',
    external: true,
  },
  {
    label: 'LOCATION',
    value: 'Blacksburg, VA (Virginia Tech)',
  },
];

export function ContactPage() {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      window.setTimeout(() => {
        setCopiedValue((prev) => (prev === value ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="space-y-12">
      <header className="border-border border-b pb-8">
        <p className="text-accent-secondary font-mono text-[11px] font-medium tracking-widest uppercase">
          Direct Channels · Blacksburg, VA
        </p>
        <h1 className="font-display text-ink mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Contact
        </h1>
        <p className="text-ink-muted mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
          Open to undergraduate research collaborations, software engineering internships,
          and applied AI or systems builds.
        </p>
      </header>

      <section aria-label="Contact directory">
        <dl className="border-border bg-surface divide-border border">
          {CONTACT_ROWS.map((row) => (
            <div
              key={row.label}
              className="grid gap-2 px-5 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
            >
              <dt className="text-ink-muted font-mono text-[11px] tracking-wider sm:col-span-4">
                {row.label}
              </dt>
              <dd className="flex flex-wrap items-center justify-between gap-3 sm:col-span-8">
                {row.href ? (
                  <a
                    href={row.href}
                    target={row.external ? '_blank' : undefined}
                    rel={row.external ? 'noreferrer' : undefined}
                    className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
                  >
                    <span>{row.value}</span>
                    {row.external ? (
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    ) : null}
                  </a>
                ) : (
                  <span className="text-ink text-sm font-medium">{row.value}</span>
                )}

                {row.copyable ? (
                  <button
                    type="button"
                    onClick={() => void handleCopy(row.value)}
                    aria-label={`Copy ${row.value}`}
                    className="border-border bg-bg text-ink hover:border-accent hover:bg-subtle inline-flex cursor-pointer items-center gap-1.5 rounded-xs border px-2.5 py-1 font-mono text-[11px] transition-colors"
                  >
                    {copiedValue === row.value ? (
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
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
