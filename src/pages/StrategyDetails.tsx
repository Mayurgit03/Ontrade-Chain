import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Star, Download, TrendingUp, Copy, Heart, Flag, ArrowLeft } from "lucide-react";
import MarketplaceNav from "@/components/marketplace/MarketplaceNav";

const StrategyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [strategy, setStrategy] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "workflow" | "json">("overview");

  useEffect(() => {
    loadStrategy();
  }, [id]);

  const loadStrategy = () => {
    const mockStrategy = {
      id,
      title: "ETH RSI Scalper",
      author: "0x742d...4e89",
      authorName: "CryptoTrader",
      price: 0,
      rating: 4.8,
      downloads: 1247,
      tags: ["ETH", "RSI", "Scalping"],
      winRate: 68,
      profit: 24.5,
      riskScore: 3.2,
      description: "This strategy uses RSI indicator to identify oversold and overbought conditions in ETH market. It enters positions when RSI crosses below 30 and exits when it crosses above 70. Includes stop-loss and take-profit mechanisms.",
      requirements: ["ETH/USDT pair", "RSI indicator", "Minimum 0.1 ETH"],
      workflow: { nodes: [], edges: [] }
    };
    setStrategy(mockStrategy);
  };

  const buyStrategy = async () => {
    if (!strategy) return;
    alert(`Purchasing ${strategy.title} for ${strategy.price} ETH`);
  };

  const cloneStrategy = () => {
    if (!strategy) return;
    navigate("/builder");
  };

  if (!strategy) return <div className="min-h-screen bg-[#0a0e1a] flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      <MarketplaceNav />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Button variant="ghost" onClick={() => navigate("/marketplace")} className="text-white/60 hover:text-white mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Marketplace
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1e293b] rounded-xl p-6 border border-white/10">
              <h1 className="text-3xl font-black text-white mb-2">{strategy.title}</h1>
              <p className="text-white/60 mb-4">by {strategy.authorName}</p>

              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-5 h-5 fill-yellow-400" />
                  <span className="font-semibold text-lg">{strategy.rating}</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Download className="w-5 h-5" />
                  <span>{strategy.downloads} downloads</span>
                </div>
              </div>

              <div className="flex gap-2 mb-6">
                {strategy.tags.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 bg-[#0f172a] text-white/70 text-sm rounded-md">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button onClick={buyStrategy} className="bg-[#46cf78] hover:bg-[#3ab866] text-black font-semibold">
                  {strategy.price === 0 ? "Get Free" : `Buy for ${strategy.price} ETH`}
                </Button>
                <Button onClick={cloneStrategy} variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <Copy className="w-4 h-4 mr-2" />
                  Clone to Builder
                </Button>
                <Button variant="ghost" className="text-white/60 hover:text-white">
                  <Heart className="w-4 h-4" />
                </Button>
                <Button variant="ghost" className="text-white/60 hover:text-white">
                  <Flag className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="bg-[#1e293b] rounded-xl border border-white/10">
              <div className="flex border-b border-white/10">
                {["overview", "workflow", "json"].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`flex-1 px-6 py-4 text-sm font-semibold capitalize ${
                      activeTab === tab ? "text-[#46cf78] border-b-2 border-[#46cf78]" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-white font-semibold mb-2">Description</h3>
                      <p className="text-white/70">{strategy.description}</p>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">Requirements</h3>
                      <ul className="space-y-1">
                        {strategy.requirements.map((req: string, i: number) => (
                          <li key={i} className="text-white/70">• {req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {activeTab === "workflow" && (
                  <div className="text-white/60 text-center py-12">
                    Workflow visualization coming soon
                  </div>
                )}
                {activeTab === "json" && (
                  <pre className="bg-[#0f172a] p-4 rounded-lg text-white/70 text-xs overflow-auto">
                    {JSON.stringify(strategy.workflow, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#1e293b] rounded-xl p-6 border border-white/10">
              <h3 className="text-white font-semibold mb-4">Performance Metrics</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/60">Win Rate</span>
                    <span className="text-[#46cf78] font-semibold">{strategy.winRate}%</span>
                  </div>
                  <div className="h-2 bg-[#0f172a] rounded-full overflow-hidden">
                    <div className="h-full bg-[#46cf78]" style={{width: `${strategy.winRate}%`}} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/60">Profit</span>
                    <span className="text-[#46cf78] font-semibold">+{strategy.profit}%</span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/60">Risk Score</span>
                    <span className="text-yellow-400 font-semibold">{strategy.riskScore}/10</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1e293b] rounded-xl p-6 border border-white/10">
              <h3 className="text-white font-semibold mb-4">Backtest Chart</h3>
              <div className="h-48 bg-[#0f172a] rounded-lg flex items-center justify-center">
                <TrendingUp className="w-12 h-12 text-white/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategyDetails;
