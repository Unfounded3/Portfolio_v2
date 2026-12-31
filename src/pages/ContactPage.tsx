import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '../components/Reveal';

interface ContactItem {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  copyable?: boolean;
}

const CONTACTS: ContactItem[] = [
  {
    label: 'School email',
    value: 'ksailalit@vt.edu',
    href: 'mailto:ksailalit@vt.edu',
    copyable: true,
  },
  {
    label: 'Personal email',
    value: 'ksailalit@gmail.com',
    href: 'mailto:ksailalit@gmail.com',
    copyable: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/Unfounded3',
    href: 'https://github.com/Unfounded3',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/sai-lalit-chandra',
    href: 'https://www.linkedin.com/in/sai-lalit-chandra/',
    external: true,
  },
  {
    label: 'Location',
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
    <section className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <h1 className="font-display text-ink text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
          Contact
        </h1>
        <p className="text-ink-muted mt-4 max-w-md text-sm leading-relaxed sm:text-base">
          Always happy to talk about undergraduate research, software engineering
          internships, or interesting projects. Feel free to send an email or connect
          online.
        </p>
      </div>

      <Reveal className="lg:col-span-7">
        <dl className="divide-border border-border divide-y border-y">
          {CONTACTS.map((item) => (
            <div
              key={item.label}
              className="flex flex-wrap items-center justify-between gap-4 py-5"
            >
              <div>
                <dt className="text-ink-muted text-xs font-medium">{item.label}</dt>
                <dd className="mt-1">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 text-base font-medium underline underline-offset-4 transition-colors"
                    >
                      <span>{item.value}</span>
                      {item.external ? (
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      ) : null}
                    </a>
                  ) : (
                    <span className="text-ink text-base font-medium">{item.value}</span>
                  )}
                </dd>
              </div>

              {item.copyable ? (
                <button
                  type="button"
                  onClick={() => void handleCopy(item.value)}
                  aria-label={`Copy ${item.value}`}
                  className="liquid-glass liquid-glass-sheen text-ink inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-transform active:scale-95"
                >
                  {copiedValue === item.value ? (
                    <>
                      <Check
                        className="text-accent-secondary h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              ) : null}
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
