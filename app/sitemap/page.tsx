import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-data";
import { Globe, FileText, ExternalLink, Shield } from "lucide-react";

export default function HTMLSitemapPage() {
  return (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-4 sm:px-6">
      
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
          <Globe className="w-4 h-4 text-cyan-400" />
          <span>Complete Page Navigation</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
          HTML <span className="text-cyan-gradient">Sitemap</span>
        </h1>
        <p className="mt-4 text-slate-300 text-sm sm:text-base">
          Browse all indexed pages and strategy articles published on Bet Vault.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Core Pages */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <h2 className="font-display font-bold text-xl text-white flex items-center gap-2 border-b border-white/10 pb-3">
            <Shield className="w-5 h-5 text-cyan-400" />
            <span>Main Website Pages</span>
          </h2>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>
              <Link href="/" className="hover:text-cyan-400 flex items-center justify-between">
                <span>Home Page (Obsidian Glass Edition)</span>
                <span className="text-xs text-cyan-400 font-mono">/</span>
              </Link>
            </li>
            <li>
              <Link href="/#exchanges" className="hover:text-cyan-400 flex items-center justify-between">
                <span>Betting Exchanges Hub</span>
                <span className="text-xs text-cyan-400 font-mono">/#exchanges</span>
              </Link>
            </li>
            <li>
              <Link href="/#quick-id" className="hover:text-cyan-400 flex items-center justify-between">
                <span>Quick Master ID Generator</span>
                <span className="text-xs text-cyan-400 font-mono">/#quick-id</span>
              </Link>
            </li>
            <li>
              <Link href="/#calculator" className="hover:text-cyan-400 flex items-center justify-between">
                <span>Betting Return & Profit Calculator</span>
                <span className="text-xs text-cyan-400 font-mono">/#calculator</span>
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-cyan-400 flex items-center justify-between">
                <span>About Us & Security Protocols</span>
                <span className="text-xs text-cyan-400 font-mono">/about</span>
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-cyan-400 flex items-center justify-between">
                <span>Contact & WhatsApp Desk</span>
                <span className="text-xs text-cyan-400 font-mono">/contact</span>
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-cyan-400 flex items-center justify-between">
                <span>Strategy Blog Listing</span>
                <span className="text-xs text-cyan-400 font-mono">/blog</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Strategy Articles */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <h2 className="font-display font-bold text-xl text-white flex items-center gap-2 border-b border-white/10 pb-3">
            <FileText className="w-5 h-5 text-emerald-400" />
            <span>Indexed Strategy Articles</span>
          </h2>
          <ul className="space-y-3 text-xs text-slate-300">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug} className="border-b border-white/5 pb-2">
                <Link href={`/blog/${post.slug}`} className="hover:text-cyan-400 group flex items-start justify-between gap-2">
                  <span className="group-hover:translate-x-1 transition-transform">{post.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}
