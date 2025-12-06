import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Upload, ArrowLeft } from "lucide-react";
import MarketplaceNav from "@/components/marketplace/MarketplaceNav";

const categories = ["RSI Bots", "MA Bots", "Breakout Bots", "AI Bots", "Scalping"];

const UploadStrategy = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "0",
    category: "RSI Bots",
    tags: "",
    workflowJson: ""
  });
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      const workflowData = JSON.parse(formData.workflowJson || "{}");
      const encoder = new TextEncoder();
      const data = encoder.encode(JSON.stringify(workflowData));
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const flowHash = '0x' + hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

      if (typeof window.ethereum === 'undefined') {
        alert('Please install MetaMask to publish strategies');
        setUploading(false);
        return;
      }

      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      alert(`Strategy published!\nFlow Hash: ${flowHash}\nAuthor: ${accounts[0]}`);
      navigate('/marketplace');
    } catch (error: any) {
      alert(`Error: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const loadFromBuilder = () => {
    const savedWorkflows = JSON.parse(localStorage.getItem('workflows') || '{"workflows":[]}');
    if (savedWorkflows.workflows.length > 0) {
      const lastWorkflow = savedWorkflows.workflows[savedWorkflows.workflows.length - 1];
      setFormData(prev => ({
        ...prev,
        workflowJson: JSON.stringify({ nodes: lastWorkflow.nodes, edges: lastWorkflow.edges }, null, 2)
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      <MarketplaceNav />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <Button variant="ghost" onClick={() => navigate("/marketplace")} className="text-white/60 hover:text-white mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Marketplace
        </Button>

        <div className="bg-[#1e293b] rounded-xl p-8 border border-white/10">
          <h1 className="text-3xl font-black text-white mb-2" style={{fontFamily: 'Orbitron, sans-serif'}}>
            Upload Strategy
          </h1>
          <p className="text-white/60 mb-8">Share your trading strategy with the community</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-white font-semibold mb-2 block">Strategy Title</label>
              <Input
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="e.g., ETH RSI Scalper"
                className="bg-[#0f172a] border-white/10 text-white"
              />
            </div>

            <div>
              <label className="text-white font-semibold mb-2 block">Description</label>
              <Textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Describe how your strategy works..."
                className="bg-[#0f172a] border-white/10 text-white min-h-[100px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white font-semibold mb-2 block">Price (ETH)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  placeholder="0 for free"
                  className="bg-[#0f172a] border-white/10 text-white"
                />
              </div>

              <div>
                <label className="text-white font-semibold mb-2 block">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full h-10 bg-[#0f172a] border border-white/10 text-white rounded-lg px-3"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-white font-semibold mb-2 block">Tags (comma separated)</label>
              <Input
                value={formData.tags}
                onChange={(e) => setFormData({...formData, tags: e.target.value})}
                placeholder="ETH, RSI, Scalping"
                className="bg-[#0f172a] border-white/10 text-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-white font-semibold">Workflow JSON</label>
                <Button type="button" variant="ghost" onClick={loadFromBuilder} className="text-[#46cf78] hover:text-[#3ab866]">
                  Load from Builder
                </Button>
              </div>
              <Textarea
                required
                value={formData.workflowJson}
                onChange={(e) => setFormData({...formData, workflowJson: e.target.value})}
                placeholder='{"nodes": [], "edges": []}'
                className="bg-[#0f172a] border-white/10 text-white font-mono text-xs min-h-[200px]"
              />
            </div>

            <Button
              type="submit"
              disabled={uploading}
              className="w-full bg-[#46cf78] hover:bg-[#3ab866] text-black font-semibold h-12"
            >
              {uploading ? "Publishing..." : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Publish Strategy
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadStrategy;
