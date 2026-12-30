import { useState } from 'react';
import { Timeline } from '../components/Timeline';
import {
  TIMELINE_ENTRIES,
  TIMELINE_FILTERS,
  type TimelineFilter,
} from '../data/timeline';

export function TimelinePage() {
  const [filter, setFilter] = useState<TimelineFilter>('All');

  const countFor = (tab: TimelineFilter) =>
    tab === 'All'
      ? TIMELINE_ENTRIES.length
      : TIMELINE_ENTRIES.filter((entry) => entry.category === tab).length;

  return (
    <div className="space-y-10">
      <header className="border-border border-b pb-8">
        <p className="text-accent-secondary font-mono text-[11px] font-medium tracking-widest uppercase">
          Chronological Log · 2023 → Roadmap
        </p>
        <h1 className="font-display text-ink mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Timeline
        </h1>
        <p className="text-ink-muted mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
          Engineering, research, academic, and homelab milestones synced from{' '}
          <code className="bg-subtle text-ink border-border rounded-xs border px-1.5 py-0.5 font-mono text-xs">
            content/resume.md
          </code>
          ,{' '}
          <code className="bg-subtle text-ink border-border rounded-xs border px-1.5 py-0.5 font-mono text-xs">
            content/projects.md
          </code>
          , and{' '}
          <code className="bg-subtle text-ink border-border rounded-xs border px-1.5 py-0.5 font-mono text-xs">
            content/homelab.md
          </code>
          .
        </p>

        <div
          role="tablist"
          aria-label="Filter timeline by category"
          className="border-border mt-6 flex gap-4 overflow-x-auto border-t pt-4 sm:gap-6"
        >
          {TIMELINE_FILTERS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={[
                  'inline-flex shrink-0 cursor-pointer items-center gap-1 border-b-2 pb-1.5 text-sm font-medium whitespace-nowrap transition-colors sm:gap-1.5',
                  active
                    ? 'border-accent text-ink'
                    : 'text-ink-muted hover:text-ink border-transparent',
                ].join(' ')}
              >
                <span>{tab}</span>
                <span className="text-ink-muted font-mono text-[11px] tabular-nums">
                  ({countFor(tab)})
                </span>
              </button>
            );
          })}
        </div>
      </header>

      <Timeline filter={filter} />
    </div>
  );
}
