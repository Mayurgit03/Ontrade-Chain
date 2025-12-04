import { 
  TrendingUp, 
  Brain, 
  Bot, 
  GitCompare, 
  ArrowLeftRight, 
  Timer 
} from "lucide-react";
import { cn } from "@/lib/utils";

const nodeTypes = [
  {
    type: "getPrice",
    label: "Get Price",
    icon: TrendingUp,
    color: "bg-node-price",
    description: "Fetch token price",
  },
  {
    type: "sentiment",
    label: "Sentiment",
    icon: Brain,
    color: "bg-node-sentiment",
    description: "Analyze sentiment",
  },
  {
    type: "aiReason",
    label: "AI Reason",
    icon: Bot,
    color: "bg-node-ai",
    description: "AI decision making",
  },
  {
    type: "compare",
    label: "Compare",
    icon: GitCompare,
    color: "bg-node-compare",
    description: "Compare values",
  },
  {
    type: "swap",
    label: "Swap",
    icon: ArrowLeftRight,
    color: "bg-node-swap",
    description: "Execute trade",
  },
  {
    type: "delay",
    label: "Delay",
    icon: Timer,
    color: "bg-node-delay",
    description: "Wait timer",
  },
];

const NodePalette = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="w-56 bg-card border-r border-border p-4 overflow-y-auto">
      <h3 className="font-display font-semibold text-navy mb-4 text-sm uppercase tracking-wide">
        Nodes
      </h3>
      
      <div className="space-y-2">
        {nodeTypes.map((node) => (
          <div
            key={node.type}
            draggable
            onDragStart={(e) => onDragStart(e, node.type)}
            className={cn(
              "flex items-center gap-3 p-3 rounded-xl cursor-grab active:cursor-grabbing transition-all",
              "border-2 border-transparent hover:border-teal/50 hover:shadow-md",
              node.color
            )}
          >
            <div className="w-8 h-8 rounded-lg bg-card/60 flex items-center justify-center">
              <node.icon className="w-4 h-4 text-navy" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-navy text-sm">{node.label}</p>
              <p className="text-xs text-muted-foreground truncate">{node.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Drag nodes onto the canvas
        </p>
      </div>
    </aside>
  );
};

export default NodePalette;
