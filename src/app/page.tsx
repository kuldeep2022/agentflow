import Link from 'next/link';

const AGENT_CARDS = [
  { icon: '🧭', label: 'Planner', color: '#8b5cf6', desc: 'Breaks complex goals into structured action plans' },
  { icon: '🔬', label: 'Researcher', color: '#06b6d4', desc: 'Synthesizes knowledge and gathers insights' },
  { icon: '⚡', label: 'Coder', color: '#22c55e', desc: 'Writes production-ready code for any task' },
  { icon: '🎯', label: 'Critic', color: '#f59e0b', desc: 'Reviews outputs and surfaces improvements' },
  { icon: '📋', label: 'Summarizer', color: '#ec4899', desc: 'Distills results into clear takeaways' },
];

const FEATURES = [
  {
    icon: '🔀',
    title: 'Visual Pipeline Builder',
    desc: 'Drag, drop, and connect AI agents visually. Build complex orchestration workflows without writing a single line of code.',
  },
  {
    icon: '⚡',
    title: 'Real-time Streaming',
    desc: 'Watch agents think and respond in real-time. Live streaming output with context passing between connected agents.',
  },
  {
    icon: '🔗',
    title: 'Context Propagation',
    desc: 'Each agent receives outputs from its upstream connections, enabling multi-step reasoning and collaborative intelligence.',
  },
  {
    icon: '🚀',
    title: 'Parallel Execution',
    desc: 'Independent agents run concurrently. Topological sorting ensures optimal execution order across your entire pipeline.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] rounded-full bg-cyan-600/5 blur-[100px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-slate-800/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-sm font-bold">
            AF
          </div>
          <span className="font-bold text-lg">AgentFlow</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-6">
          <a href="#features" className="hidden sm:block text-sm text-slate-400 hover:text-white transition-colors">Features</a>
          <a href="#agents" className="hidden sm:block text-sm text-slate-400 hover:text-white transition-colors">Agents</a>
          <Link
            href="/builder"
            className="text-xs sm:text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Open Builder →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-600/10 border border-indigo-600/20 rounded-full px-4 py-1.5 text-xs text-indigo-300 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Powered by Claude AI — Built with Next.js
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
          Orchestrate{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            AI Agents
          </span>
          <br />
          Visually
        </h1>

        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Build, connect, and execute multi-agent AI pipelines with a drag-and-drop interface.
          Watch agents collaborate in real-time to solve complex problems.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link
            href="/builder"
            className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
          >
            Launch Builder
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          <a
            href="#features"
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-8 py-3.5 rounded-xl font-medium text-sm transition-all border border-slate-700 hover:border-slate-600"
          >
            See how it works
          </a>
        </div>

        {/* Pipeline preview */}
        <div className="mt-20 relative">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-xs text-slate-500 font-mono">agentflow / pipeline-demo</span>
            </div>

            {/* Mock pipeline */}
            <div className="flex items-center justify-center gap-0 flex-wrap">
              {[
                { icon: '🧭', label: 'Planner', color: '#8b5cf6' },
                { icon: '🔬', label: 'Researcher', color: '#06b6d4' },
                { icon: '⚡', label: 'Coder', color: '#22c55e' },
                { icon: '🎯', label: 'Critic', color: '#f59e0b' },
                { icon: '📋', label: 'Summarizer', color: '#ec4899' },
              ].map((agent, i) => (
                <div key={agent.label} className="flex items-center">
                  <div
                    className="rounded-xl border p-3 text-center min-w-[90px]"
                    style={{ borderColor: `${agent.color}40`, background: `${agent.color}10` }}
                  >
                    <div className="text-2xl mb-1">{agent.icon}</div>
                    <div className="text-xs font-semibold text-white">{agent.label}</div>
                    <div className="mt-1.5 h-0.5 rounded-full" style={{ background: agent.color }} />
                  </div>
                  {i < 4 && (
                    <div className="flex items-center mx-1">
                      <div className="h-0.5 w-8 bg-indigo-600/40" />
                      <div className="text-indigo-400 text-xs">›</div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 bg-slate-950/80 rounded-xl p-3 font-mono text-left">
              <div className="flex items-center gap-2 text-xs mb-2">
                <span className="text-slate-600">$</span>
                <span className="text-indigo-400">pipeline.run()</span>
              </div>
              <div className="space-y-1 text-xs">
                <div><span className="text-green-400">✓</span> <span className="text-slate-400">Planner</span> <span className="text-slate-600">→ decomposed task into 5 steps</span></div>
                <div><span className="text-green-400">✓</span> <span className="text-slate-400">Researcher</span> <span className="text-slate-600">→ synthesized 12 sources</span></div>
                <div><span className="text-indigo-400 animate-pulse">◉</span> <span className="text-slate-400">Coder</span> <span className="text-slate-600">→ generating implementation...</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to build AI workflows</h2>
          <p className="text-slate-400 max-w-xl mx-auto">A complete visual platform for orchestrating AI agents, with real-time streaming and intelligent context passing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 hover:bg-slate-900/50 transition-all group"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-indigo-300 transition-colors">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Agents */}
      <section id="agents" className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">5 Specialized AI Agents</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Each agent has a unique role and system prompt, optimized for its specific function in the pipeline.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AGENT_CARDS.map((agent) => (
            <div
              key={agent.label}
              className="p-5 rounded-2xl border bg-slate-900/30 hover:bg-slate-900/50 transition-all group cursor-default"
              style={{ borderColor: `${agent.color}30` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `${agent.color}15`, border: `1px solid ${agent.color}30` }}
                >
                  {agent.icon}
                </div>
                <span className="font-semibold text-white">{agent.label}</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{agent.desc}</p>
              <div className="mt-4 h-0.5 rounded-full" style={{ background: `${agent.color}40` }} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/20 border border-indigo-800/30 rounded-3xl p-12">
          <h2 className="text-4xl font-black mb-4">Ready to orchestrate?</h2>
          <p className="text-slate-400 mb-8">Build your first multi-agent pipeline in seconds. No setup required.</p>
          <Link
            href="/builder"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-xl font-bold text-sm transition-all shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5"
          >
            Open Builder
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 px-6 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold">AF</div>
          <span className="font-semibold text-white">AgentFlow</span>
        </div>
        <p className="text-xs text-slate-600">Built with Next.js, React Flow & Claude API · Portfolio project by Kuldeep Dave</p>
      </footer>
    </div>
  );
}
