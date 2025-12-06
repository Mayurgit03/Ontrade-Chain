import { useState, useEffect } from "react";
import { Search, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StrategyCard from "@/components/marketplace/StrategyCard";
import TopNavbar from "@/components/marketplace/MarketplaceNav";

const categories = ["All", "RSI Bots", "MA Bots", "Breakout Bots", "AI Bots", "Scalping"];

const Marketplace = () => {
  const [strategies, setStrategies] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    loadStrategies();
  }, []);

  const loadStrategies = async () => {
    try {
      const response = await fetch('/api/marketplace/strategies');
      const data = await response.json();
      setStrategies(data.strategies || []);
    } catch (error) {
      console.error('Failed to load strategies:', error);
    }
  };

  const filteredStrategies = strategies
    .filter(s => selectedCategory === "All" || s.category === selectedCategory)
    .filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                 s.tags.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase())));

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      <TopNavbar />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              {filteredStrategies.length} algo systems found ...
            </h1>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setViewMode("grid")}
              className={`${viewMode === "grid" ? "bg-white/10" : ""} text-white hover:bg-white/10`}
            >
              <Grid className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setViewMode("list")}
              className={`${viewMode === "list" ? "bg-white/10" : ""} text-white hover:bg-white/10`}
            >
              <List className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              placeholder="Search strategies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-[#1e293b] border-white/10 text-white h-12 rounded-xl"
            />
          </div>
        </div>

        {/* Strategy Grid */}
        <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
          {filteredStrategies.map(strategy => (
            <StrategyCard key={strategy.id} strategy={strategy} viewMode={viewMode} />
          ))}
        </div>

        {filteredStrategies.length === 0 && (
          <div className="text-center py-20 text-white/60">
            No strategies found. Try adjusting your filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;
