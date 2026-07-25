import { ShieldCheck, ExternalLink, Zap, CheckCircle2, Star, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function ExchangeGrid() {
  const exchanges = [
    {
      id: "laserbook",
      name: "LaserBook247",
      category: "Sports & T20 Cricket",
      minDeposit: "₹100",
      payoutTime: "2 Mins",
      rating: "4.9/5",
      features: ["Low 1s Latency Stream", "Session Powerplay Odds", "Instant Auto-Settlement"],
      badge: "Popular Master Server",
      accent: "cyan",
    },
    {
      id: "diamond",
      name: "Diamond Exchange",
      category: "Live Casino & Cards",
      minDeposit: "₹300",
      payoutTime: "2 Mins",
      rating: "4.9/5",
      features: ["60fps HD Live Dealer", "Roulette & Teen Patti", "High Roller Tables"],
      badge: "Best Live Casino",
      accent: "emerald",
    },
    {
      id: "lotus",
      name: "Lotus365",
      category: "Global Sportsbook",
      minDeposit: "₹500",
      payoutTime: "3 Mins",
      rating: "4.8/5",
      features: ["Deep Football Liquidity", "Grand Slam Tennis", "Multi-Bet Parlays"],
      badge: "Highest Liquidity",
      accent: "violet",
    },
    {
      id: "skyex",
      name: "SkyExchange",
      category: "Horse Racing & Cricket",
      minDeposit: "₹200",
      payoutTime: "2 Mins",
      rating: "4.9/5",
      features: ["Instant Back/Lay Odds", "UK Horse Racing", "Zero Commission Tier"],
      badge: "Ultra Low Latency",
      accent: "amber",
    },
    {
      id: "world777",
      name: "World777",
      category: "Micro-Stakes & Slots",
      minDeposit: "₹100",
      payoutTime: "3 Mins",
      rating: "4.7/5",
      features: ["100+ Casino Slots", "Micro Session Bets", "Easy Mobile UI"],
      badge: "Micro-Stakes Special",
      accent: "cyan",
    },
    {
      id: "play247",
      name: "Play247 VIP",
      category: "VIP Sports Exchange",
      minDeposit: "₹1000",
      payoutTime: "180 Seconds",
      rating: "5.0/5",
      features: ["Dedicated VIP Manager", "Unlimited Cashouts", "Custom Odds Boost"],
      badge: "Exclusive VIP Server",
      accent: "emerald",
    },
  ];

  return (
    <section id="exchanges" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Server Gateways</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight">
            Supported <span className="text-cyan-gradient">Betting Exchanges</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Choose your preferred master exchange. Every account is backed by Bet Vault&apos;s 3-minute instant UPI withdrawal guarantee.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exchanges.map((ex) => (
            <div
              key={ex.id}
              className="glass-card rounded-3xl p-6 flex flex-col justify-between relative group overflow-hidden border border-white/10 hover:border-cyan-500/40"
            >
              {/* Top Row */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-500/20">
                    {ex.badge}
                  </span>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold font-mono">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{ex.rating}</span>
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {ex.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1 font-mono">{ex.category}</p>

                {/* Specs */}
                <div className="mt-4 py-3 px-4 rounded-xl bg-obsidian-950/60 border border-white/5 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Min Deposit</span>
                    <strong className="text-emerald-400 font-mono">{ex.minDeposit}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Withdrawal Time</span>
                    <strong className="text-cyan-400 font-mono">&lt; {ex.payoutTime}</strong>
                  </div>
                </div>

                {/* Features List */}
                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  {ex.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 gap-2">
                <a
                  href={getWhatsAppLink(`Hi Bet Vault VIP Desk! Send me demo credentials for ${ex.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-glass py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Demo ID</span>
                </a>

                <a
                  href={getWhatsAppLink(`Hi Bet Vault VIP Desk! I want to create a real ID for ${ex.name} with bonus.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-glass py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-white stroke-white" />
                  <span>Create Account</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
