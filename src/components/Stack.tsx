"use client";

import { stackItems } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";

export default function Stack() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="stack" className="relative z-10 px-[52px] py-[110px]">
      {/* Label */}
      <div
        style={{ fontFamily: "var(--font-mono)" }}
        className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-lime uppercase mb-4"
      >
        <span className="text-[#444]">//</span> Technology
      </div>

      {/* Title */}
      <h2
        style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(40px, 5.5vw, 74px)",
          lineHeight: 0.95,
        }}
        className="text-white mb-16"
      >
        OUR{" "}
        <span
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.18)",
            color: "transparent",
          }}
        >
          STACK
        </span>
      </h2>

      {/* Grid */}
      <div
        ref={ref}
        className="reveal grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-px bg-border border border-border"
      >
        {stackItems.map((s) => {
          const Icon = s.Icon;
          return (
            <div
              key={s.name}
              className="group bg-bg flex flex-col items-center justify-center py-7 px-5 cursor-default transition-colors duration-200 hover:bg-surface2"
            >
              <div className="text-[#444] group-hover:text-lime transition-colors duration-200 mb-2.5">
                <Icon size={22} />
              </div>
              <div
                style={{ fontFamily: "var(--font-mono)" }}
                className="text-[9px] tracking-[0.1em] uppercase text-[#555] group-hover:text-lime transition-colors duration-200"
              >
                {s.name}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
