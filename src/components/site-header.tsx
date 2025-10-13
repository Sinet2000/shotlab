"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "#ai", label: "AI" },
  { href: "#threeD", label: "3D" },
  { href: "#tiktok", label: "TikTok" },
  { href: "#reels", label: "Reels" },
  { href: "#common", label: "2D відео" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-950/60 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="#home" className="flex items-center gap-3">
          <img
            src="/shotlab_logo.png"
            alt="SHOTLAB"
            className="h-7 dark:hidden"
          />
          <img
            src="/shotlab_logo-dark.png"
            alt="SHOTLAB"
            className="h-7 hidden dark:block"
          />
          <span className="sr-only">SHOTLAB</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:opacity-80 transition-opacity"
            >
              {l.label}
            </a>
          ))}
        </nav>
        {/* Mobile nav */}
        <nav className="md:hidden flex items-center gap-4 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="py-2">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
