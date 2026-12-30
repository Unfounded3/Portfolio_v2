# Design System — Muted Editorial × Systems Blueprint

## Aesthetic Direction
A calm, high-legibility editorial canvas paired with crisp systems-blueprint structure: generous whitespace, warm off-white paper tones, hairline grid dividers, monospace status labels, and restrained brand-blue/slate-teal accents.

## Color Tokens

| Token | Hex | Role | Contrast Notes (WCAG 2.1) |
| --- | --- | --- | --- |
| `--color-bg` | `#F8F7F4` | Page background (warm off-white) | Base surface |
| `--color-surface` | `#FFFFFF` | Cards, panels, modals | Base elevated surface |
| `--color-subtle` | `#F1F0EC` | Subtle fills, grid lines, dividers | Structural contrast |
| `--color-ink` | `#1A1A19` | Primary text and headings | `16.3:1` on `#F8F7F4` (AAA) |
| `--color-ink-muted` | `#6B6A65` | Secondary text, captions, metadata | `5.1:1` on `#F8F7F4` / `5.4:1` on `#FFFFFF` (AA) |
| `--color-accent` | `#2493E2` | Primary brand accent (from Portfolio v1) | `3.08:1` on `#F8F7F4` / `3.30:1` on `#FFFFFF` — use for borders, icons, focus rings, indicators, and fills paired with `#1A1A19` ink (`5.3:1` AA). Do **not** use for small body text or white-on-blue button labels. |
| `--color-accent-ink` | `#1466A6` | Accessible blue companion for text links & buttons | `5.6:1` on `#F8F7F4` / `6.0:1` on `#FFFFFF` (AA) — safe for small text links and white button text. |
| `--color-accent-secondary` | `#2F5D62` | Secondary systems-blueprint teal-slate accent | `6.9:1` on `#F8F7F4` / `7.3:1` on `#FFFFFF` (AA/AAA) — safe for status labels, badges, and white-on-teal buttons. |

## Typography

All Google Fonts must be imported **before** `@import "tailwindcss";` in `src/index.css`.

- **Display / Headings (`--font-display`):** `Plus Jakarta Sans`, sans-serif
- **Body / UI (`--font-sans`):** `Inter`, sans-serif
- **Code / Status / Labels (`--font-mono`):** `JetBrains Mono`, monospace

## Architecture Alignment
- **Static Frontend:** Targets Cloudflare Pages or GitHub Pages (with optional Dell `public-web` Docker container readiness later).
- **AI Assistant:** Strictly **Planned / Phase 4** — cloud LLM API + FastAPI RAG hosted on the Dell Debian 13 node (no local LLM inference on the 2nd-gen i3).
