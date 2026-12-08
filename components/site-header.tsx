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
    <header className="fixed inset-x-0 top-0 z-50 px-0 pt-0 sm:px-6 sm:pt-3">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between rounded-none rounded-b-[2rem] border border-white/10 bg-[#376395] px-5 py-5 text-white shadow-lg shadow-slate-950/15 backdrop-blur-md sm:rounded-2xl sm:px-4 sm:py-2.5 md:bg-[#07366f]/95 md:px-6">
        <Link href="/" aria-label="SkillKwiz home" className="flex shrink-0 items-center rounded-sm bg-white p-0">
          <Image src="/skillkwiz-logo.svg" alt="SkillKwiz. How much do you know?" width={500} height={125} priority className="h-auto w-[min(190px,calc(100vw-112px))] object-contain sm:w-[230px] md:w-[250px]" />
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
