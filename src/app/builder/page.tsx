'use client';

import { useState } from 'react';
import AgentPanel from '@/components/flow/AgentPanel';
import FlowCanvas from '@/components/flow/FlowCanvas';
import BuilderToolbar from '@/components/flow/BuilderToolbar';
import ExecutionPanel from '@/components/execution/ExecutionPanel';
import { PanelLeft, X } from 'lucide-react';

export default function BuilderPage() {
  const [showPanel, setShowPanel] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 overflow-hidden">
      <BuilderToolbar />
      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile toggle */}
        <button
          onClick={() => setShowPanel(!showPanel)}
          className="md:hidden absolute top-2 left-2 z-30 p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300"
        >
          {showPanel ? <X size={16} /> : <PanelLeft size={16} />}
        </button>

        {/* Sidebar - hidden on mobile unless toggled */}
        <div className={`${showPanel ? 'absolute inset-y-0 left-0 z-20' : 'hidden'} md:relative md:block`}>
          <AgentPanel />
        </div>

        <div className="flex-1 relative">
          <FlowCanvas />
          <ExecutionPanel />
        </div>
      </div>
    </div>
  );
}
