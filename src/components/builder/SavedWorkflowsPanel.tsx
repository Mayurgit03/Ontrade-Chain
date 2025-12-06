import { useState, useEffect } from "react";
import { X, Trash2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Workflow {
  id: string;
  name: string;
  nodes: any[];
  edges: any[];
  updatedAt: string;
  walletAddress?: string;
}

interface SavedWorkflowsPanelProps {
  onClose: () => void;
  onLoadWorkflow: (workflow: Workflow) => void;
}

const SavedWorkflowsPanel = ({ onClose, onLoadWorkflow }: SavedWorkflowsPanelProps) => {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);

  useEffect(() => {
    loadWorkflows();
  }, []);

  const loadWorkflows = () => {
    try {
      const savedWorkflows = JSON.parse(localStorage.getItem('workflows') || '{"workflows":[]}');
      setWorkflows(savedWorkflows.workflows || []);
    } catch (error) {
      console.error('Failed to load workflows:', error);
    }
  };

  const deleteWorkflow = (id: string) => {
    try {
      const savedWorkflows = JSON.parse(localStorage.getItem('workflows') || '{"workflows":[]}');
      savedWorkflows.workflows = savedWorkflows.workflows.filter((w: any) => w.id !== id);
      localStorage.setItem('workflows', JSON.stringify(savedWorkflows));
      loadWorkflows();
    } catch (error) {
      console.error('Failed to delete workflow:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-[#1e293b] rounded-lg w-[600px] max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h2 className="text-lg font-semibold text-white">Saved Workflows</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-white/60 hover:text-white">
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {workflows.length === 0 ? (
            <div className="text-center text-white/60 py-8">
              <p className="mb-2">No saved workflows yet</p>
              <p className="text-xs">Create a workflow and click Save to see it here</p>
            </div>
          ) : (
            workflows.map((workflow) => (
              <div
                key={workflow.id}
                className="bg-[#0f172a] rounded-lg p-4 hover:bg-[#0f172a]/80 cursor-pointer transition-colors border border-white/5 hover:border-[#46cf78]/30"
                onClick={() => {
                  onLoadWorkflow(workflow);
                  onClose();
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-white font-medium mb-1">{workflow.name}</h3>
                    <div className="flex items-center gap-4 mt-2 text-xs text-white/60">
                      <span className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-[#46cf78]"></div>
                        {workflow.nodes?.length || 0} nodes
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(workflow.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    {workflow.walletAddress && (
                      <div className="text-xs text-white/40 mt-1">
                        {workflow.walletAddress.slice(0, 6)}...{workflow.walletAddress.slice(-4)}
                      </div>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('Delete this workflow?')) {
                        deleteWorkflow(workflow.id);
                      }
                    }}
                    className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedWorkflowsPanel;
