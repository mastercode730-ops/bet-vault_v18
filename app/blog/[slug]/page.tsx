import { notFound } from "next/navigation";
import Link from "next/link";
import { BLOG_POSTS, BlogPost } from "@/lib/blog-data";
import { ArrowLeft, Clock, User, Calendar, Tag, MessageSquare, BookOpen, ExternalLink, ShieldCheck } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return {
      title: "Article Not Found | Bet Vault",
    };
  }

  return {
    title: `${post.title} | Bet Vault Strategy`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6">
      
      {/* Back button */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:border-cyan-500/40 mb-8 transition-all"
      >
        <ArrowLeft className="w-4 h-4 text-cyan-400" />
        <span>Back to Strategy Guides</span>
      </Link>

      {/* Article Header Card */}
      <header className="glass-panel rounded-3xl p-6 sm:p-10 border border-cyan-500/30 shadow-2xl relative overflow-hidden mb-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-4">
          <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30">
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            {post.readTime}
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            {post.date}
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-black text-white leading-tight">
          {post.title}
        </h1>

        <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed border-l-2 border-cyan-400 pl-4 py-1 italic">
          {post.excerpt}
        </p>

        <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3 text-xs text-slate-400 font-mono">
          <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center font-bold text-cyan-400">
            {post.author.charAt(0)}
          </div>
          <div>
            <div className="text-white font-bold">{post.author}</div>
            <div className="text-[10px] text-emerald-400">Verified Handicapping Contributor</div>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-white/10 shadow-xl space-y-6 text-slate-200 text-sm sm:text-base leading-relaxed font-sans">
        {post.content.split("\n\n").map((paragraph, index) => {
          const trimmed = paragraph.trim();

          if (trimmed.startsWith("### ")) {
            return (
              <h3 key={index} className="font-display font-bold text-xl sm:text-2xl text-cyan-300 pt-4 border-t border-white/10">
                {trimmed.replace("### ", "")}
              </h3>
            );
          }

          if (trimmed.startsWith("---")) {
            return <hr key={index} className="border-white/10 my-6" />;
          }

          if (trimmed.startsWith("- ")) {
            const items = trimmed.split("\n- ");
            return (
              <ul key={index} className="space-y-2 pl-4 list-disc marker:text-cyan-400">
                {items.map((item, i) => (
                  <li key={i}>{item.replace("- ", "")}</li>
                ))}
              </ul>
            );
          }

          return (
            <p key={index} className="leading-relaxed">
              {trimmed}
            </p>
          );
        })}
      </div>

      {/* WhatsApp Strategy Desk Banner */}
      <div className="mt-10 p-8 rounded-3xl glass-panel border border-emerald-500/40 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <ShieldCheck className="w-4 h-4" />
          <span>Direct Handicapper Helpline</span>
        </div>
        <h3 className="font-display font-black text-2xl text-white">Have Questions About This Strategy?</h3>
        <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
          Connect directly with our senior handicapping desk on WhatsApp (+91 8764465110) for daily pitch reports, live odds alerts, and account clearance.
        </p>
        <div className="pt-2 flex justify-center">
          <a
            href={getWhatsAppLink(`Hi Bet Vault VIP Desk! I just read your article "${post.title}" and want to discuss strategy.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-glass px-8 py-3.5 rounded-full text-xs font-extrabold flex items-center gap-2 shadow-neon-emerald"
          >
            <MessageSquare className="w-4 h-4 fill-white stroke-white" />
            <span>Chat on WhatsApp (+91 8764465110)</span>
          </a>
        </div>
      </div>

      {/* Recommended Articles */}
      <div className="mt-16">
        <h3 className="font-display font-bold text-xl text-white mb-6 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-400" />
          <span>Recommended Strategy Reads</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedPosts.map((rel) => (
            <div key={rel.slug} className="glass-card rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-cyan-400">{rel.category}</span>
                <h4 className="font-display font-bold text-base text-white mt-1 leading-snug">
                  {rel.title}
                </h4>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2">{rel.excerpt}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex justify-end">
                <Link
                  href={`/blog/${rel.slug}`}
                  className="text-xs font-bold text-cyan-400 flex items-center gap-1 hover:underline"
                >
                  <span>Read Strategy</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </article>
  );
}
