"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Send } from "lucide-react";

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
          ? "backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="#home" className="flex items-center gap-3">
          <img src="/shotlab_logo.png" alt="SHOTLAB" className="h-7 block" />
          <span className="sr-only">SHOTLAB</span>
        </Link>

        {/* Desktop nav */}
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

        {/* Telegram button (desktop + mobile) */}
        <a
          href="https://t.me/thegirya"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 bg-yellow-400 text-black px-4 py-2 rounded-xl text-sm font-semibold hover:shadow-[0_0_15px_rgba(255,238,19,0.5)] hover:scale-105 transition-all"
        >
          <Send className="h-4 w-4" /> Telegram
        </a>
      </div>

      {/* Mobile nav under header */}
      <nav className="md:hidden flex items-center justify-center gap-4 py-3 text-sm border-t border-zinc-800">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="px-2 py-1 hover:opacity-80">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
