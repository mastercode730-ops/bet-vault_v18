"use client";

import { MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <a
        href={getWhatsAppLink("Hi Bet Vault VIP Desk! I need instant VIP desk help.")}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 text-white shadow-neon-emerald hover:scale-110 transition-transform duration-300"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulsating Ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-75 animate-ping pointer-events-none"></span>

        <MessageSquare className="w-7 h-7 fill-white stroke-white relative z-10" />

        {/* Hover Tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-obsidian-900 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl">
          ⚡ Chat on WhatsApp (+91 8764465110)
        </span>
      </a>
    </div>
  );
}
