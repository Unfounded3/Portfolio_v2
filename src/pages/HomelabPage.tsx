import { Reveal } from '../components/Reveal';

const NODE_FACTS = [
  { label: 'Role', value: 'Primary private LAN home server (SSH user & IP redacted)' },
  {
    label: 'OS & hardware',
    value: 'Debian 13 · Dell 2nd-gen Intel Core i3 · 8 GB RAM · 4 GB swap',
  },
  { label: 'Power tuning', value: 'BD PROCHOT unlocked' },
  { label: 'Containers', value: 'Docker Compose V2' },
  { label: 'Networks', value: 'proxy, public-web, agents' },
  { label: 'Current service note', value: 'Immich is paused / pending' },
] as const;

const ROADMAP = [
  {
    phase: 'Phase 2',
    status: 'Next up',
    title: 'Reverse proxy, private access & backups',
    detail:
      'Setting up Caddy as the reverse proxy, Tailscale for private remote access, and Restic + Rclone for encrypted backups.',
  },
  {
    phase: 'Phase 4',
    status: 'Planned',
    title: 'Portfolio AI assistant backend',
    detail:
      'A FastAPI retrieval service hosted on this server calling a cloud language model API (no local LLM on the 2nd-gen i3). The static site targets Cloudflare Pages or GitHub Pages, with optional self-hosting on public-web later.',
  },
  {
    phase: 'Expansion',
    status: 'Planned',
    title: 'Dual Raspberry Pi 2B nodes',
    detail:
      'Adding two Raspberry Pi 2B boards as lightweight high-availability, monitoring, and backup companions.',
  },
  {
    phase: 'Phase 6',
    status: 'Planned',
    title: 'Operations dashboard (ops.home.arpa)',
    detail:
      'An internal dashboard to watch uptime, container health, and maintenance status across the network.',
  },
  {
    phase: 'Phases 7–8',
    status: 'Planned',
    title: 'Project Endgame (today.home.arpa)',
    detail:
      'A unified daily dashboard at today.home.arpa, optional quality-of-life agents, and Home Assistant, Alexa, and ESP32 radar presence automation.',
  },
] as const;

export function HomelabPage() {
  return (
    <div className="space-y-20">
      <section className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <h1 className="font-display text-ink text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
            Homelab
          </h1>
          <p className="text-ink-muted mt-4 text-sm leading-relaxed sm:text-base">
            My self-hosted Debian 13 home server, the networks running on it, and where
            I&apos;m taking it over the next few phases. Private details like my SSH
            username and local IP are left out on purpose.
          </p>
        </div>

        <div className="space-y-16 lg:col-span-8">
          <Reveal>
            <h2 className="font-display text-ink text-2xl font-bold tracking-tight">
              Current machine — Dell host (Debian 13)
            </h2>
            <dl className="divide-border bg-band/65 mt-5 divide-y rounded-2xl px-6 py-2">
              {NODE_FACTS.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1 py-4 text-sm sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="text-ink-muted font-medium sm:col-span-4">
                    {item.label}
                  </dt>
                  <dd className="text-ink sm:col-span-8">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-ink text-2xl font-bold tracking-tight">
              What&apos;s planned next
            </h2>
            <ol className="divide-border mt-5 divide-y">
              {ROADMAP.map((step) => (
                <li
                  key={step.phase}
                  className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="sm:col-span-3">
                    <p className="text-ink font-mono text-xs font-medium tabular-nums">
                      {step.phase}
                    </p>
                    <p className="text-accent-secondary mt-0.5 text-xs">{step.status}</p>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-ink text-lg font-bold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-ink-muted mt-1.5 text-sm leading-relaxed sm:text-[15px]">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="bg-band/65 rounded-2xl px-6 py-6">
            <p className="text-ink-muted text-xs font-medium">
              Earlier setup (Mar 2023 – May 2024)
            </p>
            <h2 className="font-display text-ink mt-1 text-lg font-bold tracking-tight">
              Linux Home Server
            </h2>
            <p className="text-ink-muted mt-2 text-sm leading-relaxed">
              Before starting the current Dell Debian 13 build, I ran an earlier home
              server using ZFS, SMB, RAID 0, Plex, and Nextcloud.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
