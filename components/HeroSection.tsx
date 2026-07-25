import { ShieldCheck, Zap, ArrowRight, Clock, Award, Users, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Dynamic ambient glass glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/15 via-emerald-500/15 to-violet-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold shadow-neon-cyan backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            <span>Official Bet Vault • Obsidian Glass Protocol</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.1]">
            India&apos;s Most Trusted <br className="hidden sm:inline" />
            <span className="text-cyan-gradient">Verified Betting Vault</span>
          </h1>
          <p className="mt-6 text-slate-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed font-normal">
            Get instant master IDs for LaserBook247, Diamond Exchange, Lotus365 & SkyExchange. Enjoy <span className="text-emerald-400 font-semibold underline decoration-emerald-500/50">3-minute instant UPI cashouts</span> and 24/7 human WhatsApp support.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsAppLink("Hi Bet Vault VIP Desk! I want to create my VIP Account with 100% deposit bonus.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-glass px-8 py-4 rounded-full text-base font-extrabold flex items-center gap-3 w-full sm:w-auto justify-center group shadow-neon-emerald"
            >
              <MessageSquare className="w-5 h-5 fill-white stroke-white" />
              <span>Create VIP Account (+91 8764465110)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href={getWhatsAppLink("Hi Bet Vault VIP Desk! Send me demo login credentials to test the exchange.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-glass px-8 py-4 rounded-full text-base font-bold flex items-center gap-2.5 w-full sm:w-auto justify-center"
            >
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Get Free Demo ID</span>
            </a>
          </div>

          {/* Live Processed Ledger Ticker */}
          <div className="mt-8 inline-flex items-center gap-3 px-5 py-2 rounded-full glass-panel border border-white/10 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Ledger Active: <strong className="text-emerald-400">₹48,92,400</strong> Processed Today</span>
            <span className="text-slate-500">|</span>
            <span className="text-cyan-400 font-semibold">Avg Payout Time: 2 Mins 14 Secs</span>
          </div>

        </div>

        {/* Quick Stats Strip */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-white/10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/10 rounded-bl-full pointer-events-none"></div>
            <Clock className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
            <div className="font-display font-extrabold text-2xl text-white">&lt; 180 Seconds</div>
            <div className="text-xs text-slate-400 mt-1">Guaranteed UPI Cashouts</div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-bl-full pointer-events-none"></div>
            <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
            <div className="font-display font-extrabold text-2xl text-white">100% Verified</div>
            <div className="text-xs text-slate-400 mt-1">Official Exchange Accounts</div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/10 rounded-bl-full pointer-events-none"></div>
            <Award className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="font-display font-extrabold text-2xl text-white">100% Welcome</div>
            <div className="text-xs text-slate-400 mt-1">First Deposit Bonus Match</div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-violet-500/10 rounded-bl-full pointer-events-none"></div>
            <Users className="w-6 h-6 text-violet-400 mx-auto mb-2" />
            <div className="font-display font-extrabold text-2xl text-white">55,000+</div>
            <div className="text-xs text-slate-400 mt-1">Active VIP Bettors</div>
          </div>
        </div>

      </div>
    </section>
  );
}
