'use client';

import { motion } from 'framer-motion';
import { Play, RotateCcw, Terminal, Zap, Trash2, AlertCircle } from 'lucide-react';
import { useFlowStore } from '@/lib/store';
import { AgentNodeData, ExecutionLog } from '@/lib/types';
import { AGENT_CONFIGS } from '@/lib/agents';
import { Node, Edge } from '@xyflow/react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

// Topological sort to determine execution order
function topoSort(nodes: Node<AgentNodeData>[], edges: Edge[]): Node<AgentNodeData>[][] {
  const inDegree = new Map<string, number>();
  const adj = new Map<string, string[]>();

  nodes.forEach((n) => { inDegree.set(n.id, 0); adj.set(n.id, []); });
  edges.forEach((e) => {
    adj.get(e.source)?.push(e.target);
    inDegree.set(e.target, (inDegree.get(e.target) ?? 0) + 1);
  });

  const levels: Node<AgentNodeData>[][] = [];
  let queue = nodes.filter((n) => (inDegree.get(n.id) ?? 0) === 0);

  while (queue.length > 0) {
    levels.push(queue);
    const nextQueue: Node<AgentNodeData>[] = [];
    queue.forEach((node) => {
      adj.get(node.id)?.forEach((targetId) => {
        inDegree.set(targetId, (inDegree.get(targetId) ?? 1) - 1);
        if (inDegree.get(targetId) === 0) {
          const targetNode = nodes.find((n) => n.id === targetId);
          if (targetNode) nextQueue.push(targetNode);
        }
      });
    });
    queue = nextQueue;
  }

  return levels;
}

export default function BuilderToolbar() {
  const { nodes, edges, isExecuting, setIsExecuting, updateNodeStatus, addLog, clearLogs, setShowLogs, resetAll } = useFlowStore();
  const [error, setError] = useState<string | null>(null);

  const hasNodes = nodes.length > 0;

  const runPipeline = async () => {
    if (isExecuting || !hasNodes) return;
    setError(null);
    resetAll();
    clearLogs();
    setShowLogs(true);
    setIsExecuting(true);

    const levels = topoSort(nodes, edges);
    const outputMap = new Map<string, string>(); // nodeId → output

    try {
      for (const level of levels) {
        // Execute all nodes in this level in parallel
        await Promise.all(
          level.map(async (node) => {
            const config = AGENT_CONFIGS[node.data.type];
            const prompt = node.data.prompt ?? config.defaultPrompt;

            // Build context from upstream nodes
            const upstreamIds = edges.filter((e) => e.target === node.id).map((e) => e.source);
            const context = upstreamIds
              .map((id) => {
                const upNode = nodes.find((n) => n.id === id);
                const out = outputMap.get(id);
                return out ? `[${upNode?.data.label ?? id} Output]:\n${out}` : null;
              })
              .filter(Boolean)
              .join('\n\n');

            updateNodeStatus(node.id, 'running');

            const log: ExecutionLog = {
              agentId: node.id,
              agentLabel: config.label,
              status: 'running',
              output: '',
              timestamp: Date.now(),
            };
            addLog(log);

            let fullOutput = '';

            try {
              const response = await fetch('/api/execute', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  agentType: node.data.type,
                  prompt,
                  context: context || undefined,
                }),
              });

              if (!response.ok) throw new Error(`HTTP ${response.status}`);

              const reader = response.body?.getReader();
              const decoder = new TextDecoder();

              while (reader) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                const lines = chunk.split('\n').filter((l) => l.startsWith('data: '));

                for (const line of lines) {
                  const data = JSON.parse(line.slice(6));
                  if (data.error) throw new Error(data.error);
                  if (data.text) {
                    fullOutput += data.text;
                    updateNodeStatus(node.id, 'running', fullOutput);
                  }
                  if (data.done) break;
                }
              }

              outputMap.set(node.id, fullOutput);
              updateNodeStatus(node.id, 'done', fullOutput);
              addLog({ agentId: node.id, agentLabel: config.label, status: 'done', output: fullOutput, timestamp: Date.now() });
            } catch (err) {
              const msg = err instanceof Error ? err.message : 'Unknown error';
              updateNodeStatus(node.id, 'error', undefined, msg);
              addLog({ agentId: node.id, agentLabel: config.label, status: 'error', output: msg, timestamp: Date.now() });
            }
          })
        );
      }
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="h-14 border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm flex items-center justify-between px-4">
      {/* Left: branding */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
          <Zap size={14} className="text-indigo-400" />
        </div>
        <span className="font-semibold text-white text-sm">AgentFlow</span>
        <span className="text-slate-600 text-sm">/</span>
        <span className="text-slate-400 text-sm">Builder</span>
        {nodes.length > 0 && (
          <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full ml-1">
            {nodes.length} agent{nodes.length !== 1 ? 's' : ''} · {edges.length} connection{edges.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Center: error */}
      {error && (
        <div className="flex items-center gap-1 text-xs text-red-400">
          <AlertCircle size={12} />
          {error}
        </div>
      )}

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => { setShowLogs(true); }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all border border-slate-700"
        >
          <Terminal size={13} />
          Logs
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={resetAll}
          disabled={isExecuting || !hasNodes}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all border border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <RotateCcw size={13} />
          Reset
        </motion.button>

        <motion.button
          whileHover={{ scale: hasNodes && !isExecuting ? 1.02 : 1 }}
          whileTap={{ scale: hasNodes && !isExecuting ? 0.98 : 1 }}
          onClick={runPipeline}
          disabled={isExecuting || !hasNodes}
          className={cn(
            "flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all",
            hasNodes && !isExecuting
              ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/25"
              : "bg-slate-800 text-slate-500 cursor-not-allowed",
            isExecuting && "bg-indigo-900/50 text-indigo-300"
          )}
        >
          {isExecuting ? (
            <>
              <span className="w-3 h-3 rounded-full border-2 border-indigo-300 border-t-transparent animate-spin" />
              Running...
            </>
          ) : (
            <>
              <Play size={13} />
              Run Pipeline
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
