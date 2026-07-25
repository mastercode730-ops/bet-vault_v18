import Link from "next/link";
import { Shield, MessageSquare, ExternalLink, Lock, CheckCircle2, FileText, Globe } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-obsidian-950/80 backdrop-blur-2xl relative overflow-hidden">
      {/* Glow ambient circle */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-cyan-500/10 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 via-emerald-500 to-amber-400 p-0.5 shadow-neon-cyan">
                <div className="w-full h-full bg-obsidian-950 rounded-full flex items-center justify-center">
                  <Shield className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                </div>
              </div>
              <span className="font-display font-black text-xl text-white tracking-tight">
                BET VAULT
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              India&apos;s premium verified sportsbook gateway. Access top betting exchanges like LaserBook247, Diamond Exchange, Lotus365, and SkyExchange with 3-minute instant UPI cashouts.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>100% Verified Ledger</span>
              </div>
              <div className="flex items-center gap-1.5 text-cyan-400">
                <Lock className="w-4 h-4" />
                <span>SSL Encrypted</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4 font-mono">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/" className="hover:text-cyan-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/#exchanges" className="hover:text-cyan-400 transition-colors">Betting Exchanges</Link>
              </li>
              <li>
                <Link href="/#quick-id" className="hover:text-cyan-400 transition-colors">Quick ID Generator</Link>
              </li>
              <li>
                <Link href="/#calculator" className="hover:text-cyan-400 transition-colors">Profit Calculator</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors">About Us</Link>
              </li>
            </ul>
          </div>

          {/* Blog & Resources */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4 font-mono">
              Resources & SEO
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/blog" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <span>Strategy Blog</span>
                  <ExternalLink className="w-3 h-3 text-cyan-400" />
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <Globe className="w-3 h-3 text-emerald-400" />
                  <span>HTML Sitemap</span>
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" target="_blank" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <FileText className="w-3 h-3 text-amber-400" />
                  <span>XML Sitemap</span>
                </a>
              </li>
              <li>
                <a href="/robots.txt" target="_blank" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <span>Robots.txt</span>
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact Support</Link>
              </li>
            </ul>
          </div>

          {/* Direct Support */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4 font-mono">
              24/7 Human Desk
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Direct WhatsApp Helpline:
            </p>
            <a
              href={getWhatsAppLink("Hi Bet Vault VIP Desk! I need instant support.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-glass px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 w-full justify-center"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>+91 8764465110</span>
            </a>
            <p className="text-[10px] text-slate-500 mt-2 text-center">
              Average response: &lt; 15 seconds
            </p>
          </div>

        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center space-y-3">
          <p className="text-[11px] text-slate-400 max-w-4xl mx-auto leading-relaxed">
            <strong className="text-slate-300">Disclaimer & Responsible Gaming:</strong> Bet Vault is an informative platform and verified exchange gateway for legal jurisdictions. Gambling carries financial risk. Please play responsibly and within your financial limits. Users must be 18+ years of age.
          </p>
          <p className="text-xs text-slate-400 font-mono">
            &copy; 2026 Bet Vault Obsidian Glass Edition. All rights reserved. Powered by Next.js & React 19.
          </p>
        </div>

      </div>
    </footer>
  );
}
