"use client";

import { useState } from "react";
import { Calculator, TrendingUp, DollarSign, ArrowRight, Sparkles, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function BetCalculator() {
  const [stake, setStake] = useState<number>(2000);
  const [odds, setOdds] = useState<number>(2.25);
  const [bonusBonusPercent, setBonusPercent] = useState<number>(100);

  const rawWinnings = stake * odds;
  const bonusWinnings = stake * (bonusBonusPercent / 100);
  const totalPayout = rawWinnings + bonusWinnings;
  const netProfit = totalPayout - stake;

  const handleClaim = () => {
    const msg = `Hi Bet Vault VIP Desk! I calculated my bet on your Obsidian Glass calculator:\n- Stake: ₹${stake}\n- Odds: ${odds}\n- Total Potential Payout: ₹${totalPayout.toFixed(0)}\n- Net Profit: ₹${netProfit.toFixed(0)}\n\nPlease open my account to place this bet.`;
    window.open(getWhatsAppLink(msg), "_blank");
  };

  return (
    <section id="calculator" className="py-16 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-emerald-500/30 shadow-2xl relative overflow-hidden">
          
          {/* Ambient Glow */}
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>

          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Live Return Estimator</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Betting Profit & <span className="text-cyan-gradient">Payout Calculator</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Estimate your real-time total payout including 100% deposit match bonuses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Controls */}
            <div className="space-y-5">
              
              {/* Stake Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-bold text-slate-300 font-mono mb-2">
                  <span>STAKE AMOUNT (INR)</span>
                  <span className="text-emerald-400 font-extrabold text-sm">₹{stake.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={stake}
                  onChange={(e) => setStake(Number(e.target.value))}
                  className="w-full h-2 bg-obsidian-950 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                  <span>₹500</span>
                  <span>₹25,000</span>
                  <span>₹50,000</span>
                </div>
              </div>

              {/* Odds Input */}
              <div>
                <div className="flex justify-between items-center text-xs font-bold text-slate-300 font-mono mb-2">
                  <span>DECIMAL ODDS</span>
                  <span className="text-cyan-400 font-extrabold text-sm">{odds.toFixed(2)}x</span>
                </div>
                <input
                  type="range"
                  min="1.10"
                  max="10.00"
                  step="0.05"
                  value={odds}
                  onChange={(e) => setOdds(Number(e.target.value))}
                  className="w-full h-2 bg-obsidian-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                  <span>1.10x</span>
                  <span>5.00x</span>
                  <span>10.00x</span>
                </div>
              </div>

              {/* Bonus Match Buttons */}
              <div>
                <div className="text-xs font-bold text-slate-300 font-mono mb-2">
                  WELCOME BONUS MATCH
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[0, 50, 100].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setBonusPercent(pct)}
                      className={`py-2 rounded-lg text-xs font-bold font-mono border transition-all ${
                        bonusBonusPercent === pct
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                          : "bg-obsidian-950 border-white/10 text-slate-400"
                      }`}
                    >
                      {pct}% Bonus
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Results Glass Card */}
            <div className="glass-card rounded-2xl p-6 border border-emerald-500/40 text-center space-y-4 relative overflow-hidden">
              <div className="text-xs text-slate-400 uppercase font-mono tracking-wider">
                Total Estimated Return
              </div>
              
              <div className="font-display font-black text-4xl sm:text-5xl text-emerald-400 tracking-tight">
                ₹{totalPayout.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-mono border-t border-white/10">
                <div className="p-2 rounded-xl bg-obsidian-950/60">
                  <span className="text-[10px] text-slate-400 block">Net Profit</span>
                  <strong className="text-cyan-400 text-sm">₹{netProfit.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</strong>
                </div>
                <div className="p-2 rounded-xl bg-obsidian-950/60">
                  <span className="text-[10px] text-slate-400 block">ROI</span>
                  <strong className="text-emerald-400 text-sm">+{((netProfit / stake) * 100).toFixed(0)}%</strong>
                </div>
              </div>

              <button
                onClick={handleClaim}
                className="w-full btn-whatsapp-glass py-3.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 text-center group shadow-neon-emerald mt-2"
              >
                <MessageSquare className="w-4 h-4 fill-white stroke-white" />
                <span>Claim Potential Return on WhatsApp</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
