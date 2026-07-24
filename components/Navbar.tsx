"use client";

import { useAppAuth } from "@/hooks/useAppAuth";
import { useRouter } from "next/navigation";
import { LogOut, User, Play, LayoutDashboard } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const { ready, authenticated, logout, user, login, mockLogin } = useAppAuth();
  const router = useRouter();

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
    <header className="sticky top-0 z-40 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 text-primary border border-primary/30 transition-transform group-hover:scale-105">
            <Play className="h-5 w-5 fill-current" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
            Aby<span className="text-primary">Link</span>
          </span>
        </Link>

        {/* Navigation / Actions */}
        <div className="flex items-center gap-4">
          {ready && authenticated ? (
            <>
              <Link href="/dashboard" className="hidden sm:flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-primary transition-colors">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              
              <Link href="/profile" className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm text-secondary hover:bg-primary/20 transition-colors">
                <User className="h-4 w-4 text-primary" />
                <span>{truncatedWallet}</span>
              </Link>

              <button
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className="flex h-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <LogOut className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Disconnect</span>
              </button>
            </>
          ) : (
            ready && (
              <button
                onClick={handleLogin}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-primary-hover hover:shadow-[0_0_15px_rgba(164,25,61,0.4)]"
              >
                Connect Wallet
              </button>
            )
          )}
        </div>
      </div>
    </header>
  );
}
