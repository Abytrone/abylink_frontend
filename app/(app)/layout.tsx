"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  User, 
  Settings, 
  Video, 
  HardDrive,
  Menu,
  X,
  LogOut,
  Bell,
  Play
} from "lucide-react";
import { useAppAuth } from "@/hooks/useAppAuth";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { logout, user } = useAppAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "My Media", href: "/media", icon: Video },
    { name: "Storage", href: "/storage", icon: HardDrive },
    { name: "Profile", href: "/profile", icon: User },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="flex h-[100dvh] w-full bg-zinc-950 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-zinc-950 border-r border-white/5 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:block ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Sidebar Header */}
          <div className="flex h-16 shrink-0 items-center px-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary border border-primary/30 transition-transform group-hover:scale-105 shadow-[0_0_15px_rgba(164,25,61,0.2)]">
                <Play className="h-5 w-5 fill-current" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
                Aby<span className="text-primary">Link</span>
              </span>
            </Link>
            <button 
              className="ml-auto lg:hidden text-zinc-400 hover:text-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/20" 
                      : "text-zinc-400 hover:bg-zinc-900/50 hover:text-white border border-transparent"
                  }`}
                >
                  <item.icon className={`h-5 w-5 ${isActive ? "text-primary" : "text-zinc-500 group-hover:text-zinc-300"}`} />
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Sidebar Footer / User */}
          <div className="p-4 border-t border-white/5">
            <button 
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-zinc-400 hover:bg-zinc-900/50 hover:text-red-400 transition-all border border-transparent"
            >
              <LogOut className="h-5 w-5 opacity-70" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden relative">
        {/* Topbar */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/5 bg-zinc-950/80 px-4 sm:px-6 lg:px-8 backdrop-blur-md z-30">
          <button 
            className="lg:hidden text-zinc-400 hover:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex flex-1 items-center justify-end gap-6">
            <button className="text-zinc-400 hover:text-white transition-colors relative">
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-primary animate-pulse" />
              <Bell className="h-5 w-5" />
            </button>
            <div className="h-6 w-px bg-white/10" />
            <Link href="/profile" className="flex items-center gap-3 group">
              <div className="flex flex-col items-end hidden sm:block">
                <span className="text-sm font-medium text-white">
                  {user ? (('wallet' in user && user.wallet) ? `${user.wallet.address.slice(0,6)}...${user.wallet.address.slice(-4)}` : `${(user as {id?: string}).id?.slice(0,6)}...${(user as {id?: string}).id?.slice(-4)}`) : "Guest"}
                </span>
                <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Free Tier</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center overflow-hidden group-hover:border-primary/50 transition-colors shadow-inner">
                <User className="h-5 w-5 text-zinc-400 group-hover:text-primary transition-colors" />
              </div>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-black p-4 sm:p-6 lg:p-8 relative">
          {/* subtle radial glow behind the content to give it depth */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/5 blur-[120px] pointer-events-none" />
          
          <div className="relative z-10 w-full mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
