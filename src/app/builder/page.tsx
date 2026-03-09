import AgentPanel from '@/components/flow/AgentPanel';
import FlowCanvas from '@/components/flow/FlowCanvas';
import BuilderToolbar from '@/components/flow/BuilderToolbar';
import ExecutionPanel from '@/components/execution/ExecutionPanel';

export default function BuilderPage() {
  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 overflow-hidden">
      <BuilderToolbar />
      <div className="flex flex-1 overflow-hidden relative">
        <AgentPanel />
        <div className="flex-1 relative">
          <FlowCanvas />
          <ExecutionPanel />
        </div>
      </div>
    </div>
  );
}
