import { Server } from 'lucide-react';

export function HomelabStatus() {
  return (
    <section id="homelab" className="border-subtle border-b py-14">
      <div className="flex items-center gap-2">
        <Server className="text-accent-secondary h-5 w-5" aria-hidden="true" />
        <h2 className="font-display text-ink text-2xl font-bold tracking-tight">
          Homelab Status
        </h2>
      </div>
      <div className="border-subtle bg-surface mt-5 rounded-lg border p-5">
        <p className="text-accent-secondary font-mono text-xs tracking-wider uppercase">
          Private LAN Host · Debian 13 (Host/IP Redacted)
        </p>
        <p className="text-ink-muted mt-2 max-w-2xl text-sm leading-relaxed">
          Starter shell for the Dell Debian 13 node (2nd-gen i3, 8 GB RAM, 4 GB swap,
          Docker Compose V2), Phase 2 Caddy/Tailscale/Restic+Rclone, planned dual
          Raspberry Pi 2B nodes,{' '}
          <code className="bg-subtle text-ink rounded px-1 py-0.5 font-mono text-xs">
            ops.home.arpa
          </code>
          , and Phases 7–8 Project Endgame (
          <code className="bg-subtle text-ink rounded px-1 py-0.5 font-mono text-xs">
            today.home.arpa
          </code>
          ).
        </p>
      </div>
    </section>
  );
}
