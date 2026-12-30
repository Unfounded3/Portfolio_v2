# Homelab Roadmap & Status

> Public-safe architectural summary. Internal SSH username, LAN IP address, and host credentials are intentionally redacted.

## Current Primary Node — Dell Host (Debian 13)
- **Role:** Private LAN homelab server
- **Hardware & OS:** Debian 13, 2nd-gen Intel Core i3, 8 GB RAM, 4 GB swap, `BD PROCHOT` unlocked
- **Container Runtime:** Docker Compose V2
- **Docker Networks:** `proxy`, `public-web`, `agents`
- **Service Status:** Immich paused / pending
- **Network Exposure:** Private LAN host (SSH user and LAN IP redacted)

## Phased Architecture Roadmap

### Phase 2 — Edge, Access & Backups (Next)
- **Caddy** reverse proxy
- **Tailscale** private mesh access
- **Restic + Rclone** encrypted backups

### Phase 4 — Portfolio AI Assistant (Planned)
- **Architecture:** Cloud LLM API + **FastAPI RAG** backend hosted on the Dell node (no local LLM inference on the 2nd-gen i3).
- **Frontend Hosting:** Static portfolio targets Cloudflare Pages or GitHub Pages, with optional Dell `public-web` Docker readiness later.

### Planned Expansion Nodes — Dual Raspberry Pi 2B
- High-availability / monitoring / backup companion nodes

### Phase 6 — Operations Dashboard
- Internal operations portal at `ops.home.arpa`

### Phases 7–8 — Project Endgame
- Unified daily dashboard at `today.home.arpa`
- Optional quality-of-life automation agents
- Home Assistant, Alexa, and ESP32 mmWave/radar presence automation

## Prior / Legacy Setup (Historical Reference)
- **Linux Home Server** *(March 2023 – May 2024)* — earlier home server build running ZFS, SMB, RAID 0, Plex, and Nextcloud (documented separately from the current Dell Debian 13 homelab roadmap).
