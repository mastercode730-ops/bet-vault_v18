import { MessageSquare, PhoneCall, Clock, ShieldCheck, MapPin } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-4 sm:px-6">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
          <PhoneCall className="w-4 h-4 text-cyan-400" />
          <span>24/7 Human VIP Desk</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
          Contact <span className="text-cyan-gradient">Bet Vault</span>
        </h1>
        <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
          Need an instant betting ID, demo login, fast UPI withdrawal, or handicapping tips? Connect directly with our team on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        
        {/* WhatsApp Highlight Box */}
        <div className="glass-panel rounded-3xl p-8 border border-emerald-500/40 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full pointer-events-none"></div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold mb-4">
              ⚡ FASTEST RESPONSE (&lt; 15 SECONDS)
            </div>
            <h2 className="font-display font-black text-2xl text-white">Official WhatsApp Hotline</h2>
            <p className="text-slate-300 text-xs mt-2 leading-relaxed">
              Message our VIP desk for 24/7 deposit links, instant cashouts, and master exchange login credentials.
            </p>

            <div className="mt-6 space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-obsidian-950/80 border border-white/10 text-emerald-400 font-bold text-base flex items-center justify-between">
                <span>+91 8764465110</span>
                <span className="text-[10px] text-slate-400 font-normal">Active Now</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <a
              href={getWhatsAppLink("Hi Bet Vault VIP Desk! I want direct support.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-glass py-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 w-full text-center shadow-neon-emerald"
            >
              <MessageSquare className="w-4 h-4 fill-white stroke-white" />
              <span>Open WhatsApp Chat Now</span>
            </a>
          </div>
        </div>

        {/* Contact Specs */}
        <div className="space-y-4">
          <div className="glass-card rounded-3xl p-6 border border-white/10 flex items-start gap-4">
            <Clock className="w-6 h-6 text-cyan-400 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-white text-base">Operational Hours</h3>
              <p className="text-xs text-slate-400 mt-1">24 Hours / 7 Days a Week / 365 Days a Year</p>
              <p className="text-[11px] text-emerald-400 mt-1 font-mono">Includes Live IPL & FIFA Match Hours</p>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-white/10 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-white text-base">Withdrawal Support Desk</h3>
              <p className="text-xs text-slate-400 mt-1">Direct clearance for Google Pay, PhonePe, Paytm & IMPS transfers.</p>
              <p className="text-[11px] text-cyan-400 mt-1 font-mono">Average Resolution: 2 Mins 14 Secs</p>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-white/10 flex items-start gap-4">
            <MapPin className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-white text-base">Global Exchange Server Node</h3>
              <p className="text-xs text-slate-400 mt-1">Encrypted Obsidian Protocol Gateway • Verified Liquidity</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
