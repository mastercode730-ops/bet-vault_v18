"use client";

import { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-data";
import { Search, Clock, User, ExternalLink, BookOpen, MessageSquare, ArrowLeft } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function BlogListingPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "IPL Strategy", "Casino Tips", "Withdrawal Guide", "Security", "Exchanges"];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span>Handicapper Research & Tactics</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
          Cricket & Casino <span className="text-cyan-gradient">Strategy Vault</span>
        </h1>
        <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
          Learn pitch soil analytics, session handicapping rules, European roulette math, and instant UPI withdrawal procedures written by industry specialists.
        </p>

        {/* Search & Category Filter */}
        <div className="mt-8 space-y-4">
          <div className="relative max-w-lg mx-auto">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search strategy guides & articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full glass-input pl-11 pr-4 py-3 rounded-full text-sm placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-cyan-500 text-white shadow-neon-cyan"
                    : "glass-card text-slate-300 hover:text-white border-white/10 hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="glass-card rounded-3xl p-6 border border-white/10 flex flex-col justify-between hover:border-cyan-500/40"
          >
            <div>
              <div className="flex justify-between items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-mono font-bold border border-cyan-500/20">
                  {post.category}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  {post.readTime}
                </span>
              </div>

              {/* Title links to individual article page */}
              <Link href={`/blog/${post.slug}`} className="group">
                <h2 className="font-display text-xl font-bold text-white group-hover:text-cyan-400 transition-colors leading-snug">
                  {post.title}
                </h2>
              </Link>

              <p className="mt-3 text-xs sm:text-sm text-slate-400 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            {/* Read More button redirecting to standalone post page */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-500" />
                {post.author}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="px-4 py-2 rounded-full bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300 text-xs font-bold border border-cyan-500/30 flex items-center gap-1.5 transition-all group shadow-sm"
              >
                <span>Read More</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* WhatsApp Strategy Helpline Callout */}
      <div className="mt-16 text-center p-8 sm:p-10 rounded-3xl glass-panel border border-emerald-500/40 shadow-2xl">
        <h3 className="font-display font-black text-2xl text-white">Want Live Daily Match Strategy & Tips?</h3>
        <p className="text-slate-300 text-sm mt-2">Connect directly with our senior cricket handicapper on WhatsApp (+91 8764465110).</p>
        <div className="mt-6 flex justify-center">
          <a
            href={getWhatsAppLink("Hi Bet Vault V18! I am reading your strategy blog and want daily match handicapping insights.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-glass px-8 py-3.5 rounded-full text-sm font-extrabold flex items-center gap-2 shadow-neon-emerald"
          >
            <MessageSquare className="w-4 h-4 fill-white stroke-white" />
            <span>Connect on WhatsApp (+91 8764465110)</span>
          </a>
        </div>
      </div>

    </div>
  );
}
