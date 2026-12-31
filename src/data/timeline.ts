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
  link?: {
    label: string;
    to: string;
    external?: boolean;
  };
}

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

/**
 * Strictly forward-chronological inside every group:
 * 2023 -> 2024 -> 2025 -> 2026 -> Roadmap (Phase 2 -> Phase 4 -> Expansion -> Phase 6 -> Phases 7–8)
 */
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  // 2023
  {
    id: 'legacy-linux-server',
    group: '2023',
    period: 'Mar 2023 – May 2024',
    title: 'Earlier Linux Home Server',
    organization: 'Self-Hosted',
    category: 'Systems',
    status: 'Legacy',
    summary:
      'My first home server running ZFS, SMB, RAID 0, Plex, and Nextcloud—the setup I built before moving to the current Dell Debian 13 box.',
    link: { label: 'Homelab', to: '/homelab' },
  },
  {
    id: 'brahmastra',
    group: '2023',
    period: 'Jun – Jul 2023',
    title: 'Drone Simulation Intern',
    organization: 'Brahmastra (Remote)',
    category: 'Systems',
    status: 'Completed',
    summary:
      'Ran flight-path simulations to look at battery life and payload speed across different conditions, then wrote up the UAV findings for the engineering team.',
  },

  // 2024
  {
    id: 'nmeis-assistant',
    group: '2024',
    period: 'Apr – Jun 2024',
    title: 'AI-Enabled School Chatbot (NMEIS Assistant)',
    organization: 'New Middle East International School',
    category: 'Builds',
    status: 'Private',
    summary:
      'Built a Python, Streamlit, and Gemini chatbot to answer school policy, admissions, and fee questions and help with scheduling and applications.',
    link: { label: 'Projects', to: '/projects' },
  },

  // 2025
  {
    id: 'portfolio-v1',
    group: '2025',
    period: 'Apr 2025',
    title: 'Personal Portfolio v1',
    organization: 'Personal Project',
    category: 'Builds',
    status: 'Archived',
    summary:
      'My original HTML, CSS, and JavaScript site on GitHub Pages with light and dark modes. Kept online as an archive.',
    link: {
      label: 'Portfolio_v1',
      to: 'https://unfounded3.github.io/Portfolio_v1/',
      external: true,
    },
  },
  {
    id: 'ultrasonic-hrm',
    group: '2025',
    period: 'May 2025',
    title: 'Ultrasonic Heart Rate Monitor',
    organization: 'Hardware Project',
    category: 'Builds',
    status: 'Completed',
    summary:
      'Wearable monitor built on an Arduino Mega with C++ noise-filtering code and an LED readout, checked against an Apple Watch Series 10.',
    link: { label: 'Projects', to: '/projects' },
  },
  {
    id: 'vt-bs-cs',
    group: '2025',
    period: 'Aug 2025 – Dec 2028',
    title: 'Virginia Tech — B.S. in Computer Science, Minor in Mathematics',
    organization: 'College of Engineering · Blacksburg, VA',
    category: 'Academic',
    status: 'Active',
    summary:
      'Studying computer science and mathematics (GPA 3.80 / 4.0) and building at VTHacks 13 and VTHacks 14.',
  },
  {
    id: 'reviewfinder-v2',
    group: '2025',
    period: 'Sep 2025 – Dec 2026',
    title: 'ReviewFinder (v2)',
    organization: 'VTHacks 13, rebuilt',
    category: 'Builds',
    status: 'Completed',
    summary:
      'Chrome extension and Express backend comparing nearby restaurants with SerpAPI Google Maps reviews and grounded Gemini JSON summaries.',
    link: { label: 'Projects', to: '/projects' },
  },

  // 2026
  {
    id: 'hokielens',
    group: '2026',
    period: 'Sep 2026',
    title: 'HokieLens',
    organization: 'VTHacks 14',
    category: 'Builds',
    status: 'Completed',
    summary:
      'Full-stack Virginia Tech course planner with walking-gap maps, GPA and commute checks, dark mode, Vitest, and Playwright tests.',
    link: { label: 'Projects', to: '/projects' },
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
      'Comparing keyword (BM25), semantic (MiniLM), and hybrid search for matching students with VT research listings. Presented at the VT Research Symposium (Dec 2026).',
    link: { label: 'Projects', to: '/projects' },
  },
  {
    id: 'dell-debian-homelab',
    group: '2026',
    period: '2026',
    title: 'Dell Debian 13 Home Server',
    organization: 'Private LAN (details redacted)',
    category: 'Systems',
    status: 'Active',
    summary:
      '2nd-gen i3, 8 GB RAM, 4 GB swap, BD PROCHOT unlocked, and Docker Compose V2 with proxy, public-web, and agents networks. Immich is paused for now.',
    link: { label: 'Homelab', to: '/homelab' },
  },
  {
    id: 'portfolio-v2',
    group: '2026',
    period: 'Dec 2026',
    title: 'Portfolio v2 Rebuild',
    organization: 'Personal Project',
    category: 'Builds',
    status: 'Active',
    summary:
      'Rebuilt this site in Vite, React, TypeScript, and Tailwind CSS v4 with smooth motion and a clean multi-page structure.',
    link: { label: 'Projects', to: '/projects' },
  },

  // Roadmap (strictly Phase 2 -> Phase 4 -> Expansion -> Phase 6 -> Phases 7–8)
  {
    id: 'phase-2-edge',
    group: 'Roadmap',
    period: 'Phase 2',
    title: 'Edge Proxy, Private Access & Backups',
    organization: 'Homelab · Next',
    category: 'Systems',
    status: 'Planned',
    summary:
      'Setting up Caddy as a reverse proxy, Tailscale for private access, and encrypted Restic + Rclone backups.',
    link: { label: 'Homelab', to: '/homelab' },
  },
  {
    id: 'phase-4-agent',
    group: 'Roadmap',
    period: 'Phase 4',
    title: 'Portfolio AI Assistant',
    organization: 'Portfolio v2 · Planned',
    category: 'Research',
    status: 'Planned',
    summary:
      'A FastAPI retrieval backend on my home server connected to a cloud language model API—no local LLM on the older i3.',
    link: { label: 'Projects', to: '/projects' },
  },
  {
    id: 'dual-pi-nodes',
    group: 'Roadmap',
    period: 'Expansion',
    title: 'Dual Raspberry Pi 2B Nodes',
    organization: 'Homelab · Planned',
    category: 'Systems',
    status: 'Planned',
    summary:
      'Adding two Raspberry Pi 2B boards as lightweight high-availability, monitoring, and backup companions.',
    link: { label: 'Homelab', to: '/homelab' },
  },
  {
    id: 'ops-portal',
    group: 'Roadmap',
    period: 'Phase 6',
    title: 'Operations Dashboard (ops.home.arpa)',
    organization: 'Homelab · Planned',
    category: 'Systems',
    status: 'Planned',
    summary:
      'An internal dashboard to check service uptime, container health, and maintenance status on my private network.',
    link: { label: 'Homelab', to: '/homelab' },
  },
  {
    id: 'project-endgame',
    group: 'Roadmap',
    period: 'Phases 7–8',
    title: 'Project Endgame (today.home.arpa)',
    organization: 'Homelab · Planned',
    category: 'Systems',
    status: 'Planned',
    summary:
      'A daily home dashboard at today.home.arpa, optional quality-of-life agents, and Home Assistant, Alexa, and ESP32 radar automation.',
    link: { label: 'Homelab', to: '/homelab' },
  },
];
