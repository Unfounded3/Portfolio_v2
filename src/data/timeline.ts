export type TimelineFilter = 'All' | 'Research' | 'Systems' | 'Builds';
export type TimelineCategory = 'Research' | 'Systems' | 'Builds' | 'Academic';

export interface TimelineEntry {
  id: string;
  group: '2023' | '2024' | '2025' | '2026' | 'Roadmap';
  period: string;
  title: string;
  organization?: string;
  category: TimelineCategory;
  status?: 'Active' | 'Completed' | 'Archived' | 'Planned' | 'Private' | 'Legacy';
  summary: string;
  meta?: string;
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
  featured?: boolean;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  // Roadmap (future-facing architectural milestones)
  {
    id: 'project-endgame',
    group: 'Roadmap',
    period: 'Phases 7–8',
    title: 'Project Endgame',
    organization: 'Homelab',
    category: 'Systems',
    status: 'Planned',
    summary:
      'Unified daily dashboard at today.home.arpa, optional quality-of-life automation agents, and Home Assistant, Alexa, and ESP32 radar presence automation.',
  },
  {
    id: 'ops-portal',
    group: 'Roadmap',
    period: 'Phase 6',
    title: 'Operations Dashboard (ops.home.arpa)',
    organization: 'Homelab',
    category: 'Systems',
    status: 'Planned',
    summary:
      'Internal operations portal consolidating container health, uptime, and homelab service status on the private LAN.',
  },
  {
    id: 'dual-pi-nodes',
    group: 'Roadmap',
    period: 'Expansion',
    title: 'Dual Raspberry Pi 2B Companion Nodes',
    organization: 'Homelab',
    category: 'Systems',
    status: 'Planned',
    summary:
      'High-availability, monitoring, and backup companion nodes expanding the Dell Debian 13 homelab topology.',
  },
  {
    id: 'phase-4-agent',
    group: 'Roadmap',
    period: 'Phase 4',
    title: 'Portfolio AI Assistant',
    organization: 'Portfolio v2',
    category: 'Research',
    status: 'Planned',
    summary:
      'Cloud LLM API + FastAPI RAG service hosted on the Dell Debian 13 node (no local LLM inference on the 2nd-gen i3).',
    meta: 'Cloud API · FastAPI RAG',
  },
  {
    id: 'phase-2-edge',
    group: 'Roadmap',
    period: 'Phase 2',
    title: 'Edge Proxy, Mesh Access & Backups',
    organization: 'Homelab',
    category: 'Systems',
    status: 'Planned',
    summary:
      'Next infrastructure milestone: Caddy reverse proxy, Tailscale private mesh access, and Restic + Rclone encrypted backups.',
  },

  // 2026
  {
    id: 'portfolio-v2',
    group: '2026',
    period: 'Dec 2026',
    title: 'Portfolio v2 Architecture Rebuild',
    organization: 'Personal Project',
    category: 'Builds',
    status: 'Active',
    summary:
      'Multi-page Vite, React, TypeScript, and Tailwind CSS v4 rebuild targeting Cloudflare Pages / GitHub Pages with optional Dell public-web readiness later.',
    link: {
      label: 'Portfolio_v2',
      href: 'https://github.com/Unfounded3/Portfolio_v2',
      external: true,
    },
  },
  {
    id: 'dell-debian-homelab',
    group: '2026',
    period: '2026',
    title: 'Dell Debian 13 Homelab Node',
    organization: 'Private LAN (Host/IP Redacted)',
    category: 'Systems',
    status: 'Active',
    summary:
      '2nd-gen i3, 8 GB RAM, 4 GB swap, BD PROCHOT unlocked, Docker Compose V2 with proxy, public-web, and agents networks. Immich paused/pending.',
    meta: 'Debian 13 · Docker Compose V2',
    featured: true,
  },
  {
    id: 'vturcs-lab',
    group: '2026',
    period: 'Sep 2026 – Present',
    title: 'Undergraduate Researcher — VTURCS Lab',
    organization: 'Virginia Tech (under Dr. Emebo)',
    category: 'Research',
    status: 'Active',
    summary:
      'Benchmarking BM25, semantic search (MiniLM), and hybrid retrieval across VT research listings and synthetic student profiles; presented findings at the VT Research Symposium (Dec 2026).',
    meta: 'vt_furf nDCG@5: Semantic 0.8079 vs. Keyword 0.4852',
    link: {
      label: 'VTURCS/IRDM',
      href: 'https://github.com/VTURCS/IRDM',
      external: true,
    },
    featured: true,
  },
  {
    id: 'hokielens',
    group: '2026',
    period: 'Sep 2026',
    title: 'HokieLens',
    organization: 'VTHacks 14',
    category: 'Builds',
    status: 'Completed',
    summary:
      'Full-stack Virginia Tech course planner with schedule assembly, campus walking-gap map, GPA/commute risk analysis, dark mode, Vitest/RTL/MSW, and Playwright E2E tests.',
    meta: 'React · TypeScript · FastAPI',
    link: {
      label: 'hokielens.courses',
      href: 'https://hokielens.courses/',
      external: true,
    },
    featured: true,
  },

