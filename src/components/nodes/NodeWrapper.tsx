import { Handle, Position } from "@xyflow/react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface NodeWrapperProps {
  children: React.ReactNode;
  label: string;
  icon: LucideIcon;
  color: string;
  selected?: boolean;
}

const NodeWrapper = ({ children, label, icon: Icon, color, selected }: NodeWrapperProps) => {
  return (
    <div
      className={cn(
        "node-card min-w-[180px] transition-all",
        color,
        selected && "ring-2 ring-teal-dark"
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-navy !border-2 !border-card"
      />
      
      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-lg bg-card/60 flex items-center justify-center">
            <Icon className="w-4 h-4 text-navy" />
          </div>
          <span className="font-medium text-navy text-sm">{label}</span>
        </div>
        
        <div className="text-xs text-navy/70">
          {children}
        </div>
      </div>
      
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-teal-dark !border-2 !border-card"
      />
    </div>
  );
};

export default NodeWrapper;
