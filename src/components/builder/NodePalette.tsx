import { 
  TrendingUp, 
  Brain, 
  Bot, 
  GitCompare, 
  ArrowLeftRight, 
  Timer,
  Webhook,
  Activity,
  FileText,
  Bell
} from "lucide-react";
import { cn } from "@/lib/utils";

const nodeCategories = [
  {
    category: "Data Nodes",
    color: "bg-emerald-300",
    nodes: [
      { type: "getPrice", label: "Get Price", icon: TrendingUp, description: "Fetch token price" },
      { type: "rsi", label: "RSI Indicator", icon: Activity, description: "Technical signals" },
    ]
  },
  {
    category: "AI Nodes",
    color: "bg-purple-300",
    nodes: [
      { type: "aiReason", label: "AI Reason", icon: Bot, description: "AI decision making" },
      { type: "sentiment", label: "Sentiment", icon: Brain, description: "Analyze sentiment" },
    ]
  },
  {
    category: "Condition Nodes",
    color: "bg-yellow-300",
    nodes: [
      { type: "compare", label: "Compare", icon: GitCompare, description: "Compare values" },
    ]
  },
  {
    category: "Action Nodes",
    color: "bg-cyan-300",
    nodes: [
      { type: "swap", label: "Swap", icon: ArrowLeftRight, description: "Execute trade" },
    ]
  },
  {
    category: "Time Nodes",
    color: "bg-red-300",
    nodes: [
      { type: "delay", label: "Delay", icon: Timer, description: "Wait timer" },
    ]
  },
  {
    category: "Utility Nodes",
    color: "bg-gray-300",
    nodes: [
      { type: "log", label: "Log", icon: FileText, description: "Store logs" },
      { type: "webhook", label: "Webhook", icon: Webhook, description: "Fetch external data" },
    ]
  },
  {
    category: "Notification Nodes",
    color: "bg-pink-300",
    nodes: [
      { type: "notify", label: "Notify", icon: Bell, description: "Send alerts" },
    ]
  },
];

const NodePalette = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="w-64 bg-[#1e293b] border-r border-white/10 p-4 overflow-y-auto">
      <h3 className="font-display font-semibold text-white mb-2 text-sm uppercase tracking-wide">
        Nodes
      </h3>
      <p className="text-xs text-white/50 mb-4">Drag nodes to build your strategy</p>
      
      <div className="space-y-4">
        {nodeCategories.map((category) => (
          <div key={category.category}>
            <h4 className="text-xs font-semibold text-white/60 mb-2 uppercase tracking-wide">{category.category}</h4>
            <div className="space-y-2">
              {category.nodes.map((node) => (
                <div
                  key={node.type}
                  draggable
                  onDragStart={(e) => onDragStart(e, node.type)}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-xl cursor-grab active:cursor-grabbing transition-all",
                    "border-2 border-transparent hover:border-[#46cf78]/50 hover:shadow-md",
                    category.color
                  )}
                >
                  <div className="w-8 h-8 rounded-lg bg-black/20 flex items-center justify-center">
                    <node.icon className="w-4 h-4 text-black" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-black text-sm">{node.label}</p>
                    <p className="text-xs text-black/80 font-medium truncate">{node.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-white/10">
        <p className="text-xs text-white/50 text-center">
          Drag nodes onto the canvas
        </p>
      </div>
    </aside>
  );
};

export default NodePalette;
