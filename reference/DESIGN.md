# Design System — Warm Editorial + Apple-Style Liquid Glass

## Inspiration & Dual-Mode Approach

- **Jonnie Hallman (`destroytoday.com`):** Human prose, inline underlined links, calm pacing, zero card clutter, and scroll-light navigation.
- **Manna Design (`mannadesign.net`):** Warm stone/greige canvas, two-tone muted display typography, full-width breathing room (`max-w-[1440px]`), and subtle horizontal row rules instead of boxed cards.
- **Apple-style Liquid Glass:** Reserved strictly for floating/interactive chrome (floating `Navbar` pill, `Ask AI` slide-over drawer, filter pill rail, theme toggle, and copy/status pills), tuned separately for light and dark modes with `prefers-reduced-transparency` and `prefers-reduced-motion` fallbacks.
- **Dual-Mode Layout:**
  - _Home (sticky split-screen timeline) & Contact:_ Open, airy editorial rhythm.
  - _Projects & Homelab:_ Same warm palette and wide unboxed layout, with structured left metadata and clear right narrative/benchmarks/roadmap.

## Motion Stack

- **`lenis`:** Smooth scrolling wrapper (`SmoothScroll.tsx`), resets on route change, auto-disables when `prefers-reduced-motion: reduce`.
- **`motion` (`motion/react`):** `<MotionConfig reducedMotion="user">`, route fades (`AnimatePresence`), scroll reveals (`[0.22, 1, 0.36, 1]`, `once: true`), sliding `layoutId` active nav and filter pills, and smooth slide-over `Ask AI` drawer.

## Color & Glass Tokens (WCAG 2.1 AA)

- **Light:** `#F6F4EF` bg, `#ECE9E1` tonal band, `#FFFFFF` surface, `#1A1A19` ink, `#5D5C57` muted ink, `#2493E2` brand blue accent, `#1466A6` AA link/button fill (`6.0:1` w/ white), `#2F5D62` secondary slate-teal.
- **Dark:** `#111211` bg, `#181A18` tonal band, `#1B1D1C` surface, `#F2F1EC` ink, `#A9A7A0` muted ink, `#2493E2` brand blue accent, `#5CB3F2` AA link text, `#76B3B8` secondary slate-teal.
- **Utilities:** `.liquid-glass`, `.liquid-glass-drawer`, `.liquid-glass-pill-active`, `.liquid-glass-sheen`.

## Privacy & Identity Rules

- Full name: **Sai Lalit Chandra Kakumani** (`<title>`, Hero, Footer, and desktop `Navbar`; `Sai Lalit` on `< 640px`).
- Emails: `ksailalit@vt.edu` and `ksailalit@gmail.com`. Phone number omitted completely.
- Homelab: Private LAN Dell Debian 13 host only — SSH username and LAN IP redacted completely.
