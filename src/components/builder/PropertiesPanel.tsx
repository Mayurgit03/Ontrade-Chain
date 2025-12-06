import { Node } from "@xyflow/react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface PropertiesPanelProps {
  node: Node;
  updateNodeData: (nodeId: string, data: Record<string, unknown>) => void;
  onClose: () => void;
}

const PropertiesPanel = ({ node, updateNodeData, onClose }: PropertiesPanelProps) => {
  const renderFields = () => {
    switch (node.type) {
      case "getPrice":
        return (
          <>
            <div className="space-y-2">
              <Label>Token</Label>
              <Select
                value={node.data.token as string}
                onValueChange={(value) => updateNodeData(node.id, { token: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ETH">ETH</SelectItem>
                  <SelectItem value="BTC">BTC</SelectItem>
                  <SelectItem value="USDT">USDT</SelectItem>
                  <SelectItem value="AGIX">AGIX</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      case "sentiment":
        return (
          <>
            <div className="space-y-2">
              <Label>Search Query</Label>
              <Input
                value={node.data.query as string}
                onChange={(e) => updateNodeData(node.id, { query: e.target.value })}
                placeholder="e.g., ETH market"
              />
            </div>
            <div className="space-y-2">
              <Label>Source</Label>
              <Select
                value={node.data.source as string || "twitter"}
                onValueChange={(value) => updateNodeData(node.id, { source: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="twitter">Twitter</SelectItem>
                  <SelectItem value="snet">SingularityNET</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      case "aiReason":
        return (
          <>
            <div className="space-y-2">
              <Label>AI Provider</Label>
              <Select
                value={node.data.provider as string}
                onValueChange={(value) => updateNodeData(node.id, { provider: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="OpenAI">OpenAI</SelectItem>
                  <SelectItem value="Claude">Claude</SelectItem>
                  <SelectItem value="SingularityNET">SingularityNET</SelectItem>
                  <SelectItem value="Local">Local LLM</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Custom Prompt (optional)</Label>
              <Input
                value={node.data.prompt as string || ""}
                onChange={(e) => updateNodeData(node.id, { prompt: e.target.value })}
                placeholder="Additional instructions..."
              />
            </div>
          </>
        );

      case "compare":
        return (
          <>
            <div className="space-y-2">
              <Label>Operator</Label>
              <Select
                value={node.data.operator as string}
                onValueChange={(value) => updateNodeData(node.id, { operator: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value=">">Greater than (&gt;)</SelectItem>
                  <SelectItem value="<">Less than (&lt;)</SelectItem>
                  <SelectItem value=">=">Greater or equal (≥)</SelectItem>
                  <SelectItem value="<=">Less or equal (≤)</SelectItem>
                  <SelectItem value="==">Equals (=)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Threshold (%)</Label>
              <Input
                type="number"
                value={node.data.threshold as number}
                onChange={(e) => updateNodeData(node.id, { threshold: parseFloat(e.target.value) })}
                placeholder="e.g., 5"
              />
            </div>
          </>
        );

      case "swap":
        return (
          <>
            <div className="space-y-2">
              <Label>Trading Pair</Label>
              <Select
                value={node.data.pair as string}
                onValueChange={(value) => updateNodeData(node.id, { pair: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ETH/USDT">ETH/USDT</SelectItem>
                  <SelectItem value="BTC/USDT">BTC/USDT</SelectItem>
                  <SelectItem value="AGIX/ETH">AGIX/ETH</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Amount</Label>
              <Input
                type="number"
                value={node.data.amount as number}
                onChange={(e) => updateNodeData(node.id, { amount: parseFloat(e.target.value) })}
                placeholder="Amount to trade"
              />
            </div>
          </>
        );

      case "delay":
        return (
          <>
            <div className="space-y-2">
              <Label>Delay (seconds)</Label>
              <Input
                type="number"
                value={node.data.seconds as number}
                onChange={(e) => updateNodeData(node.id, { seconds: parseInt(e.target.value) })}
                placeholder="e.g., 60"
              />
            </div>
          </>
        );

      default:
        return <p className="text-muted-foreground text-sm">No properties available</p>;
    }
  };

  const getNodeTitle = () => {
    switch (node.type) {
      case "getPrice": return "Get Price";
      case "sentiment": return "Sentiment Analysis";
      case "aiReason": return "AI Reasoning";
      case "compare": return "Compare Values";
      case "swap": return "Swap Tokens";
      case "delay": return "Delay Timer";
      default: return "Node Properties";
    }
  };

  return (
    <aside className="w-80 bg-[#1e293b] border-l border-white/10 p-4 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-white">{getNodeTitle()}</h3>
        <Button variant="ghost" size="icon" onClick={onClose} className="text-white/60 hover:text-white hover:bg-white/10">
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-4 [&_label]:text-white/80 [&_input]:bg-[#0f172a] [&_input]:border-white/10 [&_input]:text-white [&_input]:placeholder:text-white/40 [&_button]:bg-[#0f172a] [&_button]:border-white/10 [&_button]:text-white">
        <div className="space-y-2">
          <Label className="text-white/80">Label</Label>
          <Input
            value={node.data.label as string}
            onChange={(e) => updateNodeData(node.id, { label: e.target.value })}
            placeholder="Node label"
            className="bg-[#0f172a] border-white/10 text-white placeholder:text-white/40"
          />
        </div>

        {renderFields()}
      </div>

      <div className="mt-6 pt-4 border-t border-white/10">
        <p className="text-xs text-white/50">
          Node ID: {node.id}
        </p>
      </div>
    </aside>
  );
};

export default PropertiesPanel;
