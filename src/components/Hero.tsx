"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { stats } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex flex-col justify-center px-[52px] pt-[120px] pb-[80px] overflow-hidden"
    >
      {/* Tag */}
      <div
        style={{
          fontFamily: "var(--font-mono)",
          animationDelay: "0.2s",
        }}
        className="animate-fade-up flex items-center gap-3 text-lime text-[10px] tracking-[0.2em] uppercase mb-6"
      >
        <span className="live-dot" />
        Community-first infrastructure
      </div>

      {/* Title */}
      <h1
        style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(72px, 11vw, 148px)",
          lineHeight: 0.92,
          letterSpacing: "0.01em",
          animationDelay: "0.35s",
        }}
        className="animate-fade-up text-white"
      >
        BUILD.
        <br />
        <span className="text-lime">GROW.</span>
        <br />
        <span
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.22)",
            color: "transparent",
          }}
        >
          SCALE.
        </span>
      </h1>

      {/* Subtitle */}
      <p
        style={{ animationDelay: "0.5s" }}
        className="animate-fade-up max-w-[520px] text-[15px] leading-[1.75] text-[#666] mt-7"
      >
        GROWO helps brands and projects build thriving communities from scratch
        — combining growth strategy, Web3 infrastructure, full-stack development,
        and data-driven content at every layer.
      </p>

      {/* CTAs */}
      <div
        style={{ animationDelay: "0.65s" }}
        className="animate-fade-up flex flex-wrap gap-3 mt-11"
      >
        <button
          style={{ fontFamily: "var(--font-mono)" }}
          className="flex items-center gap-2 bg-lime text-bg text-[11px] tracking-[0.1em] uppercase font-bold px-9 py-4 hover:bg-lime-dim transition-all duration-200 hover:-translate-y-0.5 cursor-none"
        >
          Start a Project <ArrowRight size={14} />
        </button>
        <button
          style={{ fontFamily: "var(--font-mono)" }}
          className="flex items-center gap-2 border border-border text-white text-[11px] tracking-[0.1em] uppercase px-9 py-4 hover:border-lime hover:text-lime transition-all duration-200 cursor-none"
        >
          View Services <ChevronDown size={14} />
        </button>
      </div>

      {/* Stats */}
      <div
        style={{ animationDelay: "0.8s" }}
        className="animate-fade-left absolute right-[52px] bottom-[100px] flex flex-col gap-5 hidden lg:flex"
      >
        {stats.map((s) => (
          <div key={s.label} className="border-l-2 border-lime pl-4">
            <div
              style={{ fontFamily: "var(--font-bebas)" }}
              className="text-[38px] text-white leading-none"
            >
              {s.num}
            </div>
            <div
              style={{ fontFamily: "var(--font-mono)" }}
              className="text-[9px] text-[#666] tracking-[0.1em] uppercase mt-0.5"
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
