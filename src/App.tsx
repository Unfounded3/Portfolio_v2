import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AgentChatDrawer } from './components/AgentChatDrawer';
import { Navbar } from './components/Navbar';
import { FLUID_EASE } from './components/Reveal';
import { SmoothScroll } from './components/SmoothScroll';
import { useTheme } from './hooks/useTheme';
import { ContactPage } from './pages/ContactPage';
import { HomelabPage } from './pages/HomelabPage';
import { OverviewPage } from './pages/OverviewPage';
import { ProjectsPage } from './pages/ProjectsPage';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [assistantOpen, setAssistantOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="bg-bg text-ink flex min-h-screen flex-col">
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenAssistant={() => setAssistantOpen(true)}
          />

          <main
            className={
              isHome
                ? 'w-full flex-1'
                : 'mx-auto w-full max-w-[1440px] flex-1 px-6 pt-28 pb-20 md:px-12 lg:px-16'
            }
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: isHome ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: isHome ? 0 : -6 }}
                transition={{ duration: 0.28, ease: FLUID_EASE }}
              >
                <Routes location={location}>
                  <Route
                    path="/"
                    element={
                      <OverviewPage
                        theme={theme}
                        onOpenAssistant={() => setAssistantOpen(true)}
                      />
                    }
                  />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/homelab" element={<HomelabPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </main>

          <footer className="border-border bg-band/55 border-t">
            <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-6 py-10 md:flex-row md:items-end md:justify-between md:px-12 lg:px-16">
              <div>
                <p className="font-display text-ink text-lg font-bold tracking-tight">
                  Sai Lalit Chandra Kakumani
                </p>
                <p className="text-ink-muted mt-1 text-sm">
                  Virginia Tech · Blacksburg, VA
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <a
                  href="mailto:ksailalit@vt.edu"
                  className="text-accent-ink hover:text-accent-secondary underline underline-offset-4 transition-colors"
                >
                  ksailalit@vt.edu
                </a>
                <a
                  href="mailto:ksailalit@gmail.com"
                  className="text-accent-ink hover:text-accent-secondary underline underline-offset-4 transition-colors"
                >
                  ksailalit@gmail.com
                </a>
                <Link
                  to="/projects"
                  className="text-ink-muted hover:text-ink transition-colors"
                >
                  Projects
                </Link>
                <Link
                  to="/homelab"
                  className="text-ink-muted hover:text-ink transition-colors"
                >
                  Homelab
                </Link>
                <Link
                  to="/contact"
                  className="text-ink-muted hover:text-ink transition-colors"
                >
                  Contact
                </Link>
              </div>
            </div>
          </footer>

          <AgentChatDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
