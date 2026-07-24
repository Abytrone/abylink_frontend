"use client";

import { useAppAuth } from "@/hooks/useAppAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2, User, Wallet, Network, ArrowRight, ShieldCheck, Activity } from "lucide-react";

export default function ProfilePage() {
  const { ready, authenticated, user, logout } = useAppAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && !authenticated) {
      router.push("/");
    }
  }, [ready, authenticated, router]);

  if (!ready || !authenticated) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const walletAddress = user?.wallet?.address || "Unknown Address";

  return (
    <div className="flex min-h-[calc(100vh-130px)] flex-col bg-zinc-950 px-6 py-12 lg:px-8 relative overflow-hidden font-sans">
      
      {/* Decorative Network Nodes Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[10%] left-[20%] w-2 h-2 rounded-full bg-primary shadow-[0_0_20px_rgba(164,25,61,1)]" />
        <div className="absolute top-[30%] left-[15%] w-2 h-2 rounded-full bg-primary/50" />
        <div className="absolute top-[15%] left-[30%] w-2 h-2 rounded-full bg-secondary/80 shadow-[0_0_20px_rgba(255,223,185,1)]" />
        <svg className="absolute top-0 left-0 w-full h-full stroke-primary/20 stroke-1" fill="none">
          <path d="M 20vw 10vh L 15vw 30vh L 30vw 15vh Z" />
        </svg>

        <div className="absolute bottom-[20%] right-[20%] w-3 h-3 rounded-full bg-primary shadow-[0_0_30px_rgba(164,25,61,1)] animate-pulse" />
        <div className="absolute bottom-[35%] right-[25%] w-2 h-2 rounded-full bg-secondary/60" />
        <div className="absolute bottom-[15%] right-[35%] w-2 h-2 rounded-full bg-primary/40" />
        <svg className="absolute bottom-0 right-0 w-full h-full stroke-primary/20 stroke-1" fill="none">
          <path d="M 80vw 80vh L 75vw 65vh L 65vw 85vh Z" />
        </svg>
      </div>

      <div className="mx-auto w-full max-w-4xl relative z-10">
        
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-white mb-4">Identity & Network</h1>
          <p className="text-lg text-zinc-400 font-light max-w-xl mx-auto">Manage your cryptographic identity and active connections to the AbyLink decentralized protocol.</p>
        </div>

        <div className="glass-panel rounded-[2.5rem] p-10 relative overflow-hidden group">
          <div className="absolute -top-32 -right-32 h-64 w-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row items-center gap-8 border-b border-zinc-800/60 pb-10">
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary to-secondary rounded-full opacity-30 blur-lg animate-pulse" />
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-black border border-primary/30 text-primary shadow-2xl">
                <User className="h-12 w-12" />
              </div>
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">Authenticated User</h2>
              <div className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-400 ring-1 ring-inset ring-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.1)]">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Network Connected
              </div>
            </div>
          </div>

          {/* Social Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4">
             <div className="glass-panel rounded-2xl p-6 text-center group hover:border-primary/30 transition-colors cursor-pointer">
                <p className="text-3xl font-extrabold text-white group-hover:text-primary transition-colors">12.4k</p>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mt-1">Followers</p>
             </div>
             <div className="glass-panel rounded-2xl p-6 text-center group hover:border-secondary/30 transition-colors cursor-pointer">
                <p className="text-3xl font-extrabold text-white group-hover:text-secondary transition-colors">450</p>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mt-1">Following</p>
             </div>
             <div className="glass-panel rounded-2xl p-6 text-center">
                <p className="text-3xl font-extrabold text-primary">85.2k</p>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mt-1">Total Views</p>
             </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {/* Wallet Info Card */}
            <div className="glass-panel-glow rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="rounded-xl bg-primary/10 p-3 text-primary ring-1 ring-primary/20">
                    <Wallet className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Cryptographic Wallet</h3>
                </div>
                <div className="bg-black/50 p-4 rounded-2xl border border-zinc-800/80 shadow-inner">
                  <p className="font-mono text-sm text-zinc-300 break-all select-all">
                    {walletAddress}
                  </p>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs text-zinc-500">
                <ShieldCheck className="h-4 w-4 text-green-500" />
                <span>Verified via smart contract signature</span>
              </div>
            </div>

            {/* Network Info Card */}
            <div className="glass-panel-glow rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="rounded-xl bg-secondary/10 p-3 text-secondary ring-1 ring-secondary/20">
                    <Network className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Connection State</h3>
                </div>
                <div className="space-y-3 bg-black/50 p-4 rounded-2xl border border-zinc-800/80 shadow-inner text-sm text-zinc-400 font-mono">
                  <div className="flex justify-between items-center border-b border-zinc-800/50 pb-2">
                    <span>Provider:</span>
                    <span className="text-zinc-200">Privy.io</span>
                  </div>
                  <div className="flex justify-between items-center pb-1">
                    <span>Active Chain:</span>
                    <span className="text-secondary font-bold">Multi-Chain</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs text-zinc-500">
                <Activity className="h-4 w-4 text-primary" />
                <span>Synchronized with Livepeer Network</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-end pt-8 border-t border-zinc-800/60">
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="group relative flex items-center gap-3 rounded-2xl bg-zinc-900 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-red-500 hover:text-white ring-1 ring-zinc-800 hover:ring-red-500 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)] overflow-hidden"
            >
              <span className="relative z-10">Sever Connection</span>
              <ArrowRight className="h-5 w-5 relative z-10 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
