import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TIMELINE_ENTRIES,
  TIMELINE_FILTERS,
  TIMELINE_GROUPS,
  type TimelineEntry,
  type TimelineFilter,
} from '../data/timeline';
import { FLUID_EASE } from './Reveal';

function EntryBody({ entry }: { entry: TimelineEntry }) {
  return (
    <>
      <p className="text-ink-muted font-mono text-xs tabular-nums sm:col-span-4 lg:col-span-3">
        {entry.period}
      </p>

      <div className="sm:col-span-8 lg:col-span-9">
        <h3 className="font-display text-ink group-hover:text-accent-ink inline-flex items-baseline gap-1.5 text-base font-bold tracking-tight transition-colors sm:text-lg">
          <span>{entry.title}</span>
          {entry.link ? (
            <ArrowUpRight
              className="text-ink-muted/60 group-hover:text-accent-ink h-3.5 w-3.5 shrink-0 translate-y-[1px] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          ) : null}
        </h3>
        <p className="text-ink-muted mt-2 max-w-2xl text-sm leading-relaxed">
          {entry.summary}
        </p>
      </div>
    </>
  );
}

export function Timeline() {
  const [filter, setFilter] = useState<TimelineFilter>('All');

  const filtered =
    filter === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.category === filter);

  const grouped = TIMELINE_GROUPS.map((group) => ({
    group,
    items: filtered.filter((entry) => entry.group === group),
  })).filter((section) => section.items.length > 0);

  return (
    <div className="space-y-12">
      <div
        role="tablist"
        aria-label="Filter timeline"
        className="liquid-glass inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1"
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
                'relative inline-flex shrink-0 cursor-pointer items-center rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm',
                active ? 'text-ink' : 'text-ink-muted hover:text-ink',
              ].join(' ')}
            >
              {active ? (
                <motion.span
                  layoutId="timeline-filter-pill"
                  transition={{ duration: 0.34, ease: FLUID_EASE }}
                  className="liquid-glass-pill-active absolute inset-0 rounded-full"
                />
              ) : null}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-16">
        {grouped.map((section) => (
          <motion.section
            key={`${filter}-${section.group}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: FLUID_EASE }}
            aria-label={section.group}
          >
            <div className="border-border mb-2 border-b pb-3">
              <h2 className="font-display text-ink text-2xl font-bold tracking-tight tabular-nums">
                {section.group}
              </h2>
            </div>

            <ol className="divide-border/60 divide-y">
              {section.items.map((entry) => {
                const rowClass =
                  'group grid gap-2.5 py-7 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-8';

                if (entry.link) {
                  if (entry.link.external) {
                    return (
                      <li key={entry.id}>
                        <a
                          href={entry.link.to}
                          target="_blank"
                          rel="noreferrer"
                          className={`${rowClass} hover:bg-band/40 -mx-3 rounded-xl px-3`}
                        >
                          <EntryBody entry={entry} />
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li key={entry.id}>
                      <Link
                        to={entry.link.to}
                        className={`${rowClass} hover:bg-band/40 -mx-3 rounded-xl px-3`}
                      >
                        <EntryBody entry={entry} />
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={entry.id} className={rowClass}>
                    <EntryBody entry={entry} />
                  </li>
                );
              })}
            </ol>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
