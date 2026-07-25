import Link from "next/link";
import { Shield, Clock, Award, CheckCircle2, MessageSquare, Lock, Globe } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-4 sm:px-6">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span>Obsidian Glass Security Standards</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
          About <span className="text-cyan-gradient">Bet Vault</span>
        </h1>
        <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
          Bet Vault is India&apos;s premier verified betting exchange gateway, built to provide transparent ledger clearance, 3-minute instant UPI cashouts, and unified access across LaserBook247, Diamond Exchange, Lotus365, and SkyExchange.
        </p>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30">
          <Clock className="w-8 h-8 text-cyan-400 mb-4" />
          <h3 className="font-display font-bold text-xl text-white">Under-3-Minute Cashouts</h3>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Our automated ledger clearings ensure all UPI withdrawal requests (Google Pay, PhonePe, Paytm) settle in under 180 seconds flat.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-emerald-500/30">
          <Shield className="w-8 h-8 text-emerald-400 mb-4" />
          <h3 className="font-display font-bold text-xl text-white">Verified Exchange Portals</h3>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Every master account issued on Bet Vault connects to official international exchange servers with full back & lay market liquidity.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-amber-500/30">
          <Lock className="w-8 h-8 text-amber-400 mb-4" />
          <h3 className="font-display font-bold text-xl text-white">24/7 Human Desk Support</h3>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            No endless bots. Talk directly to experienced human VIP managers on WhatsApp (+91 8764465110) within 15 seconds.
          </p>
        </div>
      </div>

      {/* Operational Protocol */}
      <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6 mb-16">
        <h2 className="font-display font-bold text-2xl text-white">Our Operational Commitments</h2>
        <ul className="space-y-3 text-sm text-slate-300">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <span><strong>Zero Withdrawal Deductions:</strong> 100% of your requested winnings are transferred with zero processing fees.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong>30-Second Session Clearance:</strong> T20 powerplays and live roulette bets settle immediately upon event completion.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <span><strong>Bankroll Protection & Security:</strong> Encryption protocols safeguard your master account credentials and transaction logs.</span>
          </li>
        </ul>
      </div>

      {/* WhatsApp CTA */}
      <div className="text-center p-8 rounded-3xl glass-panel border border-emerald-500/40">
        <h3 className="font-display font-bold text-2xl text-white">Ready to Experience Obsidian Glass?</h3>
        <p className="text-slate-300 text-xs mt-1">Get your instant ID and 100% deposit match bonus now.</p>
        <div className="mt-6 flex justify-center">
          <a
            href={getWhatsAppLink("Hi Bet Vault VIP Desk! I read your About page and want to create my VIP account.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-glass px-8 py-3.5 rounded-full text-xs font-extrabold flex items-center gap-2 shadow-neon-emerald"
          >
            <MessageSquare className="w-4 h-4 fill-white stroke-white" />
            <span>Connect on WhatsApp (+91 8764465110)</span>
          </a>
        </div>
      </div>

    </div>
  );
}
