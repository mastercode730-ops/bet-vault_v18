import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import QuickIdGenerator from "@/components/QuickIdGenerator";
import ExchangeGrid from "@/components/ExchangeGrid";
import BetCalculator from "@/components/BetCalculator";
import LiveCasinoShowcase from "@/components/LiveCasinoShowcase";
import FAQSection from "@/components/FAQSection";
import { BLOG_POSTS } from "@/lib/blog-data";
import { Clock, User, ExternalLink, ShieldCheck, Zap, ArrowRight, BookOpen, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function Home() {
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="space-y-12">
      
      {/* Hero Banner */}
      <HeroSection />

      {/* Quick ID Builder */}
      <QuickIdGenerator />

      {/* Exchange Grid */}
      <ExchangeGrid />

      {/* Live Calculator */}
      <BetCalculator />

      {/* Live Sports & Casino Showcase */}
      <LiveCasinoShowcase />

      {/* Fast Cashout Guarantee Section */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-cyan-500/30 relative overflow-hidden bg-gradient-to-r from-obsidian-900 via-obsidian-950 to-obsidian-900">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verified 180-Second Settlement</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-black text-white leading-tight">
                  Guaranteed 3-Minute <br />
                  <span className="text-cyan-gradient">Instant UPI Cashouts</span>
                </h2>
                <p className="text-slate-300 text-sm mt-4 leading-relaxed">
                  Never suffer through withdrawal delays or unexpected clearance fees again. Message our automated ledger desk on WhatsApp, provide your account ID & UPI address, and receive 100% of your funds within 3 minutes.
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-xs font-mono text-slate-300">
                  <div className="px-3 py-2 rounded-xl bg-obsidian-950 border border-white/10 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span>Google Pay / PhonePe</span>
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-obsidian-950 border border-white/10 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <span>Paytm UPI / BHIM</span>
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-obsidian-950 border border-white/10 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span>IMPS Bank Transfer</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="glass-card rounded-2xl p-4 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Send Request on WhatsApp</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Text +91 8764465110 with your User ID & cashout amount.</p>
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-4 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Automated Bet Audit</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Ledger verifies settled bets in under 30 seconds.</p>
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-4 border border-white/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Instant Bank Credit</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Funds land in your GPay/PhonePe account in &lt; 180 seconds.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Featured Blog Strategy Section */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
                <BookOpen className="w-4 h-4" />
                <span>Handicapping Strategy Guides</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
                Cricket & Casino <span className="text-cyan-gradient">Insights</span>
              </h2>
            </div>
            
            <Link
              href="/blog"
              className="btn-outline-glass px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 w-fit"
            >
              <span>Explore All Strategy Guides</span>
              <ArrowRight className="w-4 h-4 text-cyan-400" />
            </Link>
          </div>

          {/* Blog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <article
                key={post.slug}
                className="glass-card rounded-3xl p-6 border border-white/10 flex flex-col justify-between hover:border-cyan-500/40"
              >
                <div>
                  <div className="flex justify-between items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-500/20">
                      {post.category}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3 text-cyan-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="group">
                    <h3 className="font-display font-extrabold text-lg text-white group-hover:text-cyan-400 transition-colors leading-snug">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="mt-3 text-xs text-slate-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-500" />
                    {post.author.split(" ")[0]}
                  </span>
                  
                  {/* Read More button redirecting to dedicated post page */}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="px-3.5 py-1.5 rounded-full bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300 text-xs font-bold border border-cyan-500/30 flex items-center gap-1.5 transition-all group"
                  >
                    <span>Read More</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

    </div>
  );
}
