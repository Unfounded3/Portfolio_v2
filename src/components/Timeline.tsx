import { ArrowUpRight } from 'lucide-react';
import {
  TIMELINE_ENTRIES,
  TIMELINE_GROUPS,
  type TimelineEntry,
  type TimelineFilter,
} from '../data/timeline';

interface TimelineProps {
  filter?: TimelineFilter;
  compact?: boolean;
}

function markerClass(status?: TimelineEntry['status']) {
  if (status === 'Active') return 'bg-accent border-accent';
  if (status === 'Planned') return 'bg-surface border-accent-secondary';
  return 'bg-surface border-ink-muted';
}

export function Timeline({ filter = 'All', compact = false }: TimelineProps) {
  const entries = compact
    ? TIMELINE_ENTRIES.filter((entry) => entry.featured)
    : filter === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.category === filter);

  const grouped = TIMELINE_GROUPS.map((group) => ({
    group,
    items: entries.filter((entry) => entry.group === group),
  })).filter((section) => section.items.length > 0);

  if (compact) {
    return (
      <ol className="border-border divide-border border-y">
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="grid gap-1.5 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
          >
            <span className="text-ink-muted font-mono text-xs tabular-nums sm:col-span-3">
              {entry.period}
            </span>
            <div className="sm:col-span-7">
              <p className="text-ink text-sm font-semibold">{entry.title}</p>
              {entry.organization ? (
                <p className="text-ink-muted mt-0.5 text-xs">{entry.organization}</p>
              ) : null}
            </div>
            <span className="text-accent-secondary font-mono text-[10px] tracking-wider uppercase sm:col-span-2 sm:text-right">
              {entry.category}
            </span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className="space-y-12">
      {grouped.map((section) => (
        <section key={section.group} aria-label={section.group}>
          <div className="border-border mb-6 flex items-baseline justify-between border-b pb-2">
            <h2 className="font-display text-ink text-xl font-bold tracking-tight tabular-nums">
              {section.group}
            </h2>
            <span className="text-ink-muted font-mono text-[11px] tabular-nums">
              {section.items.length} {section.items.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          <ol className="border-border relative space-y-8 border-l pl-6">
            {section.items.map((entry) => (
              <li key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className={[
                    'absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-none border-2',
                    markerClass(entry.status),
                  ].join(' ')}
                />

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
                  <span className="text-ink font-medium tabular-nums">
                    {entry.period}
                  </span>
                  <span className="text-border" aria-hidden="true">
                    /
                  </span>
                  <span className="text-accent-secondary tracking-wider uppercase">
                    {entry.category}
                  </span>
                  {entry.status ? (
                    <>
                      <span className="text-border" aria-hidden="true">
                        /
                      </span>
                      <span className="text-ink-muted uppercase">{entry.status}</span>
                    </>
                  ) : null}
                </div>

                <h3 className="font-display text-ink mt-1.5 text-lg font-bold tracking-tight">
                  {entry.title}
                </h3>

                {entry.organization ? (
                  <p className="text-ink-muted mt-0.5 text-xs font-medium">
                    {entry.organization}
                  </p>
                ) : null}

                <p className="text-ink-muted mt-2 max-w-2xl text-sm leading-relaxed">
                  {entry.summary}
                </p>

                {entry.meta || entry.link ? (
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs">
                    {entry.meta ? (
                      <span className="bg-subtle text-ink border-border rounded-xs border px-2 py-0.5 text-[11px]">
                        {entry.meta}
                      </span>
                    ) : null}
                    {entry.link ? (
                      <a
                        href={entry.link.href}
                        target={entry.link.external ? '_blank' : undefined}
                        rel={entry.link.external ? 'noreferrer' : undefined}
                        className="text-accent-ink hover:text-accent-secondary inline-flex items-center gap-1 font-medium transition-colors"
                      >
                        {entry.link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
