import { useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { AgentChatDrawer } from './components/AgentChatDrawer';
import { Navbar } from './components/Navbar';
import { useTheme } from './hooks/useTheme';
import { ContactPage } from './pages/ContactPage';
import { HomelabPage } from './pages/HomelabPage';
import { OverviewPage } from './pages/OverviewPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { TimelinePage } from './pages/TimelinePage';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <div className="bg-bg text-ink flex min-h-screen flex-col">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-8 sm:py-16">
        <Routes>
          <Route
            path="/"
            element={<OverviewPage onOpenAssistant={() => setAssistantOpen(true)} />}
          />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/homelab" element={<HomelabPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="border-border border-t">
        <div className="text-ink-muted mx-auto flex max-w-5xl flex-col gap-3 px-6 py-6 font-mono text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Sai Lalit Chandra Kakumani · Blacksburg, VA</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:ksailalit@vt.edu"
              className="hover:text-accent-ink transition-colors"
            >
              ksailalit@vt.edu
            </a>
            <Link to="/timeline" className="hover:text-accent-ink transition-colors">
              Timeline
            </Link>
            <Link to="/projects" className="hover:text-accent-ink transition-colors">
              Projects
            </Link>
            <Link to="/contact" className="hover:text-accent-ink transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>

      <AgentChatDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </div>
  );
}

export default App;
