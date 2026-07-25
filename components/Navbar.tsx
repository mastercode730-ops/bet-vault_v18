"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Shield, Zap, Menu, X, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Exchanges", href: "/#exchanges" },
    { name: "Quick ID", href: "/#quick-id" },
    { name: "Calculator", href: "/#calculator" },
    { name: "Blog Strategy", href: "/blog" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        <nav className="glass-nav rounded-full px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xl transition-all duration-300">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 via-emerald-500 to-amber-400 p-0.5 shadow-neon-cyan transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-obsidian-950 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-cyan-400 fill-cyan-400/20" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-lg sm:text-xl tracking-tight text-white flex items-center gap-1.5">
                BET VAULT
              </span>
              <span className="text-[10px] text-emerald-400 font-mono tracking-wider -mt-1 uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Instant VIP Payouts
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 bg-obsidian-900/60 p-1.5 rounded-full border border-white/10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-4 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Action Trigger */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getWhatsAppLink("Hi Bet Vault VIP Desk! I want to create my VIP ID instantly.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-glass px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2"
            >
              <Zap className="w-3.5 h-3.5 fill-white" />
              <span>Instant ID</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-white/10 text-white border border-white/15 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 glass-panel rounded-2xl p-5 border border-white/15 shadow-2xl animate-in fade-in slide-in-from-top-4">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-all flex items-center justify-between"
                >
                  <span>{link.name}</span>
                </Link>
              ))}
              <div className="pt-3 border-t border-white/10 mt-1">
                <a
                  href={getWhatsAppLink("Hi Bet Vault VIP Desk! I want to create my VIP ID instantly.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-whatsapp-glass py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 text-center"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Get VIP ID on WhatsApp (+91 8764465110)</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
