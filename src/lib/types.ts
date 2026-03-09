export type AgentType = 'planner' | 'researcher' | 'coder' | 'critic' | 'summarizer';

export type AgentStatus = 'idle' | 'running' | 'done' | 'error';

export interface AgentNodeData extends Record<string, unknown> {
  id: string;
  type: AgentType;
  label: string;
  description: string;
  prompt?: string;
  status: AgentStatus;
  output?: string;
  error?: string;
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
}

export interface AgentConfig {
  type: AgentType;
  label: string;
  description: string;
  color: string;
  glowColor: string;
  icon: string;
  systemPrompt: string;
  defaultPrompt: string;
}

export interface ExecutionLog {
  agentId: string;
  agentLabel: string;
  status: AgentStatus;
  output: string;
  timestamp: number;
  tokensUsed?: number;
}

export interface FlowTemplate {
  id: string;
  name: string;
  description: string;
  nodes: AgentNodeData[];
  edges: FlowEdge[];
}
