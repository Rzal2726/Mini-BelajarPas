"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navbar = () => {
  const pathname = usePathname();

  let navLinks = [
    { href: "#manfaat", label: "Manfaat" },
    { href: "#carakerja", label: "Cara Kerja" },
    { href: "#tips", label: "Tips" },
  ];

  return (
    <header className="sticky top-0 z-50">
      <nav className="min-h-[80px] grid grid-cols-3 items-center border-b-2 border-slate-700 bg-white px-5 py-3 shadow-[4px_4px_0px_0px_rgba(51,65,85,1)]">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 justify-self-start"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-slate-700 bg-quiz-primary text-lg font-extrabold text-white shadow-[2px_2px_0px_0px_rgba(51,65,85,1)] transition-transform group-hover:-rotate-6">
            🎓
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-xl sm:text-xl font-extrabold tracking-tight text-slate-800 leading-none">
              Belajar<span className="text-quiz-accent">Pas</span>
            </span>
            {/* <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Cek Gaya Belajar
            </span> */}
          </div>
        </Link>

        {/* Center: Nav Links */}
        {/* <ul className="flex items-center justify-center gap-3 justify-self-center">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`inline-flex items-center rounded-xl border-2 border-slate-700 px-4 py-2 text-xs sm:text-sm font-extrabold transition-all active:translate-x-0.5 active:translate-y-0.5 ${
                    isActive
                      ? "bg-quiz-success text-slate-900 shadow-[2px_2px_0px_0px_rgba(51,65,85,1)]"
                      : "bg-quiz-accent text-white hover:bg-[#c94722] shadow-[2px_2px_0px_0px_rgba(51,65,85,1)]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul> */}

        {/* Right: Empty Spacer to Balance the 3-Column Grid */}
        <div aria-hidden="true" />
      </nav>
    </header>
  );
};
