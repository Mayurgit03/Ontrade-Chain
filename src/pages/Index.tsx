import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Squares from "@/components/Squares";
import DecryptedText from "@/components/DecryptedText";
import {
  Zap,
  Brain,
  Shield,
  ArrowRight,
  Workflow,
  Github,
  FileText,
  Mail,
  LogOut
} from "lucide-react";

const Index = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [showDisconnect, setShowDisconnect] = useState(false);

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        if (accounts && accounts.length > 0) {
          setWalletAddress(accounts[0]);
          sessionStorage.setItem('walletConnected', 'true');
        }
      } catch (error) {
        console.error('Error connecting wallet:', error);
      }
    } else {
      alert('Please install MetaMask!');
    }
  };

  const disconnectWallet = () => {
    setWalletAddress("");
    setShowDisconnect(false);
    sessionStorage.removeItem('walletConnected');
  };

  const tickers = [
    { symbol: "BTC", price: "$89,671", change: "+456.86%", positive: true },
    { symbol: "ETH", price: "$3,245", change: "+2.34%", positive: true },
    { symbol: "SOL", price: "$98.50", change: "-1.23%", positive: false },
    { symbol: "AVAX", price: "$42.10", change: "+5.67%", positive: true },
    { symbol: "MATIC", price: "$0.89", change: "+3.45%", positive: true },
    { symbol: "LINK", price: "$15.20", change: "-0.89%", positive: false },
  ];

  return (
    <div className="min-h-screen bg-[#0B0F15] relative overflow-hidden font-sans text-white">
      <div className="fixed inset-0 z-0">
        <Squares 
          speed={0.5} 
          squareSize={40}
          direction="diagonal"
          borderColor="rgba(255, 255, 255, 0.03)"
          hoverFillColor="rgba(6, 182, 212, 0.1)"
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0D1117]/90 backdrop-blur-xl border-b border-white/5">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/WhatsApp_Image_2025-12-06_at_22.42.08_71228f1e-removebg-preview.png" alt="OnTrade" className="h-12" />
            <span className="text-xl font-black text-white tracking-wider uppercase" style={{fontFamily: 'Orbitron, sans-serif'}}>OnTrade</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Features</a>
            <a href="#stats" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Stats</a>
            <a href="#docs" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Docs</a>
          </div>
          <div className="relative">
            <Button 
              onClick={!walletAddress ? connectWallet : () => setShowDisconnect(!showDisconnect)}
              className="bg-[#46cf78] hover:bg-[#3ab866] text-white rounded-full px-6 transition-all duration-300"
            >
              {walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : 'Connect Wallet'}
            </Button>
            {showDisconnect && walletAddress && (
              <div className="absolute top-full right-0 mt-2 bg-[#1a1f2e] border border-white/10 rounded-lg shadow-xl overflow-hidden z-50">
                <button
                  onClick={disconnectWallet}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-white hover:bg-red-500/20 transition-colors w-full text-left whitespace-nowrap"
                >
                  <LogOut className="w-4 h-4" />
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Ticker Bar */}
      <div className="fixed top-16 left-0 right-0 z-40 bg-[#0D1117]/80 backdrop-blur-md border-b border-white/5 overflow-hidden">
        <div className="flex animate-scroll py-3 gap-4">
          {[...tickers, ...tickers].map((ticker, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 backdrop-blur-sm whitespace-nowrap"
            >
              <span className="text-white font-semibold text-sm">{ticker.symbol}</span>
              <span className="text-white/80 text-sm">{ticker.price}</span>
              <span className={`text-sm font-medium ${ticker.positive ? 'text-green-400' : 'text-red-400'}`}>
                {ticker.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 relative z-10 flex flex-col items-center justify-center min-h-[85vh]">
        <div className="container mx-auto text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-8 leading-tight tracking-tight">
              <DecryptedText 
                text="Build AI-Powered" 
                speed={80}
                sequential={true}
                animateOn="view"
              />
              <br />
              <DecryptedText 
                text="Trading Flows." 
                speed={80}
                sequential={true}
                animateOn="view"
              />
            </h1>

            <p className="text-xl text-white/70 mb-8 max-w-3xl mx-auto leading-relaxed">
              Automate strategies 24/7 with AI agents and on-chain proof.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-12 text-xs text-white/60">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
                <Brain className="w-3 h-3 text-cyan-400" />
                <span>ASI AI Engine</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
                <Shield className="w-3 h-3 text-blue-400" />
                <span>SingularityNET</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
                <Zap className="w-3 h-3 text-purple-400" />
                <span>Ethereum</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/builder">
                <Button size="lg" className="bg-[#46cf78] hover:bg-[#3ab866] text-white rounded-lg px-8 h-12 text-base font-semibold transition-all duration-300">
                  Build Strategy
                  <Workflow className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/marketplace">
                <Button size="lg" variant="outline" className="border-[#46cf78] text-[#46cf78] hover:bg-[#46cf78] hover:text-black rounded-lg px-8 h-12 text-base font-semibold transition-all duration-300">
                  Explore Marketplace
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 px-6 relative z-10 border-y border-white/5">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { label: "24h Automated Volume", value: "$12.4M" },
              { label: "Active Agents", value: "1,247" },
              { label: "Total Strategies", value: "3,891" },
              { label: "Success Rate", value: "94.2%" },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-20 px-6 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img 
              src="/Screenshot 2025-12-07 082759.png" 
              alt="Live Trading Interface" 
              className="w-full max-w-6xl h-auto rounded-2xl border border-[#46cf78]/30 shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Workflow,
                title: "Visual Flow Builder",
                description: "Design trading logic visually using drag-and-drop blocks.",
                color: "text-purple-400"
              },
              {
                icon: Brain,
                title: "AI Strategy Engine",
                description: "Leverage advanced AI models for intelligent trading decisions.",
                color: "text-cyan-400"
              },
              {
                icon: Shield,
                title: "On-Chain Verification",
                description: "Every strategy is stored and verified on-chain.",
                color: "text-green-400"
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 relative z-10 bg-[#0D1117]">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            <div className="flex items-center gap-2">
              <img src="/WhatsApp_Image_2025-12-06_at_22.42.08_71228f1e-removebg-preview.png" alt="OnTrade" className="h-12" />
              <span className="font-display text-xl font-bold text-white">OnTrade</span>
            </div>
            <div className="flex items-center gap-8">
              <a href="#docs" className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Docs
              </a>
              <a href="#github" className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-2">
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a href="#terms" className="text-white/60 hover:text-white transition-colors text-sm">Terms</a>
              <a href="#contact" className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Contact
              </a>
            </div>
          </div>
          <div className="text-center text-sm text-white/40">
            © 2024 OnTrade. Powered by Ethereum & SingularityNET.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

// Add ticker animation to global CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .animate-scroll {
    animation: scroll 30s linear infinite;
  }
`;
document.head.appendChild(style);
