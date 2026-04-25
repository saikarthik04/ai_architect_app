import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "AI Architect | Next-Gen Home Design",
  description: "Redesign your home interior and exterior with AI using SAM and Stable Diffusion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} font-sans antialiased text-slate-50 min-h-screen flex flex-col`}
      >
        <header className="glass sticky top-0 z-50 w-full border-b border-white/10">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center font-bold text-white shadow-lg">
                AI
              </div>
              <span className="font-bold text-xl tracking-tight">Architect</span>
            </div>
            <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-300">
              <a href="#" className="hover:text-white transition-colors">Design</a>
              <a href="#" className="hover:text-white transition-colors">Gallery</a>
              <a href="#" className="hover:text-white transition-colors">Pricing</a>
            </nav>
          </div>
        </header>
        
        <main className="flex-1">
          {children}
        </main>
        
        <footer className="border-t border-white/5 py-8 mt-auto text-center text-slate-500 text-sm">
          <p>© 2026 AI Architect. Powered by Replicate & Next.js</p>
        </footer>
      </body>
    </html>
  );
}
