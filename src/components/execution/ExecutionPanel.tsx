'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal, CheckCircle, Loader, AlertCircle, Clock } from 'lucide-react';
import { useFlowStore } from '@/lib/store';
import { AGENT_CONFIGS } from '@/lib/agents';
import { AgentStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

const statusIcon = (status: AgentStatus) => ({
  idle: <Clock size={12} className="text-slate-500" />,
  running: <Loader size={12} className="animate-spin text-indigo-400" />,
  done: <CheckCircle size={12} className="text-green-400" />,
  error: <AlertCircle size={12} className="text-red-400" />,
}[status]);

export default function ExecutionPanel() {
  const { logs, showLogs, setShowLogs, clearLogs, isExecuting } = useFlowStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <AnimatePresence>
      {showLogs && (
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="absolute bottom-0 left-0 right-0 h-72 bg-slate-950/95 backdrop-blur-sm border-t border-slate-800 flex flex-col z-20"
        >
          {/* Panel header */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Terminal size={14} className="text-indigo-400" />
              <span className="text-sm font-semibold text-white">Execution Logs</span>
              {isExecuting && (
                <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Loader size={10} className="animate-spin" />
                  Running
                </span>
              )}
              {!isExecuting && logs.length > 0 && (
                <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full">
                  Complete
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {logs.length > 0 && (
                <button
                  onClick={clearLogs}
                  className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setShowLogs(false)}
                className="p-1 rounded hover:bg-slate-800 transition-colors text-slate-400"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Logs */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 font-mono">
            {logs.length === 0 ? (
              <p className="text-xs text-slate-600 text-center pt-4">No logs yet. Run the pipeline to see agent outputs.</p>
            ) : (
              logs.map((log, i) => {
                const config = AGENT_CONFIGS[log.agentLabel.toLowerCase() as keyof typeof AGENT_CONFIGS]
                  ?? Object.values(AGENT_CONFIGS).find(c => c.label === log.agentLabel);
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xs"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {statusIcon(log.status)}
                      <span className="font-semibold" style={{ color: config?.color ?? '#6366f1' }}>
                        {log.agentLabel}
                      </span>
                      <span className="text-slate-600">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    {log.output && (
                      <div className={cn(
                        "ml-4 pl-3 border-l-2 text-slate-300 whitespace-pre-wrap",
                        log.status === 'running' ? 'border-indigo-600 cursor-blink' : 'border-slate-700'
                      )}>
                        {log.output}
                      </div>
                    )}
                  </motion.div>
                );
              })
            )}
            <div ref={bottomRef} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
