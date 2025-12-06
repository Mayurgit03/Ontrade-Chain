import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

declare global {
  interface Window {
    ethereum?: any;
    ApexCharts?: any;
  }
}

const LiveTrade = () => {
  const [logs, setLogs] = useState<string[]>(['[INFO] Live trading panel ready', '[INFO] Click chart to set entry/exit points']);
  const [activeTab, setActiveTab] = useState<'logs' | 'json'>('logs');
  const [strategyData, setStrategyData] = useState<any>(null);
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletInfo, setWalletInfo] = useState({ address: '', balance: '' });
  const [profitLoss, setProfitLoss] = useState({ pnl: 0, percentage: 0 });
  const [entryPrice, setEntryPrice] = useState(0);
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<any>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/apexcharts';
    script.async = true;
    script.onload = initChart;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const initChart = () => {
    if (!chartRef.current || !window.ApexCharts) return;

    let candlesData: any[] = [];

    const options = {
      series: [{ data: [] }],
      chart: {
        type: 'candlestick',
        height: '100%',
        background: '#0a0e1a',
        animations: { enabled: true },
        toolbar: { show: true },
        events: {
          dataPointSelection: (event: any, chartContext: any, config: any) => {
            const clickedData = config.w.config.series[0].data[config.dataPointIndex];
            const clickedPrice = clickedData.y[3];
            
            setEntryPrice(clickedPrice);
            addLog(`[ENTRY] Entry price set: $${clickedPrice.toFixed(2)}`);
            
            chartContext.clearAnnotations();
            chartContext.addYaxisAnnotation({
              y: clickedPrice,
              borderColor: '#46cf78',
              strokeDashArray: 0,
              borderWidth: 3,
              label: {
                text: `Entry: $${clickedPrice.toFixed(2)}`,
                style: { background: '#46cf78', color: '#000', fontSize: '12px', fontWeight: 'bold' },
                position: 'left'
              }
            });
          }
        }
      },
      title: {
        text: 'BTC/USDT Live',
        align: 'center',
        style: { color: '#46cf78', fontSize: '18px', fontWeight: 'bold' }
      },
      xaxis: {
        type: 'datetime',
        labels: { style: { colors: '#fff' } }
      },
      yaxis: {
        tooltip: { enabled: true },
        labels: { 
          style: { colors: '#fff', fontSize: '14px' },
          formatter: (val: number) => '$' + val.toFixed(2)
        }
      },
      grid: { borderColor: '#333', strokeDashArray: 3 },
      plotOptions: {
        candlestick: {
          colors: { upward: '#46cf78', downward: '#ef4444' }
        }
      },
      tooltip: { theme: 'dark' }
    };

    const chart = new (window as any).ApexCharts(chartRef.current, options);
    chart.render();
    chartInstance.current = chart;

    // Fetch initial data
    fetch('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=100')
      .then(res => res.json())
      .then(data => {
        candlesData = data.map((d: any) => ({
          x: new Date(d[0]),
          y: [parseFloat(d[1]), parseFloat(d[2]), parseFloat(d[3]), parseFloat(d[4])]
        }));
        chart.updateSeries([{ data: candlesData }]);
        addLog('[AI AGENT] Chart initialized with live data');
      });

    // Real-time updates every 3 seconds
    setInterval(async () => {
      try {
        const res = await fetch('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=1');
        const data = await res.json();
        if (data.length > 0) {
          const newCandle = {
            x: new Date(data[0][0]),
            y: [parseFloat(data[0][1]), parseFloat(data[0][2]), parseFloat(data[0][3]), parseFloat(data[0][4])]
          };
          candlesData = [...candlesData.slice(-99), newCandle];
          chart.updateSeries([{ data: candlesData }]);
          
          const currentPrice = parseFloat(data[0][4]);
          addLog(`[AI AGENT] Live price: $${currentPrice.toFixed(2)}`);
          
          // Auto-calculate P&L if entry set
          if (entryPrice > 0) {
            const pnl = currentPrice - entryPrice;
            const percentage = ((pnl / entryPrice) * 100);
            setProfitLoss({ pnl, percentage });
            
            // Update P&L lines on chart
            chart.clearAnnotations();
            
            // Entry line (green solid)
            chart.addYaxisAnnotation({
              y: entryPrice,
              borderColor: '#46cf78',
              strokeDashArray: 0,
              borderWidth: 3,
              label: {
                text: `Entry: $${entryPrice.toFixed(2)}`,
                style: { background: '#46cf78', color: '#000', fontSize: '12px', fontWeight: 'bold' },
                position: 'left'
              }
            });
            
            // Current price line (green if profit, red if loss)
            chart.addYaxisAnnotation({
              y: currentPrice,
              borderColor: pnl >= 0 ? '#46cf78' : '#ef4444',
              strokeDashArray: 5,
              borderWidth: 3,
              label: {
                text: `${pnl >= 0 ? '+' : ''}$${pnl.toFixed(2)} | ${percentage.toFixed(2)}%`,
                style: { 
                  background: pnl >= 0 ? '#46cf78' : '#ef4444', 
                  color: '#fff', 
                  fontSize: '14px', 
                  fontWeight: 'bold' 
                },
                position: 'right'
              }
            });
          }
        }
      } catch (error) {
        console.error('Failed to update chart');
      }
    }, 3000);
  };

  const addLog = (message: string) => {
    setLogs(prev => [...prev, message]);
  };

  const connectWallet = async () => {
    try {
      if (typeof window.ethereum === 'undefined') {
        addLog('[ERROR] MetaMask not installed');
        return;
      }

      addLog('[AI AGENT] Connecting wallet automatically...');
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const address = accounts[0];
      const balanceHex = await window.ethereum.request({ method: 'eth_getBalance', params: [address, 'latest'] });
      const ethBalance = (parseInt(balanceHex, 16) / 1e18).toFixed(4);

      setWalletConnected(true);
      setWalletInfo({ address: `${address.slice(0, 6)}...${address.slice(-4)}`, balance: ethBalance });
      addLog(`[AI AGENT] Wallet connected: ${address.slice(0, 6)}...${address.slice(-4)}`);
      addLog(`[AI AGENT] Balance: ${ethBalance} ETH`);
      addLog('[AI AGENT] Ready to execute trades');
    } catch (error: any) {
      addLog(`[ERROR] ${error.message}`);
    }
  };

  // Auto-connect wallet when AI agent is active
  useEffect(() => {
    const checkAIAgent = async () => {
      const aiAgentActive = localStorage.getItem('aiAgentActive');
      if (aiAgentActive === 'true') {
        addLog('[AI AGENT] Autonomous mode activated');
        await new Promise(resolve => setTimeout(resolve, 1000));
        await connectWallet();
        
        // Set entry price from first candle after 2 seconds
        setTimeout(async () => {
          try {
            const res = await fetch('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=1');
            const data = await res.json();
            if (data.length > 0) {
              const price = parseFloat(data[0][4]);
              setEntryPrice(price);
              addLog(`[AI AGENT] Entry price set automatically: $${price.toFixed(2)}`);
            }
          } catch (error) {
            console.error('Failed to set entry price');
          }
        }, 2000);
      }
    };
    checkAIAgent();
  }, []);

  // Listen for trade signals
  useEffect(() => {
    const checkTrades = setInterval(() => {
      const tradeData = localStorage.getItem('tradeExecution');
      if (tradeData) {
        const trade = JSON.parse(tradeData);
        addLog(`[AI AGENT] Trade signal received: ${trade.decision}`);
        addLog(`[AI AGENT] Executing ${trade.type.toUpperCase()} on ${trade.pair}`);
        localStorage.removeItem('tradeExecution');
      }
    }, 500);
    return () => clearInterval(checkTrades);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-[#0f0f0f] text-white">
      <nav className="h-14 bg-[#0a0e1a] border-b border-white/10 flex items-center justify-between px-4">
        <Link to="/builder">
          <Button variant="ghost" size="sm" className="text-white/70 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </Link>
        <h1 className="text-lg font-bold">Live Trading</h1>
        <div className="w-20"></div>
      </nav>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col p-5 bg-[#0a0e1a]">
          <h2 className="text-2xl font-bold text-center mb-4 text-white">BTC/USDT — Real-Time</h2>
          <div ref={chartRef} className="flex-1"></div>
        </div>

        <div className="w-[450px] bg-[#1a1a1a] border-l border-white/10 flex flex-col">
          <div className="p-4 bg-[#0a0a0a] border-b border-white/10">
            <button onClick={connectWallet} className="w-full py-2 px-4 bg-[#46cf78] hover:bg-[#3ab866] text-white rounded-lg font-bold">
              {walletConnected ? 'Connected' : 'Connect Wallet'}
            </button>
            {walletConnected && (
              <div className="mt-2 text-xs text-[#46cf78]">
                <div>{walletInfo.address}</div>
                <div>{walletInfo.balance} ETH</div>
              </div>
            )}
          </div>

          <div className="p-4 bg-[#0a0a0a] border-b border-white/10">
            <div className="text-xs text-white/60 mb-2">Profit & Loss</div>
            <div className="flex items-center justify-between">
              <div className={`text-2xl font-bold ${profitLoss.pnl >= 0 ? 'text-[#46cf78]' : 'text-[#ef4444]'}`}>
                {profitLoss.pnl >= 0 ? '+' : ''}{profitLoss.pnl.toFixed(2)}
              </div>
              <div className={`text-xl font-bold ${profitLoss.percentage >= 0 ? 'text-[#46cf78]' : 'text-[#ef4444]'}`}>
                {profitLoss.percentage >= 0 ? '+' : ''}{profitLoss.percentage.toFixed(2)}%
              </div>
            </div>
            <div className="mt-2 text-xs text-white/40">Entry: ${entryPrice.toFixed(2)}</div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 font-mono text-xs">
            {logs.map((log, idx) => (
              <div key={idx} className={`${
                log.includes('[SUCCESS]') ? 'text-green-400' :
                log.includes('[ERROR]') ? 'text-red-400' :
                log.includes('[ENTRY]') ? 'text-[#46cf78]' :
                log.includes('[P&L]') ? 'text-yellow-400' :
                'text-gray-300'
              }`}>
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTrade;
