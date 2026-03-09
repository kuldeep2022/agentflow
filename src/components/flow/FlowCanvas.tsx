'use client';

import { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useFlowStore } from '@/lib/store';
import AgentNode from './AgentNode';

const nodeTypes = {
  agentNode: AgentNode,
};

function Flow() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useFlowStore();

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.2 }}
      defaultEdgeOptions={{
        animated: true,
        style: { stroke: '#6366f1', strokeWidth: 2 },
      }}
      proOptions={{ hideAttribution: true }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={24}
        size={1}
        color="#1e293b"
      />
      <Controls className="!bottom-4 !left-4" />
      <MiniMap
        nodeColor={(node) => {
          const data = node.data as { type: string };
          const colors: Record<string, string> = {
            planner: '#8b5cf6',
            researcher: '#06b6d4',
            coder: '#22c55e',
            critic: '#f59e0b',
            summarizer: '#ec4899',
          };
          return colors[data.type] ?? '#6366f1';
        }}
        className="!bottom-4 !right-4 !bg-slate-900 !border-slate-800"
      />
    </ReactFlow>
  );
}

export default function FlowCanvas() {
  return (
    <ReactFlowProvider>
      <div className="flex-1 relative">
        {/* Empty state */}
        <EmptyState />
        <Flow />
      </div>
    </ReactFlowProvider>
  );
}

function EmptyState() {
  const { nodes } = useFlowStore();
  if (nodes.length > 0) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
      <div className="text-center">
        <div className="text-5xl mb-4">🤖</div>
        <h3 className="text-lg font-semibold text-slate-300 mb-2">Start Building Your Pipeline</h3>
        <p className="text-sm text-slate-500 max-w-xs">
          Add agents from the left panel or load a template to get started.
          Connect agents by dragging from the output handle to input handle.
        </p>
      </div>
    </div>
  );
}
