import { AgentChat } from './components/AgentChat';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { HomelabStatus } from './components/HomelabStatus';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';

export function App() {
  return (
    <div className="bg-bg text-ink min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pb-20">
        <Hero />
        <Projects />
        <HomelabStatus />
        <AgentChat />
        <Contact />
      </main>
    </div>
  );
}

export default App;
