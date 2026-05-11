"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] border-b border-white/5 bg-black/40 backdrop-blur-md shadow-lg">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-pixel text-xl text-neon-green flex items-center gap-2 drop-shadow-[0_0_8px_rgba(57,255,20,0.4)]">
          <span className="text-white">&gt;</span> CodeChroma
        </Link>
        <nav className="flex items-center gap-6">
          <Link 
            href="/trilha" 
            className={cn(
              "font-sans text-sm tracking-wide transition-colors duration-300",
              pathname === "/trilha" 
                ? "text-neon-green drop-shadow-[0_0_8px_rgba(57,255,20,0.6)]" 
                : "text-zinc-400 hover:text-white"
            )}
          >
            Trilha de Aprendizado
          </Link>
        </nav>
      </div>
    </header>
  );
}
