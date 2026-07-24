"use client";

import { useAppAuth } from "@/hooks/useAppAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2, ArrowRight, Video, Zap, Shield, Globe, HardDrive, Play } from "lucide-react";

export default function LandingPage() {
  const { login, ready, authenticated } = useAppAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && authenticated) {
      router.push("/dashboard");
    }
  }, [ready, authenticated, router]);

  if (!ready) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-start overflow-hidden bg-zinc-950 text-zinc-50 font-sans selection:bg-primary/30 selection:text-white">
      
      {/* --- Advanced Mesh Background --- */}
      <div className="absolute top-0 -z-10 h-full w-full overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px] mix-blend-screen animate-blob" />
        <div className="absolute top-[20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-secondary/10 blur-[150px] mix-blend-screen animate-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-[-20%] left-[20%] h-[700px] w-[700px] rounded-full bg-primary/10 blur-[130px] mix-blend-screen animate-blob" style={{ animationDelay: "4s" }} />
        {/* Subtle dot matrix overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
      </div>

      {/* --- Hero Section --- */}
      <section className="relative mx-auto flex min-h-[90vh] w-full max-w-7xl flex-col items-center justify-center px-6 pt-20 text-center sm:pt-32 lg:px-8">
        
        {/* Floating Elements (Decorative) */}
        <div className="absolute top-40 left-10 hidden lg:block animate-float" style={{ animationDelay: "0s" }}>
          <div className="glass-panel rounded-2xl p-4 flex items-center gap-3 opacity-80">
            <HardDrive className="h-5 w-5 text-secondary" />
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500">IPFS Node</p>
              <p className="font-mono text-xs text-zinc-300">QmYwAPJv...</p>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-60 right-10 hidden lg:block animate-float" style={{ animationDelay: "1.5s" }}>
          <div className="glass-panel rounded-2xl p-4 flex items-center gap-3 opacity-80">
            <Video className="h-5 w-5 text-primary" />
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500">Livepeer Transcoding</p>
              <p className="font-mono text-xs text-zinc-300">1080p • 720p • 480p</p>
            </div>
          </div>
        </div>

        <div className="mb-8 inline-flex animate-in slide-in-from-bottom-6 fade-in duration-700 items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-semibold text-primary backdrop-blur-md shadow-[0_0_20px_rgba(164,25,61,0.2)]">
          <span className="flex h-2 w-2 rounded-full bg-primary ring-4 ring-primary/20 animate-pulse" />
          AbyLink Protocol v2.0 is Live
        </div>
        
        <h1 className="animate-in slide-in-from-bottom-8 fade-in duration-700 delay-150 fill-mode-both text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-[5.5rem] leading-[1.1]">
          The Next Generation of <br className="hidden sm:block" />
          <span className="bg-gradient-to-br from-white via-secondary to-primary bg-clip-text text-transparent drop-shadow-lg">
            Decentralized Media
          </span>
        </h1>
        
        <p className="mt-8 max-w-2xl animate-in slide-in-from-bottom-8 fade-in duration-700 delay-300 fill-mode-both text-lg text-zinc-400 sm:text-xl font-light leading-relaxed">
          Break free from centralized video hosting. AbyLink combines the permanence of IPFS with the computational power of the Livepeer network to deliver unbreakable, high-performance streaming.
        </p>
        
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center animate-in slide-in-from-bottom-8 fade-in duration-700 delay-500 fill-mode-both">
          <button
            onClick={login}
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white transition-all hover:bg-primary-hover hover:scale-105 hover:shadow-[0_0_40px_rgba(164,25,61,0.6)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
            <span>Launch Web App</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1.5" />
          </button>
          
          <a
            href="#bento-features"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-700/50 bg-zinc-900/50 px-8 py-4 text-base font-medium text-zinc-300 backdrop-blur-md transition-all hover:bg-zinc-800 hover:text-white hover:border-zinc-600"
          >
            Explore the Tech
          </a>
        </div>
      </section>

      {/* --- Bento Grid Features Section --- */}
      <section id="bento-features" className="relative mx-auto w-full max-w-7xl px-6 py-32 lg:px-8">
        
          <div className="mb-20 max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">Engineered for the Open Web.</h2>
          <p className="mt-6 text-lg text-zinc-400 font-light leading-relaxed">
            AbyLink isn&apos;t just a video player. It is a full-stack decentralized infrastructure designed to ensure your content is censorship-resistant, highly available, and globally distributed.
          </p>
        </div>
        
        {/* The Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
          
          {/* Card 1: IPFS (Spans 2 columns) */}
          <div className="glass-panel-glow rounded-3xl p-8 md:col-span-2 relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px] transition-all group-hover:bg-primary/30" />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="inline-flex rounded-xl bg-primary/10 p-3 text-primary ring-1 ring-primary/20 mb-6">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Immutable InterPlanetary Storage</h3>
                <p className="text-zinc-400 leading-relaxed max-w-md">
                  When you upload a video, it isn&apos;t saved to an AWS bucket. It is cryptographicly hashed and pinned to IPFS, ensuring it can never be altered or taken down by a single entity.
                </p>
              </div>
              <div className="font-mono text-sm text-primary/80 bg-black/40 p-4 rounded-xl border border-primary/10 w-fit">
                CID: QmYwAPJv51...
              </div>
            </div>
          </div>

          {/* Card 2: Livepeer (Spans 1 column) */}
          <div className="glass-panel-glow rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="inline-flex rounded-xl bg-secondary/10 p-3 text-secondary ring-1 ring-secondary/20 mb-6">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">GPU Transcoding</h3>
                <p className="text-zinc-400 leading-relaxed">
                  The Livepeer network utilizes decentralized GPUs to transcode your media into adaptive bitrates instantly.
                </p>
              </div>
              <div className="flex gap-2">
                <span className="px-2 py-1 rounded bg-zinc-800 text-xs font-bold text-zinc-300">1080p</span>
                <span className="px-2 py-1 rounded bg-zinc-800 text-xs font-bold text-zinc-300">720p</span>
                <span className="px-2 py-1 rounded bg-zinc-800 text-xs font-bold text-zinc-300">480p</span>
              </div>
            </div>
          </div>

          {/* Card 3: Global Delivery (Spans 1 column) */}
          <div className="glass-panel-glow rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/50 to-transparent" />
            <div className="relative z-10 flex flex-col h-full justify-between items-center text-center">
              <div className="rounded-full bg-zinc-800/80 p-5 ring-1 ring-zinc-700/50 mb-4 group-hover:scale-110 transition-transform duration-500">
                <Globe className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Global CDN</h3>
              <p className="text-zinc-400 text-sm">Lightning-fast edge delivery regardless of where your viewers are located.</p>
            </div>
          </div>

          {/* Card 4: Seamless UX (Spans 2 columns) */}
          <div className="glass-panel-glow rounded-3xl p-8 md:col-span-2 relative overflow-hidden group">
            <div className="absolute left-0 bottom-0 h-full w-1/2 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
            <div className="relative z-10 flex h-full items-center gap-8">
              <div className="flex-1">
                <div className="inline-flex rounded-xl bg-zinc-800/50 p-3 text-zinc-300 ring-1 ring-zinc-700/50 mb-6">
                  <Play className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Cinematic Web3 Experience</h3>
                <p className="text-zinc-400 leading-relaxed">
                  We bridge the gap between complex decentralized protocols and consumer-grade UX. Simply connect your wallet via Privy, upload, and stream without touching a single line of code.
                </p>
              </div>
              <div className="hidden sm:flex flex-1 justify-center relative">
                {/* Abstract UI representation */}
                <div className="w-full max-w-[250px] h-[180px] rounded-xl bg-black/60 border border-zinc-700/50 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-zinc-700" />
                    <div className="h-2 w-2 rounded-full bg-zinc-700" />
                    <div className="h-2 w-2 rounded-full bg-zinc-700" />
                  </div>
                  <div className="absolute top-10 inset-x-4 bottom-4 rounded-lg bg-zinc-900/80 flex items-center justify-center border border-zinc-800">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Play className="h-4 w-4 text-primary ml-1" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Call to Action --- */}
      <section className="relative mx-auto w-full max-w-5xl px-6 py-32 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-primary/20 bg-primary/5 px-8 py-20 text-center sm:px-16 shadow-[0_0_80px_rgba(164,25,61,0.15)]">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
          
          <h2 className="relative text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Ready to own your infrastructure?</h2>
          <p className="relative mt-6 mx-auto max-w-2xl text-lg text-zinc-400 font-light">
            Connect your Web3 wallet instantly. No emails, no passwords, no vendor lock-in. Just pure decentralized power.
          </p>
          <div className="relative mt-10">
            <button
              onClick={login}
              className="group relative inline-flex items-center justify-center rounded-2xl bg-white px-10 py-5 text-base font-bold text-zinc-950 shadow-xl transition-all hover:bg-zinc-200 hover:scale-105"
            >
              Start Streaming Now
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
