# AgentFlow — Visual Multi-Agent AI Orchestrator

> Build, connect, and execute multi-agent AI pipelines with a drag-and-drop interface. Watch agents collaborate in real-time to solve complex problems.

![AgentFlow](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Claude AI](https://img.shields.io/badge/Claude-Haiku-orange?style=flat-square)
![React Flow](https://img.shields.io/badge/React_Flow-12-purple?style=flat-square)

## What it does

AgentFlow is a visual platform for orchestrating AI agents. Users drag, drop, and connect specialized AI agents onto a canvas to build multi-step reasoning pipelines. When executed, agents run in topological order — with each agent receiving context from its upstream connections — enabling collaborative intelligence for complex tasks.

## Features

- **Visual Pipeline Builder** — Drag-and-drop canvas powered by React Flow. Connect agents by drawing edges between nodes.
- **5 Specialized AI Agents** — Each with a unique system prompt and role:
  - 🧭 **Planner** — Breaks complex tasks into structured action plans
  - 🔬 **Researcher** — Synthesizes knowledge and gathers insights
  - ⚡ **Coder** — Writes clean, production-ready code
  - 🎯 **Critic** — Reviews outputs and surfaces improvements
  - 📋 **Summarizer** — Distills results into clear takeaways
- **Real-time Streaming** — Watch agents respond live via Server-Sent Events with Claude's streaming API
- **Context Propagation** — Upstream agent outputs are automatically passed as context to downstream agents
- **Parallel Execution** — Independent agents (same topological level) run concurrently
- **Topological Sort** — Execution order is automatically determined from your graph structure
- **3 Pipeline Templates** — Load pre-built workflows instantly
- **Live Execution Logs** — Slide-up terminal panel with color-coded agent logs

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Graph | @xyflow/react (React Flow) |
| AI | Anthropic Claude API (claude-haiku-4-5) |
| Animations | Framer Motion |
| State | Zustand |
| Icons | Lucide React |
| Runtime | Edge Runtime (Streaming) |

## Getting Started

```bash
# Clone the repo
git clone https://github.com/kuldeep2022/agentflow.git
cd agentflow

# Install dependencies
npm install

# Add your Anthropic API key
echo "ANTHROPIC_API_KEY=your_key_here" > .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Usage

1. **Add agents** from the left sidebar, or load a template
2. **Connect agents** by dragging from the right handle of one node to the left handle of another
3. **Customize prompts** by editing the text area in each agent node
4. **Click "Run Pipeline"** to execute — watch agents stream their responses live
5. **Open Logs** to see the full execution terminal

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | Yes | Your Anthropic API key from [console.anthropic.com](https://console.anthropic.com) |

## Architecture

```
User builds DAG → Topological sort → Execute levels in parallel
                                           ↓
                              Each agent calls /api/execute
                                           ↓
                              Edge runtime streams Claude response
                                           ↓
                              Output stored → passed to downstream agents
```

## Live Demo

[agentflow.vercel.app](https://agentflow.vercel.app) *(deploy to see your URL)*

---

Built by [Kuldeep Dave](https://portfolio-v2-kuldeep.vercel.app) — Software Engineer 2 @ Meta
