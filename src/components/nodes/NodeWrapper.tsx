import { Handle, Position } from "@xyflow/react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface NodeWrapperProps {
  children: React.ReactNode;
  label: string;
  icon: LucideIcon;
  color: string;
  selected?: boolean;
  shape?: "rectangle" | "circle" | "diamond" | "square" | "oval" | "parallelogram" | "bubble";
}

const NodeWrapper = ({ children, label, icon: Icon, color, selected, shape = "rectangle" }: NodeWrapperProps) => {
  const isCircle = shape === "circle";
  const isDiamond = shape === "diamond";
  const isOval = shape === "oval";

  return (
    <div className="relative">
      <div
        className={cn(
          "transition-all bg-[#2d3748] border-2 border-gray-600 shadow-xl",
          isCircle && "rounded-full w-[220px] h-[220px] flex items-center justify-center",
          isDiamond && "rotate-45 w-[180px] h-[180px]",
          isOval && "rounded-full min-w-[240px] px-8",
          shape === "rectangle" && "rounded-lg min-w-[200px]",
          shape === "square" && "rounded-none min-w-[200px]",
          shape === "parallelogram" && "skew-x-12 min-w-[200px]",
          shape === "bubble" && "rounded-3xl min-w-[200px]",
          selected && "ring-2 ring-cyan-400 border-cyan-400"
        )}
      >
        <Handle
          type="target"
          position={Position.Left}
          className="!w-3 !h-3 !bg-gray-400 !border-2 !border-gray-600"
        />
        
        <div className={cn(
          "p-4",
          isDiamond && "-rotate-45"
        )}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white text-base">{label}</span>
          </div>
          
          <div className="text-xs text-gray-300 space-y-1">
            {children}
          </div>
        </div>
        
        <Handle
          type="source"
          position={Position.Right}
          className="!w-3 !h-3 !bg-gray-400 !border-2 !border-gray-600"
        />
      </div>
    </div>
  );
};

export default NodeWrapper;
