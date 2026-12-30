const NODE_SPECS = [
  { label: 'HOST ROLE', value: 'Primary private LAN homelab node' },
  { label: 'EXPOSURE', value: 'Private LAN (SSH user & IP redacted)' },
  { label: 'OS', value: 'Debian 13' },
  { label: 'HARDWARE', value: 'Dell · 2nd-gen Intel Core i3 · 8 GB RAM · 4 GB swap' },
  { label: 'POWER TUNING', value: 'BD PROCHOT unlocked' },
  { label: 'RUNTIME', value: 'Docker Compose V2' },
  { label: 'NETWORKS', value: 'proxy / public-web / agents' },
  { label: 'SERVICES', value: 'Immich paused / pending' },
] as const;

const ROADMAP_PHASES = [
  {
    phase: 'Phase 2',
    status: 'Next',
    title: 'Edge Proxy, Mesh Access & Backups',
    detail:
      'Caddy reverse proxy, Tailscale private mesh access, and Restic + Rclone encrypted backups.',
  },
  {
    phase: 'Phase 4',
    status: 'Planned',
    title: 'Portfolio AI Assistant Backend',
    detail:
      'Cloud LLM API + FastAPI RAG service on the Dell node (no local LLM inference on the 2nd-gen i3). Static frontend targets Cloudflare Pages / GitHub Pages with optional Dell public-web readiness later.',
  },
  {
    phase: 'Expansion',
    status: 'Planned',
    title: 'Dual Raspberry Pi 2B Nodes',
    detail: 'High-availability, monitoring, and backup companion nodes.',
  },
  {
    phase: 'Phase 6',
    status: 'Planned',
    title: 'Operations Portal (ops.home.arpa)',
    detail:
      'Internal operations portal tracking service status, uptime, and maintenance.',
  },
  {
    phase: 'Phases 7–8',
    status: 'Planned',
    title: 'Project Endgame (today.home.arpa)',
    detail:
      'Unified daily dashboard at today.home.arpa, optional quality-of-life automation agents, and Home Assistant / Alexa / ESP32 radar presence automation.',
  },
] as const;

export function HomelabPage() {
  return (
    <div className="space-y-14">
      <header className="border-border border-b pb-8">
        <p className="text-accent-secondary font-mono text-[11px] font-medium tracking-widest uppercase">
          Infrastructure Specification · Public-Safe Redacted Summary
        </p>
        <h1 className="font-display text-ink mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Homelab
        </h1>
        <p className="text-ink-muted mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
          Confirmed hardware, Docker network layout, and phased roadmap synced from{' '}
          <code className="bg-subtle text-ink border-border rounded-xs border px-1.5 py-0.5 font-mono text-xs">
            content/homelab.md
          </code>
          . Internal SSH usernames, LAN IP addresses, and credentials are intentionally
          redacted.
        </p>
      </header>

      <section aria-label="Primary Dell Debian 13 node">
        <h2 className="font-display text-ink text-xl font-bold tracking-tight">
          Primary Node — Dell Host (Debian 13)
        </h2>
        <dl className="border-border bg-surface divide-border mt-4 divide-y border">
          {NODE_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="grid gap-1 px-4 py-3 text-sm sm:grid-cols-12 sm:items-baseline sm:gap-4"
            >
              <dt className="text-ink-muted font-mono text-[11px] tracking-wider sm:col-span-3">
                {spec.label}
              </dt>
              <dd className="text-ink font-medium sm:col-span-9">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Phased roadmap">
        <h2 className="font-display text-ink text-xl font-bold tracking-tight">
          Phased Roadmap
        </h2>
        <div className="border-border divide-border mt-4 divide-y border-y">
          {ROADMAP_PHASES.map((item) => (
            <div
              key={item.phase}
              className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <div className="sm:col-span-3">
                <p className="text-ink font-mono text-xs font-medium tabular-nums">
                  {item.phase}
                </p>
                <p className="text-accent-secondary mt-0.5 font-mono text-[10px] tracking-wider uppercase">
                  {item.status}
                </p>
              </div>
              <div className="sm:col-span-9">
                <h3 className="font-display text-ink text-base font-bold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-ink-muted mt-1 text-sm leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Prior legacy server">
        <p className="text-ink-muted font-mono text-[10px] tracking-widest uppercase">
          Historical Reference
        </p>
        <div className="border-border bg-subtle mt-2 border p-5">
          <p className="text-ink text-sm font-semibold">
            Legacy Linux Home Server{' '}
            <span className="text-ink-muted font-mono text-xs font-normal tabular-nums">
              (Mar 2023 – May 2024)
            </span>
          </p>
          <p className="text-ink-muted mt-1 text-sm leading-relaxed">
            Earlier self-hosted build running ZFS, SMB, RAID 0, Plex, and Nextcloud — kept
            distinct from the current Dell Debian 13 homelab roadmap.
          </p>
        </div>
      </section>
    </div>
  );
}
