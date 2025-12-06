import { Star, Download, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface StrategyCardProps {
  strategy: any;
  viewMode?: "grid" | "list";
}

const StrategyCard = ({ strategy, viewMode = "grid" }: StrategyCardProps) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer" onClick={() => navigate(`/marketplace/${strategy.id}`)}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
              {strategy.authorName[0]}
            </div>
            <span className="text-gray-700 font-medium">{strategy.authorName}</span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            strategy.price === 0 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
          }`}>
            {strategy.price === 0 ? "Real" : "Paper"}
          </span>
        </div>

        {/* Title & Profit */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{strategy.title}</h3>
          <div className="text-2xl font-bold text-green-500">+{strategy.profit}%</div>
        </div>

        {/* Chart Placeholder */}
        <div className="h-32 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
            <path
              d="M0,60 Q50,20 100,40 T200,30"
              fill="url(#gradient)"
              fillOpacity="0.3"
            />
            <path
              d="M0,60 Q50,20 100,40 T200,30"
              stroke="#8b5cf6"
              strokeWidth="2"
              fill="none"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute top-2 right-2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center">
            <span className="text-sm font-bold text-gray-700">{strategy.winRate}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-600 font-medium">
          {strategy.price === 0 ? "FREE" : `${strategy.price} ETH/mo`}
        </div>
      </div>
    </div>
  );
};

export default StrategyCard;
