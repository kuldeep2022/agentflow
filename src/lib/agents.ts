import { AgentConfig, AgentType } from './types';

export const AGENT_CONFIGS: Record<AgentType, AgentConfig> = {
  planner: {
    type: 'planner',
    label: 'Planner',
    description: 'Breaks down complex tasks into structured action plans',
    color: '#8b5cf6',
    glowColor: 'rgba(139, 92, 246, 0.4)',
    icon: '🧭',
    systemPrompt: `You are a strategic planning agent. Your role is to analyze tasks and break them into clear, actionable steps.
Format your output as a numbered list of steps. Be specific, logical, and thorough.
Keep your response focused and well-structured.`,
    defaultPrompt: 'Break down this task into actionable steps: Build a real-time chat application',
  },
  researcher: {
    type: 'researcher',
    label: 'Researcher',
    description: 'Gathers information and synthesizes knowledge on any topic',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    icon: '🔬',
    systemPrompt: `You are a research agent. Your role is to gather, analyze, and synthesize information on given topics.
Provide comprehensive, well-organized research with key insights, facts, and relevant context.
Structure your findings clearly with headers and bullet points.`,
    defaultPrompt: 'Research the latest advancements in large language models',
  },
  coder: {
    type: 'coder',
    label: 'Coder',
    description: 'Writes clean, production-ready code for any requirement',
    color: '#22c55e',
    glowColor: 'rgba(34, 197, 94, 0.4)',
    icon: '⚡',
    systemPrompt: `You are a senior software engineer agent. Your role is to write clean, efficient, and well-documented code.
Always include brief comments explaining complex logic. Prefer modern best practices.
Respond with the code and a short explanation of key implementation decisions.`,
    defaultPrompt: 'Write a TypeScript function to implement a rate limiter using a sliding window algorithm',
  },
  critic: {
    type: 'critic',
    label: 'Critic',
    description: 'Reviews and improves outputs with constructive feedback',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    icon: '🎯',
    systemPrompt: `You are a critical review agent. Your role is to analyze outputs and provide constructive, actionable feedback.
Identify strengths, weaknesses, potential issues, and concrete improvement suggestions.
Be direct but constructive. Format: Strengths → Issues → Improvements.`,
    defaultPrompt: 'Review this code for bugs, performance issues, and best practices violations',
  },
  summarizer: {
    type: 'summarizer',
    label: 'Summarizer',
    description: 'Condenses complex information into clear, concise summaries',
    color: '#ec4899',
    glowColor: 'rgba(236, 72, 153, 0.4)',
    icon: '📋',
    systemPrompt: `You are a summarization agent. Your role is to distill complex information into clear, concise summaries.
Extract the most important points and present them in a scannable format.
Use bullet points for key takeaways and provide a one-sentence executive summary at the top.`,
    defaultPrompt: 'Summarize the key concepts of distributed systems and CAP theorem',
  },
};

export const FLOW_TEMPLATES = [
  {
    id: 'research-and-code',
    name: 'Research → Code → Review',
    description: 'Research a topic, generate code, then critique it',
    emoji: '🔬',
  },
  {
    id: 'plan-and-execute',
    name: 'Plan → Execute → Summarize',
    description: 'Plan a task, code the solution, then summarize findings',
    emoji: '🚀',
  },
  {
    id: 'full-pipeline',
    name: 'Full Agent Pipeline',
    description: 'Complete 5-agent orchestration workflow',
    emoji: '🌐',
  },
];
