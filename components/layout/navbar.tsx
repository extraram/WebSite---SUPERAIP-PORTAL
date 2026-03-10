"use client";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 z-50 w-full border-b border-cyan/20 transition-all ${scrolled ? "glass" : "bg-transparent"}`}>
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6">
        <Link href="/" className="font-display text-2xl font-extrabold">Super <span className="text-cyan">AIP</span></Link>
        <div className="hidden gap-6 text-sm text-textSecondary md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-cyan">{link.label}</Link>
          ))}
        </div>
        <Link href="/contact" className="rounded-full bg-gradient-to-r from-blue to-cyan px-5 py-2 text-sm font-semibold">Request Demo</Link>
      </nav>
    </header>
  );
}