  // 2025
  {
    id: 'reviewfinder-v2',
    group: '2025',
    period: 'Sep 2025 – Dec 2026',
    title: 'ReviewFinder v2',
    organization: 'VTHacks 13 (Rebuilt)',
    category: 'Builds',
    status: 'Completed',
    summary:
      'Rebuilt Manifest V3 Chrome extension and Node/Express backend comparing restaurants side-by-side via SerpAPI Google Maps reviews and structured Gemini JSON with 30-minute TTL caching and zero innerHTML.',
    meta: 'MV3 · Express · Gemini · SerpAPI',
    link: {
      label: 'restaurant-summarizer',
      href: 'https://github.com/Unfounded3/restaurant-summarizer',
      external: true,
    },
    featured: true,
  },
  {
    id: 'vt-bs-cs',
    group: '2025',
    period: 'Aug 2025 – Dec 2028',
    title: 'Virginia Tech — BS in Computer Science, Minor in Mathematics',
    organization: 'College of Engineering · Blacksburg, VA',
    category: 'Academic',
    status: 'Active',
    summary:
      'Undergraduate coursework in computer science and mathematics (GPA 3.80/4.0). Hackathon participant in VTHacks 13 and VTHacks 14.',
    meta: 'GPA 3.80 / 4.0',
    featured: true,
  },
  {
    id: 'ultrasonic-hrm',
    group: '2025',
    period: 'May 2025',
    title: 'Ultrasonic Heart Rate Monitor',
    organization: 'Personal Hardware Project',
    category: 'Builds',
    status: 'Completed',
    summary:
      'Wearable heart rate monitor built with ultrasonic sensors and an Arduino Mega using C++ noise-filtering signal processing and an LED interface; validated against an Apple Watch Series 10.',
    meta: 'Arduino Mega · C++',
  },
  {
    id: 'portfolio-v1',
    group: '2025',
    period: 'Apr 2025',
    title: 'Personal Portfolio v1',
    organization: 'Personal Project',
    category: 'Builds',
    status: 'Archived',
    summary:
      'Original responsive HTML, CSS, and JavaScript GitHub Pages portfolio featuring light and dark modes (old ChatBot navbar link was a placeholder).',
    link: {
      label: 'Portfolio_v1',
      href: 'https://unfounded3.github.io/Portfolio_v1/',
      external: true,
    },
  },

  // 2024
  {
    id: 'nmeis-assistant',
    group: '2024',
    period: 'Apr 2024 – Jun 2024',
    title: 'AI-Enabled School Chatbot (NMEIS Assistant)',
    organization: 'New Middle East International School',
    category: 'Builds',
    status: 'Private',
    summary:
      'Conversational AI chatbot built with Python, Streamlit, and the Gemini API automating school policy inquiries, appointment scheduling, and student application workflows (private repo nmeis-assistant).',
    meta: 'Python · Streamlit · Gemini API',
  },

  // 2023
  {
    id: 'brahmastra',
    group: '2023',
    period: 'Jun 2023 – Jul 2023',
    title: 'Drone Simulation Intern',
    organization: 'Brahmastra (Remote)',
    category: 'Systems',
    status: 'Completed',
    summary:
      'Executed drone flight-path simulations optimizing battery consumption and payload delivery speed across varied conditions, and synthesized UAV systems research into engineering reports.',
    featured: true,
  },
  {
    id: 'legacy-linux-server',
    group: '2023',
    period: 'Mar 2023 – May 2024',
    title: 'Legacy Linux Home Server',
    organization: 'Self-Hosted (Historical)',
    category: 'Systems',
    status: 'Legacy',
    summary:
      'Earlier self-hosted home server running ZFS, SMB, RAID 0, Plex, and Nextcloud prior to the current Dell Debian 13 homelab architecture.',
    meta: 'ZFS · SMB · Plex · Nextcloud',
  },
];

export const TIMELINE_GROUPS: TimelineEntry['group'][] = [
  '2023',
  '2024',
  '2025',
  '2026',
  'Roadmap',
];

export const TIMELINE_FILTERS: TimelineFilter[] = [
  'All',
  'Research',
  'Systems',
  'Builds',
];
