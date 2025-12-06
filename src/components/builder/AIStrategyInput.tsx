import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Loader2 } from "lucide-react";

interface AIStrategyInputProps {
  onStrategyGenerated: (strategy: any) => void;
}

const AIStrategyInput = ({ onStrategyGenerated }: AIStrategyInputProps) => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const generateStrategy = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch('/api/strategy-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, task: 'convert' })
      });
      
      const data = await response.json();
      onStrategyGenerated(data);
    } catch (error) {
      console.error('Failed to generate strategy:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#1e293b] rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2 text-white">
        <Sparkles className="w-5 h-5 text-[#46cf78]" />
        <h3 className="font-semibold">AI Strategy Builder</h3>
      </div>
      
      <Textarea
        placeholder="Describe your strategy: 'Buy ETH when price drops 2% and RSI < 30'"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="bg-[#0f172a] border-white/10 text-white min-h-[80px]"
      />
      
      <Button
        onClick={generateStrategy}
        disabled={loading || !prompt.trim()}
        className="w-full bg-[#46cf78] hover:bg-[#3ab866] text-black font-semibold"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Strategy
          </>
        )}
      </Button>
    </div>
  );
};

export default AIStrategyInput;
