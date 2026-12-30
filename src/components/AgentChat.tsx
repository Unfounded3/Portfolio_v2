import { Bot } from 'lucide-react';

export function AgentChat() {
  return (
    <section id="assistant" className="border-subtle border-b py-14">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bot className="text-accent h-5 w-5" aria-hidden="true" />
          <h2 className="font-display text-ink text-2xl font-bold tracking-tight">
            Portfolio AI Assistant
          </h2>
        </div>
        <span className="border-accent bg-accent/15 text-ink rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium">
          Planned / Phase 4
        </span>
      </div>
      <p className="text-ink-muted mt-3 max-w-2xl text-sm leading-relaxed">
        Scoped as a cloud LLM API + FastAPI RAG service hosted on the Dell Debian 13 node
        (no local LLM inference on the 2nd-gen i3). Grounded frontend wiring follows in a
        dedicated feature branch.
      </p>
    </section>
  );
}
