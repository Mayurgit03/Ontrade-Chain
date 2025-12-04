import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Zap, 
  Brain, 
  TrendingUp, 
  Shield, 
  ArrowRight, 
  Workflow,
  Bot,
  LineChart,
  Layers,
  Globe
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-navbar/95 backdrop-blur-sm border-b border-border/50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-teal flex items-center justify-center">
              <Zap className="w-6 h-6 text-navy" />
            </div>
            <span className="font-display text-xl font-bold text-navy">OnTrade</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-navy/70 hover:text-navy transition-colors">Features</a>
            <a href="#how-it-works" className="text-navy/70 hover:text-navy transition-colors">How it Works</a>
            <a href="#nodes" className="text-navy/70 hover:text-navy transition-colors">Nodes</a>
          </div>
          <Link to="/builder">
            <Button variant="teal" size="lg">
              Launch App
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-pink-light/30 to-teal/20" />
        <div className="absolute top-40 left-10 w-72 h-72 bg-teal/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2 mb-8 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Powered by Ethereum & AI</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold text-navy mb-6 leading-tight">
              Build AI Trading Agents
              <span className="block text-teal-dark">Without Code</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Create autonomous on-chain trading agents using visual workflows. 
              Combine AI reasoning with real-time market data and execute trades automatically.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/builder">
                <Button variant="hero">
                  Start Building
                  <Workflow className="w-5 h-5" />
                </Button>
              </Link>
              <Button variant="outline" size="xl" className="rounded-xl">
                View Demo
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>

            <div className="mt-16 flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-teal-dark" />
                <span>Non-custodial</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-teal-dark" />
                <span>Real-time execution</span>
              </div>
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-teal-dark" />
                <span>AI-powered</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-card">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-navy mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Build sophisticated trading strategies with our comprehensive toolkit
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Workflow,
                title: "Visual Workflow Builder",
                description: "Drag and drop nodes to create complex trading logic without writing code",
                color: "bg-node-ai"
              },
              {
                icon: Brain,
                title: "AI Reasoning Engine",
                description: "Leverage OpenAI, Claude, or SingularityNET for intelligent decision making",
                color: "bg-node-sentiment"
              },
              {
                icon: LineChart,
                title: "Real-time Market Data",
                description: "Access live price feeds and sentiment analysis from multiple sources",
                color: "bg-node-price"
              },
              {
                icon: Zap,
                title: "On-chain Execution",
                description: "Execute trades directly on Ethereum with full transparency",
                color: "bg-node-swap"
              },
              {
                icon: Bot,
                title: "Autonomous Agents",
                description: "Set it and forget it - agents run 24/7 following your strategy",
                color: "bg-node-delay"
              },
              {
                icon: Globe,
                title: "Decentralized AI",
                description: "Integrate SingularityNET for trustless AI computations",
                color: "bg-node-compare"
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-background rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-navy" />
                </div>
                <h3 className="font-display text-xl font-semibold text-navy mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-navy mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Build and deploy your trading agent in minutes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Design", description: "Drag nodes onto the canvas to build your workflow" },
              { step: "02", title: "Configure", description: "Set parameters for each node - tokens, thresholds, AI prompts" },
              { step: "03", title: "Connect", description: "Link your wallet and configure execution settings" },
              { step: "04", title: "Deploy", description: "Launch your agent and watch it trade autonomously" },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-teal/30 border-2 border-teal flex items-center justify-center mx-auto mb-4">
                  <span className="font-display text-2xl font-bold text-teal-dark">{item.step}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Node Types */}
      <section id="nodes" className="py-20 px-6 bg-card">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-navy mb-4">
              Powerful Node Types
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Mix and match nodes to create your perfect trading strategy
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { name: "Get Price", color: "bg-node-price", icon: TrendingUp },
              { name: "Sentiment Analysis", color: "bg-node-sentiment", icon: Brain },
              { name: "AI Reasoning", color: "bg-node-ai", icon: Bot },
              { name: "Compare Values", color: "bg-node-compare", icon: Layers },
              { name: "Swap Tokens", color: "bg-node-swap", icon: Zap },
              { name: "Delay Timer", color: "bg-node-delay", icon: ArrowRight },
            ].map((node, index) => (
              <motion.div
                key={node.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${node.color} rounded-xl p-4 flex items-center gap-4 border-2 border-transparent hover:border-navy/20 transition-colors cursor-pointer`}
              >
                <div className="w-10 h-10 rounded-lg bg-card/50 flex items-center justify-center">
                  <node.icon className="w-5 h-5 text-navy" />
                </div>
                <span className="font-medium text-navy">{node.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-navy rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="font-display text-4xl font-bold text-sidebar-foreground mb-4">
                Ready to Build Your Agent?
              </h2>
              <p className="text-sidebar-foreground/70 text-lg mb-8 max-w-xl mx-auto">
                Join the future of autonomous trading. Create your first AI-powered agent today.
              </p>
              <Link to="/builder">
                <Button variant="teal" size="xl" className="rounded-xl">
                  Launch Builder
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center">
              <Zap className="w-4 h-4 text-navy" />
            </div>
            <span className="font-display font-bold text-navy">OnTrade</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 OnTrade. Powered by Ethereum & SingularityNET.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
