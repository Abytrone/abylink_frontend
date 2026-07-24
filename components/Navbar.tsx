"use client";

import { useState, useEffect } from "react";
import { useAppAuth } from "@/hooks/useAppAuth";
import { useRouter } from "next/navigation";
import { LogOut, User, Play, LayoutDashboard } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const { ready, authenticated, logout, user, login, mockLogin } = useAppAuth();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogin = () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("mock") === "true") {
      mockLogin();
    } else {
      login();
    }
  };

  const walletAddress = user?.wallet?.address;
  const truncatedWallet = walletAddress 
    ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
    : "Connected";

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? "border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl" : "bg-transparent border-transparent"
    }`}>
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6 lg:px-8 relative">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group z-10">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary border border-primary/30 transition-transform group-hover:scale-105 shadow-[0_0_15px_rgba(164,25,61,0.2)]">
            <Play className="h-5 w-5 fill-current" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
            Aby<span className="text-primary">Link</span>
          </span>
        </Link>

        {/* Center Navigation Pill (Creative & Informative) */}
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
          <nav className="flex items-center gap-1 rounded-full border border-zinc-800/60 bg-zinc-900/40 p-1.5 backdrop-blur-md shadow-inner">
            <Link href="#architecture" className="rounded-full px-4 py-2 text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all">
              Architecture
            </Link>
            <Link href="#network" className="rounded-full px-4 py-2 text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all">
              Network Nodes
            </Link>
            <Link href="#roadmap" className="rounded-full px-4 py-2 text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all">
              Roadmap
            </Link>
            <div className="h-4 w-px bg-zinc-800 mx-2" />
            <Link href="https://docs.livepeer.org" target="_blank" className="rounded-full px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-all">
              Docs
            </Link>
          </nav>
        </div>

        {/* Navigation / Actions */}
        <div className="flex items-center gap-4 z-10">
          {ready && authenticated ? (
            <>
              <Link href="/dashboard" className="hidden sm:flex items-center gap-2 text-sm font-bold text-zinc-300 hover:text-primary transition-colors">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              
              <Link href="/profile" className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-bold text-secondary hover:bg-primary/20 transition-all hover:shadow-[0_0_15px_rgba(255,223,185,0.2)]">
                <User className="h-4 w-4 text-primary" />
                <span>{truncatedWallet}</span>
              </Link>

              <button
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className="flex h-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 text-sm font-medium text-zinc-400 transition-all hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30"
              >
                <LogOut className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Disconnect</span>
              </button>
            </>
          ) : (
            ready && (
              <button
                onClick={handleLogin}
                className="group inline-flex items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-primary-hover hover:shadow-[0_0_20px_rgba(164,25,61,0.5)] overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <span className="relative z-10">Connect Wallet</span>
              </button>
            )
          )}
        </div>
      </div>
    </header>
  );
}
