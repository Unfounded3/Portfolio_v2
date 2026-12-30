# Projects — Sai Lalit

> Single source of truth grounded in the current resume and public GitHub READMEs (`Unfounded3`, `rohaktiwari/vthax14`, `VTURCS/IRDM`).

## Featured & Active Projects

### 1. VTURCS / IRDM — Research-Opportunity Matching
- **Role:** Undergraduate Researcher (VTURCS Team 1)
- **Date:** September 2026 – Present
- **Repo:** https://github.com/VTURCS/IRDM
- **Stack:** Python 3.13, PyTorch (`2.14.1` CPU), `all-MiniLM-L6-v2`, BM25, Flask, Docker, `pytest` (40 passed)
- **Summary:** Ranks Virginia Tech research listings for students using Keyword (BM25), Semantic (`all-MiniLM-L6-v2` cosine similarity), and Hybrid (`0.6 × keyword + 0.4 × semantic`) retrieval, evaluated against relevance grades and presented at the VT Research Symposium (Dec 2026).
- **Verified Benchmark Metrics (from `VTURCS/IRDM` README, `k=5`):**
  - `prototype` (8 listings × 4 profiles): BM25 nDCG@5 `0.7046` / P@5 `0.55` / R@5 `0.7417`; Semantic nDCG@5 `0.8846` / P@5 `0.65` / R@5 `0.8875`; Hybrid (0.6/0.4) nDCG@5 `0.8364` / P@5 `0.65` / R@5 `0.8875` (weight sweep peak at 0.4 KW: nDCG `0.9030`).
  - `vt_furf` (44 real VT 2026–27 First Year FURF listings × 25 synthetic profiles; 24 scorable): Keyword nDCG@5 `0.4852` / P@5 `0.3083` / R@5 `0.4608`; Semantic nDCG@5 `0.8079` / P@5 `0.4417` / R@5 `0.7192`; Hybrid (0.6/0.4) nDCG@5 `0.6228` / P@5 `0.3917` / R@5 `0.6326`.

### 2. HokieLens (VTHacks 14)
- **Date:** September 2026
- **Live Site:** https://hokielens.courses/
- **Final Repo:** https://github.com/rohaktiwari/vthax14 *(earlier hackathon copy at https://github.com/Unfounded3/VTHax14)*
- **Stack:** React 18, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router, FastAPI, Vitest, React Testing Library, MSW, Playwright
- **Highlights:**
  - Built a full-stack course-planning web app enabling Virginia Tech students to assemble schedules, visualize campus walking gaps, and evaluate expected GPA, commute warnings, and section-swap risks.
  - Implemented opt-in dark mode, accessibility improvements, unit/component tests (Vitest, React Testing Library, MSW), and Playwright end-to-end tests.

### 3. ReviewFinder (VTHacks 13 — Rebuilt v2)
- **Date:** September 2025 – December 2026
- **Repo:** https://github.com/Unfounded3/restaurant-summarizer *(original hackathon version tagged `v1-hackathon`)*
- **Stack:** JavaScript, Chrome Manifest V3, Node.js, Express, Gemini API (`@google/genai`), SerpAPI
- **Highlights:**
  - Rebuilt a Manifest V3 Chrome extension and Node/Express backend comparing nearby restaurants side-by-side using Google Maps reviews (SerpAPI) and structured Gemini JSON (`@google/genai`), merging factual metadata directly from SerpAPI to prevent hallucinations.
  - Added parallel review fetches (`Promise.allSettled`), 30-minute TTL caching, rate-limit/retry handling, safe DOM rendering (zero `innerHTML`), and a redesigned popup UI with mock preview modes.

### 4. Personal Portfolio v2 & AI Assistant
- **Date:** April 2025 – Present (v2 scaffolded December 2026)
- **Repo:** https://github.com/Unfounded3/Portfolio_v2
- **Stack:** Vite, React, TypeScript, Tailwind CSS v4 (static frontend targeting Cloudflare Pages / GitHub Pages, with optional Dell `public-web` Docker readiness later)
- **AI Assistant Status:** **Planned / Phase 4** — scoped as a **cloud LLM API + FastAPI RAG** service hosted on the Dell Debian 13 node (no local LLM inference on the 2nd-gen i3).
- **Note:** The previous `Portfolio_v1` navbar `ChatBot` link was a non-functional placeholder.

### 5. Ultrasonic Heart Rate Monitor
- **Date:** May 2025
- **Type:** Personal Hardware Project *(no public GitHub repository)*
- **Stack:** Arduino Mega, Ultrasonic Sensors, C++, Signal Filtering, LED Interface
- **Highlights:**
  - Built a wearable heart rate monitor using ultrasonic sensors and an Arduino Mega for real-time data capture, with C++ noise-filtering signal processing and an LED interface.
  - Validated measurement accuracy against an Apple Watch Series 10, demonstrating strong correlation and reliable readings.

### 6. AI-Enabled School Chatbot (NMEIS Assistant)
- **Date:** April 2024 – June 2024
- **Organization:** New Middle East International School
- **Repo Visibility:** Private repository (`nmeis-assistant`, not publicly linked)
- **Stack:** Python, Streamlit, Gemini API
- **Highlights:**
  - Built a conversational AI chatbot automating inquiries on school policies, faculty, and general institutional information.
  - Integrated institutional data to support appointment scheduling and student application workflows.

## Archived & Secondary Projects
- **Personal Portfolio v1 (`Portfolio_v1`):** https://github.com/Unfounded3/Portfolio_v1 — original HTML/CSS/JS GitHub Pages site preserved as archive (GitHub Pages URL may shift to `/Portfolio_v1/`).
- **Calculator:** https://github.com/Unfounded3/Calculator — beginner interactive HTML/CSS/JS calculator (public archive, April 2025).
