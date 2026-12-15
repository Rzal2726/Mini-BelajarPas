"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navbar = () => {
  const pathname = usePathname();

  const navLinks = [{ href: "/demo", label: "Buka Demo" }];

  return (
    <header className="sticky absolute top-0 z-50 px-4 py-4 max-w-5xl">
      <nav className="min-h-[80px] mx-auto flex items-center justify-between rounded-2xl border-2 border-slate-700 bg-white px-5 py-3 shadow-[4px_4px_0px_0px_rgba(51,65,85,1)]">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-slate-700 bg-quiz-primary text-lg font-extrabold text-white shadow-[2px_2px_0px_0px_rgba(51,65,85,1)] transition-transform group-hover:-rotate-6">
            🎓
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-800 leading-none">
              Belajar<span className="text-quiz-accent">Pas</span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Cek Gaya Belajar
            </span>
          </div>
        </Link>
      </nav>
    </header>
  );
};
