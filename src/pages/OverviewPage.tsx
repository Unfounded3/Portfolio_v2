import { ParallaxHero } from '../components/ParallaxHero';
import { ParallaxTimeline } from '../components/ParallaxTimeline';
import { Reveal } from '../components/Reveal';
import type { Theme } from '../hooks/useTheme';

interface OverviewPageProps {
  theme: Theme;
}

export function OverviewPage({ theme }: OverviewPageProps) {
  return (
    <div>
      <ParallaxHero />

      {/* Plain-English tech stack bridge seamlessly continuing the foreground ridge */}
      <section
        id="stack-bridge"
        aria-label="Tools and technologies"
        className="w-full px-6 pt-16 pb-4 md:px-12 md:pt-20"
        style={{ backgroundColor: 'var(--bridge-bg)' }}
      >
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-ink-muted text-base leading-relaxed sm:text-lg">
            Most of what I build sits between{' '}
            <span className="text-ink font-medium">Python</span>,{' '}
            <span className="text-ink font-medium">TypeScript</span>, and{' '}
            <span className="text-ink font-medium">C++</span>. On the web side I usually
            reach for <span className="text-ink font-medium">React</span>,{' '}
            <span className="text-ink font-medium">FastAPI</span>, and{' '}
            <span className="text-ink font-medium">Node.js</span>, and for infrastructure
            and day-to-day testing I rely on{' '}
            <span className="text-ink font-medium">Docker</span> and{' '}
            <span className="text-ink font-medium">Linux</span>.
          </p>
        </Reveal>
      </section>

      <ParallaxTimeline theme={theme} />
    </div>
  );
}
