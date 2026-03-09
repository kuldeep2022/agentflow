'use client';

import { motion } from 'framer-motion';
import { AGENT_CONFIGS, FLOW_TEMPLATES } from '@/lib/agents';
import { AgentType, AgentNodeData } from '@/lib/types';
import { useFlowStore } from '@/lib/store';
import { generateId } from '@/lib/utils';
import { Node } from '@xyflow/react';
import { Layers, Zap } from 'lucide-react';

const TEMPLATE_NODES: Record<string, { nodes: Partial<AgentNodeData & { x: number; y: number }>[] }> = {
  'research-and-code': {
    nodes: [
      { type: 'researcher', x: 100, y: 200 },
      { type: 'coder', x: 450, y: 200 },
      { type: 'critic', x: 800, y: 200 },
    ],
  },
  'plan-and-execute': {
    nodes: [
      { type: 'planner', x: 100, y: 200 },
      { type: 'coder', x: 450, y: 200 },
      { type: 'summarizer', x: 800, y: 200 },
    ],
  },
  'full-pipeline': {
    nodes: [
      { type: 'planner', x: 100, y: 200 },
      { type: 'researcher', x: 380, y: 80 },
      { type: 'coder', x: 380, y: 320 },
      { type: 'critic', x: 660, y: 200 },
      { type: 'summarizer', x: 940, y: 200 },
    ],
  },
};

export default function AgentPanel() {
  const { addNode, setNodes, setEdges, nodes } = useFlowStore();

  const addAgent = (type: AgentType) => {
    const config = AGENT_CONFIGS[type];
    const id = generateId();
    const offset = nodes.length * 20;
    const node: Node<AgentNodeData> = {
      id,
      type: 'agentNode',
      position: { x: 200 + offset, y: 150 + offset },
      data: {
        id,
        type,
        label: config.label,
        description: config.description,
        prompt: config.defaultPrompt,
        status: 'idle',
      },
    };
    addNode(node);
  };

  const loadTemplate = (templateId: string) => {
    const template = TEMPLATE_NODES[templateId];
    if (!template) return;

    const newNodes: Node<AgentNodeData>[] = template.nodes.map((n, i) => {
      const id = generateId();
      const config = AGENT_CONFIGS[n.type as AgentType];
      return {
        id,
        type: 'agentNode',
        position: { x: n.x ?? i * 300 + 100, y: n.y ?? 200 },
        data: {
          id,
          type: n.type as AgentType,
          label: config.label,
          description: config.description,
          prompt: config.defaultPrompt,
          status: 'idle',
        },
      };
    });

    // Auto-connect sequentially for linear templates
    const newEdges = newNodes.slice(0, -1).map((node, i) => ({
      id: `e-${node.id}-${newNodes[i + 1].id}`,
      source: node.id,
      target: newNodes[i + 1].id,
      animated: true,
    }));

    // For full-pipeline: planner → researcher, planner → coder, researcher → critic, coder → critic, critic → summarizer
    if (templateId === 'full-pipeline' && newNodes.length === 5) {
      const [planner, researcher, coder, critic, summarizer] = newNodes;
      setEdges([
        { id: `e1`, source: planner.id, target: researcher.id, animated: true },
        { id: `e2`, source: planner.id, target: coder.id, animated: true },
        { id: `e3`, source: researcher.id, target: critic.id, animated: true },
        { id: `e4`, source: coder.id, target: critic.id, animated: true },
        { id: `e5`, source: critic.id, target: summarizer.id, animated: true },
      ]);
    } else {
      setEdges(newEdges);
    }

    setNodes(newNodes);
  };

  return (
    <div className="w-64 bg-slate-900/50 border-r border-slate-800 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center gap-2 mb-1">
          <Zap size={16} className="text-indigo-400" />
          <h2 className="text-sm font-semibold text-white">Agent Library</h2>
        </div>
        <p className="text-xs text-slate-500">Drag agents onto the canvas or click to add</p>
      </div>

      {/* Agent types */}
      <div className="p-3 flex-1 overflow-y-auto">
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-medium">Agents</p>
        <div className="space-y-2">
          {Object.values(AGENT_CONFIGS).map((config) => (
            <motion.button
              key={config.type}
              whileHover={{ scale: 1.02, x: 2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => addAgent(config.type)}
              className="w-full text-left p-3 rounded-xl border border-slate-800 bg-slate-800/40 hover:bg-slate-800/80 hover:border-slate-700 transition-all group"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{config.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-white group-hover:text-indigo-300 transition-colors">
                    {config.label}
                  </p>
                  <p className="text-xs text-slate-500 leading-tight">{config.description}</p>
                </div>
              </div>
              <div
                className="mt-2 h-0.5 rounded-full opacity-60"
                style={{ background: config.color }}
              />
            </motion.button>
          ))}
        </div>

        {/* Templates */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-2">
            <Layers size={12} className="text-slate-500" />
            <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Templates</p>
          </div>
          <div className="space-y-2">
            {FLOW_TEMPLATES.map((template) => (
              <motion.button
                key={template.id}
                whileHover={{ scale: 1.02, x: 2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => loadTemplate(template.id)}
                className="w-full text-left p-3 rounded-xl border border-indigo-900/50 bg-indigo-900/10 hover:bg-indigo-900/20 hover:border-indigo-700/50 transition-all"
              >
                <div className="flex items-center gap-2">
                  <span>{template.emoji}</span>
                  <div>
                    <p className="text-xs font-semibold text-indigo-300">{template.name}</p>
                    <p className="text-xs text-slate-500 leading-tight">{template.description}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
