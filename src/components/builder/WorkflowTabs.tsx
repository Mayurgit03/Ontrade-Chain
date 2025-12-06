import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Workflow {
  id: string;
  name: string;
}

interface WorkflowTabsProps {
  workflows: Workflow[];
  activeWorkflow: string;
  setActiveWorkflow: (id: string) => void;
  addWorkflow: () => void;
}

const WorkflowTabs = ({
  workflows,
  activeWorkflow,
  setActiveWorkflow,
  addWorkflow,
}: WorkflowTabsProps) => {
  return (
    <div className="h-10 bg-[#1e293b] border-b border-white/10 flex items-center px-2 gap-1">
      {workflows.map((workflow) => (
        <button
          key={workflow.id}
          onClick={() => setActiveWorkflow(workflow.id)}
          className={cn(
            "h-8 px-4 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
            activeWorkflow === workflow.id
              ? "bg-[#46cf78] text-white"
              : "text-white/60 hover:text-white hover:bg-white/10"
          )}
        >
          {workflow.name}
          {workflows.length > 1 && (
            <X className="w-3 h-3 opacity-60 hover:opacity-100" />
          )}
        </button>
      ))}
      
      <Button
        variant="ghost"
        size="icon"
        className="w-8 h-8 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
        onClick={addWorkflow}
      >
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default WorkflowTabs;
