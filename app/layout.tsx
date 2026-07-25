import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Bet Vault | Verified Betting Exchange Gateway & Instant Cashout Desk",
  description: "India's official verified betting vault. Create master IDs for LaserBook247, Diamond Exchange, Lotus365, SkyExchange with 3-minute instant UPI cashouts.",
  keywords: ["Bet Vault", "Betting Exchange ID", "LaserBook247 ID", "Diamond Exchange ID", "Lotus365", "SkyExchange", "3-Minute Cashout", "Cricket Betting ID WhatsApp"],
  authors: [{ name: "Bet Vault VIP Team" }],
  metadataBase: new URL("https://betvault.com"),
  icons: {
    icon: "/favicon.ico",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-obsidian-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-white">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
