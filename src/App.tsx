import { AgentChat } from './components/AgentChat';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { HomelabStatus } from './components/HomelabStatus';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';

export function App() {
  return (
    <div className="bg-bg text-ink relative min-h-screen overflow-x-clip">
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none fixed inset-x-0 top-0 h-[38rem]"
      />
      <div className="relative z-10">
        <Navbar />
        <main className="mx-auto max-w-5xl px-6 pb-20 sm:px-8">
          <Hero />
          <Projects />
          <HomelabStatus />
          <AgentChat />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
