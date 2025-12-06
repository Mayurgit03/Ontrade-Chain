import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface StrategyPreviewProps {
  strategy: any;
}

const StrategyPreview = ({ strategy }: StrategyPreviewProps) => {
  const [copied, setCopied] = useState(false);

  const copyHash = () => {
    navigator.clipboard.writeText(strategy.flowHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#1e293b] rounded-lg p-4 space-y-3">
      <h3 className="text-white font-semibold">Strategy Preview</h3>
      
      <div className="bg-[#0f172a] rounded p-3 space-y-2">
        <div className="text-sm">
          <span className="text-white/60">Asset:</span>
          <span className="text-[#46cf78] ml-2 font-semibold">{strategy.flow.asset}</span>
        </div>
        
        <div className="text-sm">
          <span className="text-white/60">Conditions:</span>
          <div className="mt-1 space-y-1">
            {strategy.flow.conditions?.map((c: any, i: number) => (
              <div key={i} className="text-white/80 ml-2">
                • {c.type.replace('_', ' ')}: {c.value}
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-sm">
          <span className="text-white/60">Actions:</span>
          <div className="mt-1 space-y-1">
            {strategy.flow.actions?.map((a: any, i: number) => (
              <div key={i} className="text-white/80 ml-2">
                • {a.type.replace('_', ' ')}: {a.amount || a.value}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#0f172a] rounded p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white/60 text-sm">Flow Hash (On-Chain)</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={copyHash}
            className="text-white/60 hover:text-white h-6 px-2"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          </Button>
        </div>
        <code className="text-xs text-[#46cf78] break-all">{strategy.flowHash}</code>
      </div>
    </div>
  );
};

export default StrategyPreview;
