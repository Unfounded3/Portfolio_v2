# Design System — Sharp Editorial × Engineering Spec Sheet

## Aesthetic Direction

A restrained, high-density editorial publication crossed with an engineering specification sheet: sharp corners (`rounded-none` / `rounded-xs`), `1px` hairline rules, left-aligned typographic hierarchy, monospace labels with `tabular-nums`, and zero generic SaaS landing-page patterns (no rounded pill eyebrows, no decorative icon boxes, no soft floating card shadows, no fake glow grids).

## Multi-Page Navigation & Hosting

- **Router:** `react-router-dom` with `HashRouter` (`#/`, `#/timeline`, `#/projects`, `#/homelab`, `#/contact`) for zero-config compatibility on **both GitHub Pages and Cloudflare Pages**. (Switching exclusively to Cloudflare Pages with a custom domain only requires swapping `HashRouter` → `BrowserRouter` in `src/main.tsx`.)
- **Global Assistant:** Persistent `Ask AI [PHASE 4]` slide-over right drawer accessible from every route — scoped strictly as **Planned / Phase 4** (cloud LLM API + FastAPI RAG on Dell; no local LLM on the 2nd-gen i3).

## Semantic Color Tokens (WCAG 2.1 AA Verified)

| CSS Token                                     | Light Mode                                   | Dark Mode                                    | Role & Contrast Notes                                                                                   |
| --------------------------------------------- | -------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `--surface-bg` (`bg-bg`)                      | `#F8F7F4`                                    | `#111211`                                    | Primary page ground                                                                                     |
| `--surface-panel` (`bg-surface`)              | `#FFFFFF`                                    | `#181A19`                                    | Spec panels & slide-over drawer                                                                         |
| `--surface-subtle` (`bg-subtle`)              | `#F1F0EC`                                    | `#212422`                                    | Subtle row hover & tag fill                                                                             |
| `--line-hairline` (`border-border`)           | `#D9D6CE`                                    | `#2F3331`                                    | Crisp `1px` structural rules                                                                            |
| `--text-primary` (`text-ink`)                 | `#1A1A19` (`16.3:1` on bg)                   | `#F2F1EC` (`15.9:1` on bg)                   | Headings and primary copy                                                                               |
| `--text-muted` (`text-ink-muted`)             | `#6B6A65` (`5.1:1` on bg / `5.4:1` on panel) | `#A9A7A0` (`7.8:1` on bg / `7.3:1` on panel) | Secondary text, metadata, captions                                                                      |
| `--brand-accent` (`accent`)                   | `#2493E2`                                    | `#2493E2`                                    | Active `2px` nav underline, borders, focus rings, indicators (`3.08:1` UI on light; `5.7:1` AA on dark) |
| `--brand-accent-ink` (`text-accent-ink`)      | `#1466A6` (`5.6:1` on bg / `6.0:1` on panel) | `#5CB3F2` (`8.2:1` on bg / `7.6:1` on panel) | Accessible link text in both modes                                                                      |
| `--brand-accent-fill` (`bg-accent-fill`)      | `#1466A6` (`6.0:1` w/ white text)            | `#1466A6` (`6.0:1` w/ white text)            | Primary solid button fill                                                                               |
| `--brand-secondary` (`text-accent-secondary`) | `#2F5D62` (`6.9:1` on bg / `7.3:1` on panel) | `#76B3B8` (`8.0:1` on bg / `7.4:1` on panel) | Status labels, category markers, structural metadata                                                    |

## Typography

Google Fonts are imported **before** `@import 'tailwindcss';` in `src/index.css`.

- **Display / Headings (`--font-display`):** `Plus Jakarta Sans`, sans-serif
- **Body / UI (`--font-sans`):** `Inter`, sans-serif
- **Spec Labels / Dates / Code (`--font-mono`):** `JetBrains Mono`, monospace (`tabular-nums`)
