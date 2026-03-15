"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[52px] py-[18px] transition-all duration-300 border-b ${
        scrolled
          ? "bg-bg/90 backdrop-blur-xl border-border"
          : "bg-transparent border-transparent"
      }`}
    >
      {/* Logo */}
      <div
        style={{ fontFamily: "var(--font-bebas)" }}
        className="text-[26px] tracking-widest text-white"
      >
        GR<span className="text-lime">O</span>WO
      </div>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{ fontFamily: "var(--font-mono)" }}
            className="text-[10px] tracking-[0.12em] uppercase text-[#666] hover:text-lime transition-colors duration-200"
          >
            {link}
          </a>
        ))}
      </div>

      {/* CTA */}
      <button
        style={{ fontFamily: "var(--font-mono)" }}
        className="hidden md:flex items-center gap-2 bg-lime text-bg text-[10px] tracking-[0.1em] uppercase font-bold px-[22px] py-[10px] hover:bg-lime-dim transition-all duration-200 hover:-translate-y-px cursor-none"
      >
        Get Started <ArrowRight size={12} />
      </button>

      {/* Mobile menu toggle */}
      <button
        className="md:hidden text-white cursor-none"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-bg border-b border-border flex flex-col px-[52px] py-6 gap-5 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{ fontFamily: "var(--font-mono)" }}
              className="text-[11px] tracking-[0.12em] uppercase text-[#666] hover:text-lime transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <button
            style={{ fontFamily: "var(--font-mono)" }}
            className="flex items-center gap-2 bg-lime text-bg text-[10px] tracking-[0.1em] uppercase font-bold px-5 py-3 w-fit cursor-none"
          >
            Get Started <ArrowRight size={12} />
          </button>
        </div>
      )}
    </nav>
  );
}
