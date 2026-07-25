"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How fast are UPI cashouts processed on Bet Vault?",
      a: "All withdrawal requests sent to our WhatsApp desk (+91 8764465110) are processed into your UPI account (Google Pay, PhonePe, Paytm, IMPS) within 180 seconds (3 minutes) with zero deduction charges.",
    },
    {
      q: "How do I create a new master exchange account?",
      a: "Simply click any 'Create VIP Account' or 'Instant ID' button on our portal. It opens a direct WhatsApp chat with our 24/7 human desk. Specify your preferred exchange (LaserBook, Diamond, Lotus365, etc.), deposit funds via UPI, and receive your credentials in under 30 seconds.",
    },
    {
      q: "Can I get a free demo ID before depositing?",
      a: "Yes! Text our WhatsApp desk at +91 8764465110 asking for a 'Demo Account'. Our team will send you active guest credentials to test odds, live streaming quality, and session markets.",
    },
    {
      q: "What betting exchanges are supported on Bet Vault?",
      a: "Bet Vault provides unified master accounts across LaserBook247, Diamond Exchange, Lotus365, SkyExchange, World777, and Play247 VIP.",
    },
    {
      q: "What is the minimum deposit and withdrawal limit?",
      a: "Minimum deposit starts as low as ₹100 depending on the exchange server. Daily cashouts have no upper limit for verified VIP members.",
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            Frequently Asked <span className="text-cyan-gradient">Questions</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Everything you need to know about Bet Vault security, payouts, and exchange access.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl border border-white/10 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 focus:outline-none"
                >
                  <span className="font-display font-bold text-base text-white">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-cyan-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center p-8 rounded-3xl glass-card border border-emerald-500/40">
          <h3 className="font-display font-bold text-xl text-white">Still have questions?</h3>
          <p className="text-slate-400 text-xs mt-1">Our VIP desk is available 24 hours a day on WhatsApp.</p>
          <div className="mt-4 flex justify-center">
            <a
              href={getWhatsAppLink("Hi Bet Vault VIP Desk! I have a question before creating my account.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-glass px-6 py-3 rounded-full text-xs font-bold flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-white stroke-white" />
              <span>Chat Live on WhatsApp (+91 8764465110)</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
