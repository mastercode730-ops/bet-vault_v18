"use client";

import { useState } from "react";
import { Zap, Check, ArrowRight, ShieldAlert, Gift, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function QuickIdGenerator() {
  const [selectedExchange, setSelectedExchange] = useState("LaserBook247");
  const [selectedAmount, setSelectedAmount] = useState("1000");
  const [bonusCode, setBonusCode] = useState("BV-VIP300");

  const exchanges = [
    { name: "LaserBook247", badge: "Most Popular", bonus: "+100% Match" },
    { name: "Diamond Exchange", badge: "Best Casino", bonus: "+100% Match" },
    { name: "Lotus365", badge: "High Liquidity", bonus: "+100% Match" },
    { name: "SkyExchange", badge: "Fastest Odds", bonus: "+100% Match" },
    { name: "World777", badge: "Low Minimum", bonus: "+50% Match" },
    { name: "Play247", badge: "New Server", bonus: "+100% Match" },
  ];

  const amounts = ["500", "1000", "2500", "5000", "10000", "25000"];

  const handleGenerate = () => {
    const message = `Hi Bet Vault VIP Desk! I generated my ID request on your Obsidian Glass portal:\n- Exchange: ${selectedExchange}\n- Deposit Amount: ₹${selectedAmount}\n- Bonus Code: ${bonusCode}\n\nPlease issue my login credentials and UPI deposit link now.`;
    window.open(getWhatsAppLink(message), "_blank");
  };

  return (
    <section id="quick-id" className="py-16 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-cyan-500/30 shadow-2xl relative overflow-hidden">
          
          {/* Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
              <Zap className="w-3.5 h-3.5" />
              <span>30-Second Express Setup</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Instant Master ID <span className="text-cyan-gradient">Generator</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Select your exchange server & initial deposit amount to unlock instant welcome bonus.
            </p>
          </div>

          {/* Step 1: Select Exchange */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 font-mono">
              1. Select Exchange Platform
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {exchanges.map((ex) => (
                <button
                  key={ex.name}
                  type="button"
                  onClick={() => setSelectedExchange(ex.name)}
                  className={`p-3 rounded-xl text-left border transition-all relative overflow-hidden ${
                    selectedExchange === ex.name
                      ? "bg-cyan-500/20 border-cyan-400 text-white shadow-neon-cyan"
                      : "bg-obsidian-900/60 border-white/10 text-slate-300 hover:border-white/30"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold font-display">{ex.name}</span>
                    {selectedExchange === ex.name && <Check className="w-4 h-4 text-cyan-400" />}
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-1 font-mono">{ex.badge}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Select Deposit Amount */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 font-mono">
              2. Select Initial Deposit Amount (INR)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {amounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setSelectedAmount(amt)}
                  className={`py-2 px-3 rounded-lg text-center text-xs font-bold font-mono border transition-all ${
                    selectedAmount === amt
                      ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                      : "bg-obsidian-900/60 border-white/10 text-slate-400 hover:border-white/30"
                  }`}
                >
                  ₹{amt}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Bonus Code */}
          <div className="mb-8">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 font-mono flex items-center justify-between">
              <span>3. VIP Bonus Code</span>
              <span className="text-emerald-400 text-[10px] flex items-center gap-1">
                <Gift className="w-3 h-3" />
                100% Match Applied
              </span>
            </label>
            <input
              type="text"
              value={bonusCode}
              onChange={(e) => setBonusCode(e.target.value)}
              className="w-full glass-input px-4 py-3 rounded-xl text-sm font-mono tracking-wider"
              placeholder="Enter bonus code"
            />
          </div>

          {/* Submit Action */}
          <button
            onClick={handleGenerate}
            className="w-full btn-whatsapp-glass py-4 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 text-center group shadow-neon-emerald"
          >
            <MessageSquare className="w-5 h-5 fill-white stroke-white" />
            <span>Generate Verified ID on WhatsApp (+91 8764465110)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-[11px] text-slate-400 mt-3 text-center flex items-center justify-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
            <span>Direct 1-on-1 VIP desk assistance • Zero hidden registration fees</span>
          </p>

        </div>
      </div>
    </section>
  );
}
