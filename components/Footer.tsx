"use client";

import Link from "next/link";
import { Play, Globe, Code, MessageCircle, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-zinc-800/60 bg-zinc-950 pt-20 pb-10 overflow-hidden font-sans">

      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-2xl h-[100px] bg-primary/20 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8 xl:gap-24 mb-16">

          {/* Brand & Newsletter */}
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-6 w-fit">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(164,25,61,0.2)]">
                <Play className="h-5 w-5 fill-current" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-zinc-100">
                Aby<span className="text-primary">Link</span>
              </span>
            </Link>
            <p className="text-base text-zinc-400 font-light leading-relaxed max-w-md mb-8">
              A cinematic decentralized streaming protocol. Built on IPFS and Livepeer to provide censorship-resistant, highly available, and globally distributed media streaming.
            </p>

            <form className="relative max-w-md" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Join our newsletter for updates"
                className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-5 py-4 text-sm text-zinc-100 placeholder-zinc-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center rounded-xl bg-primary text-white hover:bg-primary-hover transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Links Grid */}
          <div className="col-span-1 lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Protocol</h3>
              <ul className="space-y-4 text-sm text-zinc-400 font-medium">
                <li><Link href="#architecture" className="hover:text-primary transition-colors">Architecture</Link></li>
                <li><Link href="#network" className="hover:text-primary transition-colors">Nodes & Network</Link></li>
                <li><Link href="#tokenomics" className="hover:text-primary transition-colors">Tokenomics</Link></li>
                <li><Link href="#governance" className="hover:text-primary transition-colors">Governance</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Developers</h3>
              <ul className="space-y-4 text-sm text-zinc-400 font-medium">
                <li><Link href="https://docs.livepeer.org" target="_blank" className="hover:text-primary transition-colors">Documentation</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">API Reference</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">GitHub Repository</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Bug Bounty</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Community</h3>
              <ul className="space-y-4 text-sm text-zinc-400 font-medium">
                <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><Globe className="h-4 w-4" /> Twitter</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><MessageCircle className="h-4 w-4" /> Discord</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><Code className="h-4 w-4" /> GitHub</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Blog & News</Link></li>
              </ul>
            </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between border-t border-zinc-800/60 pt-8 gap-4">
          <p className="text-xs text-zinc-500 font-medium">
            &copy; {new Date().getFullYear()} AbyLink Foundation. All rights reserved. Built for the open web.
          </p>
          <div className="flex gap-6 text-xs text-zinc-500 font-medium">
            <Link href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-zinc-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
