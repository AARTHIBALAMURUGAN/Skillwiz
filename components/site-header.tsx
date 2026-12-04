"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#07366f]/95 px-4 py-2.5 text-white shadow-lg shadow-slate-950/15 backdrop-blur-md md:px-6">
        <Link href="/" aria-label="SkillKwiz home" className="flex shrink-0 items-center gap-2.5">
          <Image src="/images/logo.png" alt="" width={48} height={48} priority className="h-10 w-10 object-contain sm:h-11 sm:w-11" />
          <span className="text-lg font-bold tracking-tight sm:text-xl">Skill<span className="text-[#f6c648]">Kwiz</span></span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10 ${pathname === href ? "text-[#ffd75b]" : "text-white/90"}`}>
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link href="/signup" className="inline-flex rounded-full bg-[#f73e5d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#dd2d4c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07366f]">Sign Up</Link>
        </div>

        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen}>
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {isMenuOpen && <div className="absolute inset-x-0 top-[calc(100%+0.5rem)] flex flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-3 text-slate-800 shadow-xl md:hidden">
          {links.map(({ href, label }) => <Link key={href} href={href} onClick={() => setIsMenuOpen(false)} aria-current={pathname === href ? "page" : undefined} className={`rounded-xl px-4 py-3 text-sm font-medium hover:bg-slate-50 ${pathname === href ? "text-blue-800" : "text-slate-700"}`}>{label}</Link>)}
          <Link href="/signup" onClick={() => setIsMenuOpen(false)} className="mt-1 rounded-xl bg-[#f73e5d] px-4 py-3 text-center text-sm font-semibold text-white">Sign Up</Link>
        </div>}
      </nav>
    </header>
  );
}
