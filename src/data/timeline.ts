export type TimelineFilter = 'All' | 'Research' | 'Systems' | 'Builds';
export type TimelineCategory = 'Research' | 'Systems' | 'Builds' | 'Academic';
export type TimelineEra = '2023–2024' | '2025–2026' | 'Roadmap';

export interface TimelineEntry {
  id: string;
  era: TimelineEra;
  period: string;
  title: string;
  category: TimelineCategory;
  summary: string;
  link?: {
    label: string;
    to: string;
    external?: boolean;
  };
}

export const TIMELINE_FILTERS: TimelineFilter[] = [
  'All',
  'Research',
  'Systems',
  'Builds',
];

export const TIMELINE_ERAS: TimelineEra[] = ['2023–2024', '2025–2026', 'Roadmap'];

/**
 * 13-card strictly forward-chronological cadence:
 * 2023–2024 -> 2025–2026 -> Roadmap (Phase 2 -> Phase 4 -> Phases 6–8 Project Endgame)
 */
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  // 2023–2024
  {
    id: 'legacy-linux-server',
    era: '2023–2024',
    period: '2023 · Mar – May 2024',
    title: 'Earlier Linux Home Server',
    category: 'Systems',
    summary:
      'First self-hosted server running ZFS, SMB, RAID 0, Plex, and Nextcloud before moving to Debian 13.',
    link: { label: 'Homelab', to: '/homelab' },
  },
  {
    id: 'brahmastra',
    era: '2023–2024',
    period: '2023 · Jun – Jul',
    title: 'Drone Simulation Intern — Brahmastra',
    category: 'Systems',
    summary:
      'Ran flight-path simulations on battery life and payload speed, then wrote up findings for the engineering team.',
  },
  {
    id: 'nmeis-assistant',
    era: '2023–2024',
    period: '2024 · Apr – Jun',
    title: 'AI-Enabled School Chatbot',
    category: 'Builds',
    summary:
      'Python, Streamlit, and Gemini chatbot answering policy, admissions, and scheduling questions (private repo).',
    link: { label: 'Projects', to: '/projects' },
  },

  // 2025–2026
  {
    id: 'portfolio-v1',
    era: '2025–2026',
    period: '2025 · Apr',
    title: 'Personal Portfolio v1',
    category: 'Builds',
    summary:
      'Original HTML, CSS, and JavaScript GitHub Pages site with light and dark modes, kept online as an archive.',
    link: {
      label: 'Portfolio_v1',
      to: 'https://unfounded3.github.io/Portfolio_v1/',
      external: true,
    },
  },
  {
    id: 'ultrasonic-hrm',
    era: '2025–2026',
    period: '2025 · May',
    title: 'Ultrasonic Heart Rate Monitor',
    category: 'Builds',
    summary:
      'Arduino Mega wearable with C++ noise filtering and LED readout, validated against an Apple Watch Series 10.',
    link: { label: 'Projects', to: '/projects' },
  },
  {
    id: 'vt-bs-cs',
    era: '2025–2026',
    period: '2025 · Aug – Dec 2028',
    title: 'Virginia Tech — B.S. CS, Math Minor',
    category: 'Academic',
    summary:
      'Studying computer science and mathematics (GPA 3.80 / 4.0) and building at VTHacks 13 and VTHacks 14.',
  },
  {
    id: 'reviewfinder-v2',
    era: '2025–2026',
    period: '2025 – 2026',
    title: 'ReviewFinder (v2)',
    category: 'Builds',
    summary:
      'Chrome extension and Express backend comparing restaurants with SerpAPI reviews and grounded Gemini summaries.',
    link: { label: 'Projects', to: '/projects' },
  },
  {
    id: 'hokielens',
    era: '2025–2026',
    period: '2026 · Sep',
    title: 'HokieLens',
    category: 'Builds',
    summary:
      'Full-stack Virginia Tech course planner with walking-gap maps, GPA checks, Vitest, and Playwright tests.',
    link: { label: 'Projects', to: '/projects' },
  },
  {
    id: 'vturcs-lab',
    era: '2025–2026',
    period: '2026 · Sep – Present',
    title: 'Undergraduate Researcher — VTURCS Lab',
    category: 'Research',
    summary:
      'Comparing BM25, MiniLM semantic, and hybrid search for VT research listings; presented at VT Research Symposium.',
    link: { label: 'Projects', to: '/projects' },
  },
  {
    id: 'dell-debian-homelab',
    era: '2025–2026',
    period: '2026',
    title: 'Dell Debian 13 Home Server',
    category: 'Systems',
    summary:
      'Private LAN server running Docker Compose V2 across proxy, public-web, and agents networks (Immich paused).',
    link: { label: 'Homelab', to: '/homelab' },
  },

  // Roadmap
  {
    id: 'phase-2-edge',
    era: 'Roadmap',
    period: 'Roadmap · Phase 2',
    title: 'Edge Proxy, Private Access & Backups',
    category: 'Systems',
    summary:
      'Setting up Caddy reverse proxy, Tailscale private access, and encrypted Restic + Rclone backups.',
    link: { label: 'Homelab', to: '/homelab' },
  },
  {
    id: 'phase-4-agent',
    era: 'Roadmap',
    period: 'Roadmap · Phase 4',
    title: 'Portfolio AI Assistant',
    category: 'Research',
    summary:
      'FastAPI retrieval backend on my home server calling a cloud LLM API (no local LLM on the 2nd-gen i3).',
    link: { label: 'Projects', to: '/projects' },
  },
  {
    id: 'phases-6-8-endgame',
    era: 'Roadmap',
    period: 'Roadmap · Phases 6–8',
    title: 'ops.home.arpa & Project Endgame',
    category: 'Systems',
    summary:
      'Dual Pi 2B nodes, ops.home.arpa, daily today.home.arpa dashboard, and Home Assistant / ESP32 radar automation.',
    link: { label: 'Homelab', to: '/homelab' },
  },
];
