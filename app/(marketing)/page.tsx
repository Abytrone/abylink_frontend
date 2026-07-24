"use client";

import { useAppAuth } from "@/hooks/useAppAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2, ArrowRight, Zap, Shield, Globe, HardDrive, Play, ArrowDown, Database, Cpu, Network, Activity } from "lucide-react";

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
    <div className="relative flex flex-col items-center justify-start overflow-x-hidden bg-zinc-950 text-zinc-50 font-sans selection:bg-primary/30 selection:text-white">

      {/* --- Global Animated Orbs --- */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-60">
        <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-primary/40 blur-[150px] mix-blend-screen animate-blob" />
        <div className="absolute top-[30%] right-[-10%] h-[700px] w-[700px] rounded-full bg-secondary/20 blur-[180px] mix-blend-screen animate-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-[-20%] left-[20%] h-[800px] w-[800px] rounded-full bg-primary/30 blur-[140px] mix-blend-screen animate-blob" style={{ animationDelay: "4s" }} />
      </div>

      {/* ================= HERO SECTION ================= */}
      {/* Strictly bound to 100dvh so everything fits without scrolling */}
      <section className="relative flex h-[100dvh] w-full flex-col items-center justify-center px-4 text-center lg:px-8 z-10 overflow-hidden">

        {/* Cinematic Video Background - Bound explicitly to Hero Section */}
        <div className="absolute inset-0 -z-20 w-full h-full bg-zinc-950">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-luminosity"
          >
            <source src="https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_5MB.mp4" type="video/mp4" />
          </video>
          {/* Gradient to darken the video at the bottom so text is readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/30 via-zinc-950/60 to-zinc-950" />
        </div>

        {/* Animated Noise Layer Overlay (Only in Hero) */}
        <div className="absolute inset-0 -z-10 pointer-events-none mix-blend-overlay opacity-30">
          <div className="absolute -inset-[200%] w-[400%] h-[400%] animate-noise" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
        </div>

        {/* Content wrapper pushed up visually with -translate-y-4 */}
        <div className="relative mx-auto w-full max-w-7xl flex flex-col items-center z-10 -translate-y-4">

          {/* Central Hero Content */}
          <div className="mb-6 inline-flex animate-in slide-in-from-bottom-6 fade-in duration-700 items-center gap-2 rounded-full border border-primary/40 bg-zinc-950/50 px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary backdrop-blur-xl shadow-[0_0_30px_rgba(164,25,61,0.3)]">
            <span className="flex h-2 w-2 rounded-full bg-primary ring-4 ring-primary/20 animate-pulse" />
            AbyLink Protocol v2.0 is Live
          </div>

          <h1 className="animate-in slide-in-from-bottom-8 fade-in duration-700 delay-150 fill-mode-both text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[5.5rem] leading-[1.05]">
            The Next Generation of <br className="hidden sm:block" />
            <span className="bg-gradient-to-r animate-gradient-shift from-white via-secondary to-primary bg-clip-text text-transparent drop-shadow-2xl bg-[length:200%_auto]">
              Decentralized Media
            </span>
          </h1>

          <p className="mt-6 max-w-2xl animate-in slide-in-from-bottom-8 fade-in duration-700 delay-300 fill-mode-both text-base text-zinc-300 sm:text-lg font-light leading-relaxed backdrop-blur-md bg-zinc-950/40 rounded-3xl p-5 border border-white/5 shadow-2xl">
            Break free from centralized video hosting. AbyLink combines the permanence of IPFS with the computational power of the Livepeer network to deliver unbreakable, high-performance streaming.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center animate-in slide-in-from-bottom-8 fade-in duration-700 delay-500 fill-mode-both">
            <button
              onClick={login}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-primary px-8 py-3.5 text-base font-bold text-white transition-all hover:bg-primary-hover hover:shadow-[0_0_50px_rgba(164,25,61,0.8)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
              <span>Launch Web App</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1.5" />
            </button>

            <a
              href="#telemetry"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-900/80 px-8 py-3.5 text-base font-medium text-zinc-300 backdrop-blur-xl transition-all hover:bg-zinc-800 hover:text-white hover:border-zinc-500 shadow-xl"
            >
              Explore the Tech
            </a>
          </div>
        </div>

        {/* Scroll indicator explicitly bound to the bottom of the 100dvh container */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce opacity-50 z-20">
          <ArrowDown className="h-6 w-6 text-white" />
        </div>
      </section>

      {/* ================= NETWORK TELEMETRY SECTION ================= */}
      <section id="telemetry" className="relative w-full bg-black py-32 z-20">
        {/* PREMIUM DIVIDER */}
        <div className="absolute top-0 left-0 w-full h-px z-30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-[1px] w-1/3 bg-gradient-to-r from-transparent via-primary/40 to-transparent blur-[2px]" />
        </div>

        {/* Abstract Background Elements for Telemetry */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[1000px] bg-primary/10 blur-[120px] rounded-full opacity-50" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_100%)]" />
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-30">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Live Network Telemetry</h2>
            <p className="mt-4 text-zinc-400">Monitoring global consensus and delivery status in real-time.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pb-8 lg:pb-32">
            
            {/* --- COLUMN 1 (Top Aligned) --- */}
            <div className="flex flex-col gap-6 lg:gap-8">
              {/* Widget 1: Global Nodes */}
              <div className="group rounded-3xl p-6 relative overflow-hidden bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-primary/40 transition-all duration-700 cursor-default hover:shadow-[0_0_40px_rgba(164,25,61,0.15)] hover:-translate-y-1">
                {/* Very soft Appwrite-style radial glow */}
                <div className="absolute -inset-[100%] bg-[radial-gradient(circle_at_center,rgba(164,25,61,0.08)_0%,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 group-hover:animate-[spin_10s_linear_infinite]" />
                
                <div className="flex items-center gap-3 mb-4 relative z-10">
                  <div className="relative p-2 bg-zinc-800/50 rounded-xl border border-white/5 group-hover:border-primary/30 transition-colors">
                    <Globe className="h-5 w-5 text-zinc-400 group-hover:text-primary group-hover:animate-[spin_4s_linear_infinite] transition-colors" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors duration-500">Active Nodes</span>
                </div>
                <div className="text-4xl font-mono font-medium text-white mb-2 relative z-10 group-hover:scale-105 transform origin-left transition-transform duration-500">
                  2,491
                </div>
                <div className="flex gap-1 h-1 mt-6 relative z-10 w-full overflow-hidden rounded-full bg-zinc-950 p-0.5 border border-white/5">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="h-full flex-1 rounded-sm bg-zinc-800 relative overflow-hidden">
                      <div className="absolute top-0 bottom-0 left-0 bg-primary w-0 group-hover:w-full transition-all ease-out" style={{ transitionDuration: `${500 + i * 150}ms`, transitionDelay: `${i * 50}ms` }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Widget 4: Edge Delivery */}
              <div className="group rounded-3xl p-6 relative overflow-hidden bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-primary/40 transition-all duration-700 cursor-default hover:shadow-[0_0_40px_rgba(164,25,61,0.15)] hover:-translate-y-1">
                <div className="absolute -inset-[100%] bg-[radial-gradient(circle_at_center,rgba(164,25,61,0.08)_0%,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 group-hover:animate-[spin_10s_linear_infinite]" />
                
                <div className="absolute -right-10 -top-10 h-40 w-40 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 rounded-full animate-spin bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,rgba(164,25,61,0.15)_360deg)]" style={{ animationDuration: '4s' }} />
                  <div className="absolute inset-4 rounded-full border border-primary/20" />
                </div>
                
                <div className="flex items-center gap-3 mb-4 relative z-10">
                  <div className="relative p-2 bg-zinc-800/50 rounded-xl border border-white/5 group-hover:border-primary/30 transition-colors">
                    <Globe className="h-5 w-5 text-zinc-400 group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors duration-500">Edge Delivery</span>
                </div>
                <div className="text-4xl font-mono font-medium text-white mb-2 relative z-10">
                  12<span className="text-lg text-zinc-600 font-sans ml-1">ms</span>
                </div>
                <div className="text-[10px] font-mono text-zinc-500 relative z-10 mt-6 flex items-center gap-2 bg-zinc-950/80 p-2 rounded-lg border border-white/5 w-fit uppercase tracking-widest">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/70 opacity-75 group-hover:opacity-100"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
                  </span>
                  Global latency
                </div>
              </div>
            </div>

            {/* --- COLUMN 2 (Staggered by mt-16) --- */}
            <div className="flex flex-col gap-6 lg:gap-8 lg:mt-16">
              {/* Widget 2: Consensus */}
              <div className="group rounded-3xl p-6 relative overflow-hidden bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-primary/40 transition-all duration-700 cursor-default hover:shadow-[0_0_40px_rgba(164,25,61,0.15)] hover:-translate-y-1">
                <div className="absolute -inset-[100%] bg-[radial-gradient(circle_at_center,rgba(164,25,61,0.08)_0%,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 group-hover:animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-[scanline_2s_ease-in-out_infinite]" />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik00MCAwSDB2NDBoNDB6IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMikiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
                
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <div className="relative p-2 bg-zinc-800/50 rounded-xl border border-white/5 group-hover:border-primary/30 transition-colors overflow-hidden">
                    <Shield className="h-5 w-5 text-zinc-400 group-hover:text-primary transition-colors relative z-10" />
                    <div className="absolute inset-0 bg-primary/40 rounded-full blur-md opacity-0 group-hover:opacity-100 group-hover:animate-ping" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors duration-500">Consensus Engine</span>
                </div>
                
                <div className="space-y-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500 relative z-10">
                  <div className="flex justify-between items-center p-2.5 rounded-lg bg-zinc-950/80 border border-white/5 group-hover:border-primary/20 transition-colors duration-500">
                    <span>State</span>
                    <span className="text-primary flex items-center gap-1.5 group-hover:animate-pulse">
                      <span className="h-1 w-1 rounded-full bg-primary" /> Verified
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 rounded-lg bg-zinc-950/80 border border-white/5 group-hover:border-primary/20 transition-colors duration-500">
                    <span>Last Block</span>
                    <span className="text-white">#18,492,104</span>
                  </div>
                </div>
              </div>

              {/* Widget 5: Storage Pinned */}
              <div className="group rounded-3xl p-6 relative overflow-hidden bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-primary/40 transition-all duration-700 cursor-default hover:shadow-[0_0_40px_rgba(164,25,61,0.15)] hover:-translate-y-1">
                <div className="absolute -inset-[100%] bg-[radial-gradient(circle_at_center,rgba(164,25,61,0.08)_0%,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 group-hover:animate-[spin_10s_linear_infinite]" />
                
                <div className="flex items-center gap-3 mb-4 relative z-10">
                  <div className="relative p-2 bg-zinc-800/50 rounded-xl border border-white/5 group-hover:border-primary/30 transition-colors">
                    <HardDrive className="h-5 w-5 text-zinc-400 group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors duration-500">Storage Pinned</span>
                </div>
                <div className="text-4xl font-mono font-medium text-white mb-6 relative z-10">
                  84.2<span className="text-lg text-zinc-600 font-sans ml-1">PB</span>
                </div>
                
                {/* Flashing Blocks */}
                <div className="grid grid-cols-8 gap-[2px] h-10 relative z-10 opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                  {[...Array(24)].map((_, i) => (
                    <div key={i} className="bg-zinc-800 rounded-sm relative overflow-hidden">
                      <div className="absolute inset-0 bg-primary group-hover:animate-pulse opacity-0" style={{ animationDelay: `${(i * 0.3) % 2}s`, animationDuration: `${1 + ((i * 0.7) % 1)}s` }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* --- COLUMN 3 (Staggered by mt-32) --- */}
            <div className="flex flex-col gap-6 lg:gap-8 lg:mt-32">
              {/* Widget 3: Bandwidth */}
              <div className="group rounded-3xl p-6 relative overflow-hidden bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-primary/40 transition-all duration-700 cursor-default hover:shadow-[0_0_40px_rgba(164,25,61,0.15)] hover:-translate-y-1">
                <div className="absolute -inset-[100%] bg-[radial-gradient(circle_at_center,rgba(164,25,61,0.08)_0%,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 group-hover:animate-[spin_10s_linear_infinite]" />
                
                <div className="flex items-center gap-3 mb-4 relative z-10">
                  <div className="relative p-2 bg-zinc-800/50 rounded-xl border border-white/5 group-hover:border-primary/30 transition-colors">
                    <Activity className="h-5 w-5 text-zinc-400 group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors duration-500">Network Load</span>
                </div>
                
                <div className="text-4xl font-mono font-medium text-white mb-6 relative z-10">
                  4.2 <span className="text-lg text-zinc-600 font-sans ml-1">TB/s</span>
                </div>
                
                {/* High-Fidelity Equalizer */}
                <div className="flex items-end justify-between h-8 mt-2 relative z-10 gap-0.5 opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-full bg-zinc-800 rounded-t-[1px] relative overflow-hidden h-[20%] group-hover:animate-[waveform_1s_ease-in-out_infinite]" style={{ animationDelay: `${(i * 0.17) % 1}s`, animationDuration: `${0.8 + ((i * 0.37) % 1)}s` }}>
                      <div className="absolute bottom-0 w-full h-full bg-gradient-to-t from-primary/80 to-primary" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Widget 6: Transcoding GPUs */}
              <div className="group rounded-3xl p-6 relative overflow-hidden bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-primary/40 transition-all duration-700 cursor-default hover:shadow-[0_0_40px_rgba(164,25,61,0.15)] hover:-translate-y-1">
                <div className="absolute -inset-[100%] bg-[radial-gradient(circle_at_center,rgba(164,25,61,0.08)_0%,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 group-hover:animate-[spin_10s_linear_infinite]" />
                
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <div className="relative p-2 bg-zinc-800/50 rounded-xl border border-white/5 group-hover:border-primary/30 transition-colors">
                    <Cpu className="h-5 w-5 text-zinc-400 group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors duration-500">Transcoding GPUs</span>
                </div>
                
                <div className="text-4xl font-mono font-medium text-white mb-6 relative z-10">
                  12,042
                </div>
                
                {/* Glowing Multi-Core rings */}
                <div className="absolute -bottom-10 -right-10 h-32 w-32 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute h-full w-full rounded-full border border-primary/20 border-t-primary/50 animate-[spin_4s_linear_infinite]" />
                  <div className="absolute h-24 w-24 rounded-full border border-primary/10 border-b-primary/40 animate-[spin_3s_linear_infinite_reverse]" />
                </div>

                <div className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 relative z-10 flex items-center justify-between bg-zinc-950/80 p-2.5 rounded-lg border border-white/5">
                  <span>Orchestrators</span>
                  <span className="text-primary font-bold group-hover:animate-pulse">Active</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= ARCHITECTURE SECTION ================= */}
      <section id="architecture" className="relative w-full bg-zinc-950 py-32 z-20">

        {/* Abstract Hexagonal Grid Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none opacity-40">
          <div 
            className="absolute inset-0"
            style={{
              WebkitMaskImage: `url("data:image/svg+xml,%3Csvg width='60' height='103.923' viewBox='0 0 60 103.923' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15zM30 103.92l25.98-15v-30L30 43.92l-25.98 15v30zM0 51.96l25.98-15v-30L0-7.96l-25.98 15v30zM60 51.96l25.98-15v-30L60-7.96l-25.98 15v30z' fill-opacity='0' stroke='%23ffffff' stroke-width='1.5'/%3E%3C/svg%3E")`,
              maskImage: `url("data:image/svg+xml,%3Csvg width='60' height='103.923' viewBox='0 0 60 103.923' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15zM30 103.92l25.98-15v-30L30 43.92l-25.98 15v30zM0 51.96l25.98-15v-30L0-7.96l-25.98 15v30zM60 51.96l25.98-15v-30L60-7.96l-25.98 15v30z' fill-opacity='0' stroke='%23ffffff' stroke-width='1.5'/%3E%3C/svg%3E")`
            }}
          >
            <div className="absolute inset-0 bg-zinc-800/20" />
            <div className="absolute -inset-x-full h-[500px] w-[300%] bg-gradient-to-r from-transparent via-primary/30 to-transparent -rotate-45 animate-scanline mix-blend-screen" />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,transparent_0%,rgba(9,9,11,1)_80%)]" />
        </div>

        {/* PREMIUM DIVIDER */}
        <div className="absolute top-0 left-0 w-full h-px z-30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-30">
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl mb-6">How AbyLink Works</h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-20">
            A frictionless pipeline from upload to playback, powered by absolute decentralization.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {/* Connecting line behind cards */}
            <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-1 bg-gradient-to-r from-zinc-900 via-primary/50 to-zinc-900 -translate-y-1/2 z-0" />

            {/* Step 1 */}
            <div className="relative z-10 glass-panel-glow rounded-3xl p-8 flex flex-col items-center bg-zinc-900/90 backdrop-blur-2xl">
              <div className="h-16 w-16 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                <Database className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">1. IPFS Upload</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Media is chunked, encrypted, and distributed across the InterPlanetary File System.</p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 glass-panel-glow rounded-3xl p-8 flex flex-col items-center bg-zinc-900/90 backdrop-blur-2xl border-primary/30 shadow-[0_0_50px_rgba(164,25,61,0.2)] transform md:-translate-y-8">
              <div className="h-16 w-16 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(164,25,61,0.5)]">
                <Cpu className="h-7 w-7 text-primary animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">2. Livepeer GPU</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Decentralized orchestrators instantly transcode the raw video into adaptive streaming formats.</p>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 glass-panel-glow rounded-3xl p-8 flex flex-col items-center bg-zinc-900/90 backdrop-blur-2xl">
              <div className="h-16 w-16 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                <Network className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">3. Global Delivery</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Content is served through a massively distributed CDN network for zero-buffering playback.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BENTO GRID SECTION ================= */}
      <section id="bento-features" className="relative w-full z-20 py-32 bg-black">

        {/* PREMIUM DIVIDER */}
        <div className="absolute top-0 left-0 w-full h-px z-30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-[1px] w-1/4 bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-[1px]" />
        </div>

        {/* Creative Hexagonal Grid Background with Fading Borders */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none opacity-25">
          <div 
            className="absolute inset-0"
            style={{
              WebkitMaskImage: `url("data:image/svg+xml,%3Csvg width='60' height='103.923' viewBox='0 0 60 103.923' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15zM30 103.92l25.98-15v-30L30 43.92l-25.98 15v30zM0 51.96l25.98-15v-30L0-7.96l-25.98 15v30zM60 51.96l25.98-15v-30L60-7.96l-25.98 15v30z' fill-opacity='0' stroke='%23ffffff' stroke-width='1.5'/%3E%3C/svg%3E")`,
              maskImage: `url("data:image/svg+xml,%3Csvg width='60' height='103.923' viewBox='0 0 60 103.923' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15zM30 103.92l25.98-15v-30L30 43.92l-25.98 15v30zM0 51.96l25.98-15v-30L0-7.96l-25.98 15v30zM60 51.96l25.98-15v-30L60-7.96l-25.98 15v30z' fill-opacity='0' stroke='%23ffffff' stroke-width='1.5'/%3E%3C/svg%3E")`
            }}
          >
            {/* Base static zinc coloring for the hex grid */}
            <div className="absolute inset-0 bg-zinc-800/40" />
            
            {/* Scanning bright primary colored borders fading in from one point to another */}
            <div className="absolute -inset-[100%] w-[300%] h-[300%] animate-[spin_20s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,transparent_270deg,rgba(164,25,61,0.8)_360deg)] opacity-60" />
            <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-white/40 blur-[100px] animate-blob" />
          </div>
          
          {/* Vignette to fade the grid out at the edges of the section */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8 z-30">
          <div className="mb-20 max-w-3xl">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Engineered for the Open Web.</h2>
            <p className="mt-6 text-lg text-zinc-400 font-light leading-relaxed">
              AbyLink isn&apos;t just a video player. It is a full-stack decentralized infrastructure designed to ensure your content is censorship-resistant, highly available, and globally distributed.
            </p>
          </div>

          {/* The Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
            {/* Card 1: IPFS (Spans 2 columns) */}
            <div className="glass-panel-glow rounded-3xl p-8 md:col-span-2 relative overflow-hidden group bg-zinc-900/50 backdrop-blur-2xl">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px] transition-all group-hover:bg-primary/40 group-hover:scale-150 duration-700" />
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="inline-flex rounded-xl bg-primary/10 p-3 text-primary ring-1 ring-primary/20 mb-6 group-hover:bg-primary/20 transition-colors">
                    <Shield className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Immutable InterPlanetary Storage</h3>
                  <p className="text-zinc-400 leading-relaxed max-w-md group-hover:text-zinc-300 transition-colors">
                    When you upload a video, it isn&apos;t saved to an AWS bucket. It is cryptographicly hashed and pinned to IPFS, ensuring it can never be altered or taken down by a single entity.
                  </p>
                </div>
                <div className="font-mono text-sm text-primary/80 bg-black/60 p-4 rounded-xl border border-primary/20 w-fit backdrop-blur-md">
                  CID: QmYwAPJv51...
                </div>
              </div>
            </div>

            {/* Card 2: Livepeer (Spans 1 column) */}
            <div className="glass-panel-glow rounded-3xl p-8 relative overflow-hidden group bg-zinc-900/50 backdrop-blur-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="inline-flex rounded-xl bg-secondary/10 p-3 text-secondary ring-1 ring-secondary/20 mb-6 group-hover:bg-secondary/20 transition-colors">
                    <Zap className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">GPU Transcoding</h3>
                  <p className="text-zinc-400 leading-relaxed">
                    The Livepeer network utilizes decentralized GPUs to transcode your media into adaptive bitrates instantly.
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded bg-zinc-950/80 border border-white/10 text-xs font-bold text-zinc-300 shadow-inner">1080p</span>
                  <span className="px-2 py-1 rounded bg-zinc-950/80 border border-white/10 text-xs font-bold text-zinc-300 shadow-inner">720p</span>
                  <span className="px-2 py-1 rounded bg-zinc-950/80 border border-white/10 text-xs font-bold text-zinc-300 shadow-inner">480p</span>
                </div>
              </div>
            </div>

            {/* Card 3: Global Delivery (Spans 1 column) */}
            <div className="glass-panel-glow rounded-3xl p-8 relative overflow-hidden group bg-zinc-900/50 backdrop-blur-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/30 to-transparent group-hover:from-zinc-700/40 transition-colors duration-500" />
              <div className="relative z-10 flex flex-col h-full justify-between items-center text-center">
                <div className="rounded-full bg-zinc-950 p-5 ring-1 ring-zinc-700/50 mb-4 group-hover:scale-110 transition-transform duration-700 shadow-2xl">
                  <Globe className="h-10 w-10 text-white group-hover:text-blue-400 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Global CDN</h3>
                <p className="text-zinc-400 text-sm">Lightning-fast edge delivery regardless of where your viewers are located.</p>
              </div>
            </div>

            {/* Card 4: Seamless UX (Spans 2 columns) */}
            <div className="glass-panel-glow rounded-3xl p-8 md:col-span-2 relative overflow-hidden group bg-zinc-900/50 backdrop-blur-2xl">
              <div className="absolute left-0 bottom-0 h-full w-full bg-gradient-to-r from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="relative z-10 flex h-full items-center gap-8">
                <div className="flex-1">
                  <div className="inline-flex rounded-xl bg-zinc-950 p-3 text-zinc-300 ring-1 ring-zinc-700/50 mb-6 group-hover:text-white transition-colors">
                    <Play className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Cinematic Web3 Experience</h3>
                  <p className="text-zinc-400 leading-relaxed">
                    We bridge the gap between complex decentralized protocols and consumer-grade UX. Simply connect your wallet via Privy, upload, and stream without touching a single line of code.
                  </p>
                </div>
                <div className="hidden sm:flex flex-1 justify-center relative">
                  <div className="w-full max-w-[250px] h-[180px] rounded-xl bg-zinc-950/80 border border-zinc-700/50 shadow-2xl relative overflow-hidden group-hover:-translate-y-2 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500">
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-zinc-700" />
                      <div className="h-2 w-2 rounded-full bg-zinc-700" />
                      <div className="h-2 w-2 rounded-full bg-zinc-700" />
                    </div>
                    <div className="absolute top-10 inset-x-4 bottom-4 rounded-lg bg-zinc-900 flex items-center justify-center border border-zinc-800 group-hover:border-primary/30 transition-colors">
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-125 transition-transform duration-500">
                        <Play className="h-4 w-4 text-primary ml-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="relative w-full flex flex-col items-center justify-center bg-zinc-950 z-30 pt-40 pb-24">
        
        {/* PREMIUM DIVIDER */}
        <div className="absolute top-0 left-0 w-full h-px z-30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-primary/60 to-transparent blur-[2px]" />
          {/* Soft light pool bleed into the CTA section */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-3/4 h-32 bg-[radial-gradient(ellipse_at_top,rgba(164,25,61,0.1)_0%,transparent_70%)]" />
        </div>

        {/* Dynamic Abstract Background inside CTA */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 opacity-15 mix-blend-overlay">
            <div className="absolute -inset-[200%] w-[400%] h-[400%] animate-noise" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
          </div>
          {/* Glowing Aura */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-primary/30 blur-[200px] mix-blend-screen opacity-50 animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 text-center z-20 w-full mt-10">
          <div className="inline-flex rounded-full bg-zinc-900/80 border border-white/10 px-5 py-2 backdrop-blur-xl mb-10 items-center gap-3 shadow-2xl cursor-default hover:bg-zinc-800 transition-colors">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm font-bold text-zinc-200 tracking-wide">NETWORK FULLY OPERATIONAL</span>
          </div>

          <h2 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl mb-8 leading-tight">
            Ready to own your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">infrastructure?</span>
          </h2>

          <p className="mx-auto max-w-2xl text-xl text-zinc-400 font-light mb-12">
            Connect your Web3 wallet instantly. No emails, no passwords, no vendor lock-in. Just pure decentralized power.
          </p>

          <div className="relative inline-block mt-4">
            {/* Ambient glow behind button */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-64 bg-white/20 blur-3xl rounded-full pointer-events-none" />

            <button
              onClick={login}
              className="group relative inline-flex items-center justify-center rounded-full bg-white px-12 py-6 text-lg font-bold text-zinc-950 shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all hover:bg-zinc-200 hover:shadow-[0_0_80px_rgba(255,255,255,0.6)]"
            >
              Start Streaming Now
              <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= ECOSYSTEM MARQUEE (Before Footer) ================= */}
      <section className="relative w-full bg-black py-16 overflow-hidden flex flex-col justify-center z-20">
        
        {/* PREMIUM DIVIDER */}
        <div className="absolute top-0 left-0 w-full h-px z-30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <div className="flex gap-24 whitespace-nowrap px-10 animate-[marquee_20s_linear_infinite] opacity-40 hover:opacity-100 transition-opacity duration-500 cursor-default">
          {/* Original List */}
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">LIVEPEER</span>
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">IPFS</span>
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">FILECOIN</span>
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">ETHEREUM</span>
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">POLYGON</span>

          {/* Duplicated List for seamless scrolling */}
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">LIVEPEER</span>
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">IPFS</span>
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">FILECOIN</span>
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">ETHEREUM</span>
          <span className="text-2xl font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">POLYGON</span>
        </div>
      </section>

    </div>
  );
}
