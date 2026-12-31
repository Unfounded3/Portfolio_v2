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

function statusTone(status?: TimelineEntry['status']) {
  if (status === 'Active') return 'bg-accent';
  if (status === 'Planned') return 'bg-accent-secondary';
  return 'bg-ink-muted/45';
}

export function Timeline() {
  const [filter, setFilter] = useState<TimelineFilter>('All');

  const countFor = (tab: TimelineFilter) =>
    tab === 'All'
      ? TIMELINE_ENTRIES.length
      : TIMELINE_ENTRIES.filter((entry) => entry.category === tab).length;

  const filtered =
    filter === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.category === filter);

  const grouped = TIMELINE_GROUPS.map((group) => ({
    group,
    items: filtered.filter((entry) => entry.group === group),
  })).filter((section) => section.items.length > 0);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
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
                  'relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm',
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
                <span className="text-ink-muted relative z-10 font-mono text-[11px] tabular-nums">
                  {countFor(tab)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-ink-muted text-xs">
          Chronological order · 2023 through Roadmap
        </p>
      </div>

      <div className="space-y-14">
        {grouped.map((section) => (
          <motion.section
            key={`${filter}-${section.group}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: FLUID_EASE }}
            aria-label={section.group}
          >
            <div className="border-border mb-5 flex items-baseline justify-between border-b pb-2.5">
              <h2 className="font-display text-ink text-2xl font-bold tracking-tight tabular-nums">
                {section.group}
              </h2>
              <span className="text-ink-muted font-mono text-xs tabular-nums">
                {section.items.length} {section.items.length === 1 ? 'item' : 'items'}
              </span>
            </div>

            <ol className="divide-border/70 divide-y">
              {section.items.map((entry) => (
                <li
                  key={entry.id}
                  className="group grid gap-2 py-5 transition-colors sm:grid-cols-12 sm:gap-6"
                >
                  <div className="flex items-start gap-2.5 sm:col-span-4 lg:col-span-3">
                    <span
                      aria-hidden="true"
                      className={[
                        'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                        statusTone(entry.status),
                      ].join(' ')}
                    />
                    <div>
                      <p className="text-ink font-mono text-xs font-medium tabular-nums">
                        {entry.period}
                      </p>
                      <p className="text-ink-muted mt-0.5 text-xs">
                        {entry.category}
                        {entry.status ? ` · ${entry.status}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="sm:col-span-8 lg:col-span-9">
                    <h3 className="font-display text-ink text-base font-bold tracking-tight sm:text-lg">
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
                    {entry.link ? (
                      entry.link.external ? (
                        <a
                          href={entry.link.to}
                          target="_blank"
                          rel="noreferrer"
                          className="text-accent-ink hover:text-accent-secondary mt-2 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4 transition-colors"
                        >
                          {entry.link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={entry.link.to}
                          className="text-accent-ink hover:text-accent-secondary mt-2 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4 transition-colors"
                        >
                          See {entry.link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
