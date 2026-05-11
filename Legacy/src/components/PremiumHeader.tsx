"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function PremiumHeader() {
  const pathname = usePathname();

  const items = [
    { href: "/", label: "Home" },
    { href: "/projetos", label: "Projetos" },
    { href: "/projetos#timeline", label: "Timeline" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020b1ddd]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-200">
          FEI Legacy
        </Link>
        <nav className="flex items-center gap-2">
          {items.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith("/projetos"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
                  isActive
                    ? "border border-blue-200/40 bg-blue-500/20 text-blue-100"
                    : "border border-white/15 text-white/75 hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
