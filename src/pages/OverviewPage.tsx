import { ParallaxHero } from '../components/ParallaxHero';
import { ParallaxTimeline } from '../components/ParallaxTimeline';
import type { Theme } from '../hooks/useTheme';

interface OverviewPageProps {
  theme: Theme;
  onOpenAssistant: () => void;
}

export function OverviewPage({ theme, onOpenAssistant }: OverviewPageProps) {
  return (
    <div>
      <ParallaxHero onOpenAssistant={onOpenAssistant} />
      <ParallaxTimeline theme={theme} />
    </div>
  );
}
