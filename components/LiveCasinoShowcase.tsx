import { Tv, Dices, Trophy, Play, ShieldAlert, Sparkles } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function LiveCasinoShowcase() {
  const games = [
    {
      title: "IPL T20 Powerplay Odds",
      type: "Sportsbook",
      stream: "Ultra-Low 1s Latency",
      badge: "LIVE MATCHES",
      icon: Trophy,
      color: "from-cyan-500/20 to-blue-600/10",
      borderColor: "border-cyan-500/30",
    },
    {
      title: "European Speed Roulette",
      type: "Live Casino",
      stream: "60fps 4K HD",
      badge: "RTP 97.3%",
      icon: Dices,
      color: "from-emerald-500/20 to-teal-600/10",
      borderColor: "border-emerald-500/30",
    },
    {
      title: "Speed Baccarat & Dragon Tiger",
      type: "Live Cards",
      stream: "Instant Dealer",
      badge: "FAST TABLES",
      icon: Tv,
      color: "from-violet-500/20 to-purple-600/10",
      borderColor: "border-violet-500/30",
    },
    {
      title: "Teen Patti & Andar Bahar",
      type: "Desi Casino",
      stream: "Real Dealers",
      badge: "HIGH LIQUIDITY",
      icon: Sparkles,
      color: "from-amber-500/20 to-orange-600/10",
      borderColor: "border-amber-500/30",
    },
  ];

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
            <Tv className="w-4 h-4" />
            <span>HD Studio Streaming</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            Live Sports & <span className="text-cyan-gradient">Casino Showcase</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Play high-RTP European Roulette, Live Baccarat, Teen Patti, and IPL 2026 session odds with 30-second automated payouts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((g, idx) => {
            const IconComponent = g.icon;
            return (
              <div
                key={idx}
                className={`glass-card rounded-3xl p-6 border ${g.borderColor} flex flex-col justify-between relative overflow-hidden bg-gradient-to-b ${g.color}`}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-obsidian-950/80 text-cyan-400 text-[10px] font-mono font-bold border border-white/10 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                      {g.badge}
                    </span>
                    <IconComponent className="w-6 h-6 text-white/80" />
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-white mb-1">
                    {g.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-mono">{g.type}</p>
                  <p className="text-[11px] text-emerald-400 mt-3 font-mono">
                    ⚡ {g.stream}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <a
                    href={getWhatsAppLink(`Hi Bet Vault VIP Desk! I want to join live stream for ${g.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-glass py-2.5 rounded-xl text-xs font-bold w-full flex items-center justify-center gap-2"
                  >
                    <Play className="w-3.5 h-3.5 fill-cyan-400 stroke-cyan-400" />
                    <span>Watch & Play Live</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
