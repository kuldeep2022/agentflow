'use client';

import { memo, useState } from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, ChevronUp, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { AGENT_CONFIGS } from '@/lib/agents';
import { AgentNodeData } from '@/lib/types';
import { useFlowStore } from '@/lib/store';
import { cn } from '@/lib/utils';

type AgentNodeType = Node<AgentNodeData>;

function AgentNode({ id, data, selected }: NodeProps<AgentNodeType>) {
  const [expanded, setExpanded] = useState(false);
  const { removeNode, updateNodeData } = useFlowStore();
  const config = AGENT_CONFIGS[data.type];

  const statusIcon = {
    idle: null,
    running: <Loader size={14} className="animate-spin text-indigo-400" />,
    done: <CheckCircle size={14} className="text-green-400" />,
    error: <AlertCircle size={14} className="text-red-400" />,
  }[data.status];

  const statusBorderColor = {
    idle: 'border-slate-700',
    running: 'border-indigo-500',
    done: 'border-green-500',
    error: 'border-red-500',
  }[data.status];

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        'relative w-64 rounded-xl border bg-slate-900/90 backdrop-blur-sm shadow-xl',
        statusBorderColor,
        selected && 'ring-2 ring-indigo-500/50',
        data.status === 'running' && 'pulse-active'
      )}
      style={{
        boxShadow: data.status === 'running'
          ? `0 0 20px ${config.glowColor}`
          : data.status === 'done'
          ? '0 0 15px rgba(34, 197, 94, 0.2)'
          : 'none',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-2 p-3 rounded-t-xl cursor-pointer"
        style={{ background: `${config.color}15` }}
      >
        <span className="text-xl">{config.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold text-white truncate">{config.label}</span>
            {statusIcon}
          </div>
          <p className="text-xs text-slate-400 truncate">{config.description}</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 rounded hover:bg-white/10 transition-colors text-slate-400"
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); removeNode(id); }}
            className="p-1 rounded hover:bg-red-500/20 transition-colors text-slate-400 hover:text-red-400"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Prompt input */}
      <div className="px-3 py-2">
        <textarea
          value={data.prompt ?? config.defaultPrompt}
          onChange={(e) => updateNodeData(id, { prompt: e.target.value })}
          className="w-full text-xs bg-slate-800/60 border border-slate-700 rounded-lg p-2 text-slate-200 placeholder-slate-500 resize-none focus:outline-none focus:border-indigo-500 transition-colors"
          rows={2}
          placeholder={config.defaultPrompt}
          onClick={(e) => e.stopPropagation()}
        />
      </div>

      {/* Output preview */}
      <AnimatePresence>
        {expanded && data.output && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3">
              <div className="text-xs text-slate-400 mb-1 flex items-center gap-1">
                <span>Output</span>
                {data.status === 'running' && <span className="cursor-blink" />}
              </div>
              <div className="bg-slate-800/60 rounded-lg p-2 max-h-32 overflow-y-auto">
                <p className={cn(
                  "text-xs text-slate-300 whitespace-pre-wrap",
                  data.status === 'running' && 'cursor-blink'
                )}>
                  {data.output}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status bar */}
      {data.status !== 'idle' && (
        <div
          className="px-3 pb-2"
        >
          <div className={cn(
            "text-xs px-2 py-1 rounded-full inline-flex items-center gap-1",
            data.status === 'running' && 'bg-indigo-500/20 text-indigo-300',
            data.status === 'done' && 'bg-green-500/20 text-green-300',
            data.status === 'error' && 'bg-red-500/20 text-red-300',
          )}>
            {statusIcon}
            {data.status === 'running' ? 'Processing...' : data.status === 'done' ? 'Complete' : data.error ?? 'Error'}
          </div>
        </div>
      )}

      {/* Accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl"
        style={{ background: config.color }}
      />

      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3"
        style={{ background: config.color }}
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3"
        style={{ background: config.color }}
      />
    </motion.div>
  );
}

export default memo(AgentNode);
