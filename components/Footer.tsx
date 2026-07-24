import { Play, Globe, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 py-12 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Play className="h-4 w-4 fill-current" />
            </div>
            <span className="text-lg font-bold text-zinc-100">
              Aby<span className="text-primary">Link</span>
            </span>
          </div>
          
          <div className="flex gap-6 text-sm">
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
          </div>

          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors">
              <Globe className="h-5 w-5" />
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              <Mail className="h-5 w-5" />
            </Link>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-zinc-600">
          &copy; {new Date().getFullYear()} AbyLink. All rights reserved. Building the decentralized web.
        </div>
      </div>
    </footer>
  );
}
