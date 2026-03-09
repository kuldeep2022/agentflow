import { create } from 'zustand';
import { Node, Edge, addEdge, Connection, applyNodeChanges, applyEdgeChanges, NodeChange, EdgeChange } from '@xyflow/react';
import { AgentNodeData, AgentStatus, ExecutionLog } from './types';

interface FlowStore {
  nodes: Node<AgentNodeData>[];
  edges: Edge[];
  isExecuting: boolean;
  logs: ExecutionLog[];
  showLogs: boolean;

  setNodes: (nodes: Node<AgentNodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  addNode: (node: Node<AgentNodeData>) => void;
  removeNode: (id: string) => void;
  updateNodeData: (id: string, data: Partial<AgentNodeData>) => void;
  updateNodeStatus: (id: string, status: AgentStatus, output?: string, error?: string) => void;

  setIsExecuting: (v: boolean) => void;
  addLog: (log: ExecutionLog) => void;
  clearLogs: () => void;
  setShowLogs: (v: boolean) => void;
  resetAll: () => void;
}

export const useFlowStore = create<FlowStore>((set, get) => ({
  nodes: [],
  edges: [],
  isExecuting: false,
  logs: [],
  showLogs: false,

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes) =>
    set({ nodes: applyNodeChanges(changes, get().nodes) as Node<AgentNodeData>[] }),

  onEdgesChange: (changes) =>
    set({ edges: applyEdgeChanges(changes, get().edges) }),

  onConnect: (connection) =>
    set({ edges: addEdge({ ...connection, animated: true }, get().edges) }),

  addNode: (node) => set({ nodes: [...get().nodes, node] }),

  removeNode: (id) =>
    set({
      nodes: get().nodes.filter((n) => n.id !== id),
      edges: get().edges.filter((e) => e.source !== id && e.target !== id),
    }),

  updateNodeData: (id, data) =>
    set({
      nodes: get().nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...data } } : n
      ),
    }),

  updateNodeStatus: (id, status, output, error) =>
    set({
      nodes: get().nodes.map((n) =>
        n.id === id
          ? { ...n, data: { ...n.data, status, output: output ?? n.data.output, error: error ?? n.data.error } }
          : n
      ),
    }),

  setIsExecuting: (v) => set({ isExecuting: v }),

  addLog: (log) => set({ logs: [...get().logs, log] }),

  clearLogs: () => set({ logs: [] }),

  setShowLogs: (v) => set({ showLogs: v }),

  resetAll: () =>
    set({
      nodes: get().nodes.map((n) => ({
        ...n,
        data: { ...n.data, status: 'idle', output: undefined, error: undefined },
      })),
      logs: [],
      isExecuting: false,
    }),
}));
