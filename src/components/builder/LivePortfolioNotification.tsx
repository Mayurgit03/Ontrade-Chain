import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

const LivePortfolioNotification = () => {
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
    <div className="bg-black/60 backdrop-blur-lg border border-white/10 rounded-xl px-4 py-2 shadow-xl">
      <div className="flex items-center gap-4">
        {/* Portfolio Value */}
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#46cf78] animate-pulse"></div>
          <div>
            <div className="text-white/50 text-[10px] font-medium">Portfolio</div>
            <div className="text-white font-bold text-sm">${portfolio.value.toFixed(2)}</div>
          </div>
        </div>

        {/* Change */}
        <div className={`flex items-center gap-1 px-2 py-0.5 rounded-md ${portfolio.change >= 0 ? 'bg-[#46cf78]/20 text-[#46cf78]' : 'bg-[#ef4444]/20 text-[#ef4444]'}`}>
          {portfolio.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          <span className="font-bold text-xs">
            {portfolio.change >= 0 ? '+' : ''}{portfolio.percentage.toFixed(2)}%
          </span>
        </div>

        {/* BTC */}
        <div className="border-l border-white/10 pl-3">
          <div className="text-white/50 text-[10px] font-medium">BTC</div>
          <div className="text-white font-semibold text-xs">${btcPrice.toFixed(2)}</div>
        </div>

        {/* ETH */}
        <div className="border-l border-white/10 pl-3">
          <div className="text-white/50 text-[10px] font-medium">ETH</div>
          <div className="text-white font-semibold text-xs">${ethPrice.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};

export default LivePortfolioNotification;
