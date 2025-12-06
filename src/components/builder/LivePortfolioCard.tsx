import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

const LivePortfolioCard = () => {
  const [btcPrice, setBtcPrice] = useState(0);
  const [ethPrice, setEthPrice] = useState(0);
  const [portfolio, setPortfolio] = useState({ value: 0, change: 0, percentage: 0 });

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true');
        const data = await res.json();
        
        setBtcPrice(data.bitcoin.usd);
        setEthPrice(data.ethereum.usd);
        
        // Calculate portfolio value (example: 0.01 BTC + 0.1 ETH)
        const totalValue = (0.01 * data.bitcoin.usd) + (0.1 * data.ethereum.usd);
        const change = (0.01 * data.bitcoin.usd_24h_change) + (0.1 * data.ethereum.usd_24h_change);
        const percentage = (change / totalValue) * 100;
        
        setPortfolio({ value: totalValue, change, percentage });
      } catch (error) {
        console.error('Failed to fetch prices');
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-80 border-l border-white/10 bg-[#1e293b] p-4 space-y-4">
      <div className="text-white font-semibold text-sm mb-3">Live Portfolio</div>
      
      {/* Total Value */}
      <div className="bg-[#0f172a] rounded-lg p-4 border border-white/10">
        <div className="text-white/60 text-xs mb-1">Total Value</div>
        <div className="text-2xl font-bold text-white">${portfolio.value.toFixed(2)}</div>
        <div className={`flex items-center gap-1 text-sm mt-1 ${portfolio.change >= 0 ? 'text-[#46cf78]' : 'text-[#ef4444]'}`}>
          {portfolio.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{portfolio.change >= 0 ? '+' : ''}{portfolio.change.toFixed(2)} ({portfolio.percentage.toFixed(2)}%)</span>
        </div>
      </div>

      {/* BTC */}
      <div className="bg-[#0f172a] rounded-lg p-3 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-white font-semibold text-sm">BTC</div>
            <div className="text-white/60 text-xs">0.01 BTC</div>
          </div>
          <div className="text-right">
            <div className="text-white font-semibold">${btcPrice.toFixed(2)}</div>
            <div className="text-[#46cf78] text-xs">${(0.01 * btcPrice).toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* ETH */}
      <div className="bg-[#0f172a] rounded-lg p-3 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-white font-semibold text-sm">ETH</div>
            <div className="text-white/60 text-xs">0.1 ETH</div>
          </div>
          <div className="text-right">
            <div className="text-white font-semibold">${ethPrice.toFixed(2)}</div>
            <div className="text-[#46cf78] text-xs">${(0.1 * ethPrice).toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* AI Status */}
      <div className="bg-[#0f172a] rounded-lg p-3 border border-[#46cf78]/30">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#46cf78] animate-pulse"></div>
          <span className="text-[#46cf78] text-xs font-semibold">AI Agent Active</span>
        </div>
      </div>
    </div>
  );
};

export default LivePortfolioCard;
