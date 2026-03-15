"use client";

import { services } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";

export default function Services() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="relative z-10 px-[52px] py-[110px]">
      {/* Label */}
      <div
        style={{ fontFamily: "var(--font-mono)" }}
        className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-lime uppercase mb-4"
      >
        <span className="text-[#444]">//</span> What We Do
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
        SERVICES
        <br />
        THAT{" "}
        <span
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.18)",
            color: "transparent",
          }}
        >
          SCALE
        </span>
      </h2>

      {/* Grid */}
      <div
        ref={ref}
        className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border"
      >
        {services.map((s) => {
          const Icon = s.Icon;
          return (
            <div key={s.num} className="service-card group relative bg-bg overflow-hidden">
              {/* Hover fill */}
              <div className="absolute inset-0 bg-lime translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-0" />

              <div className="relative z-10 p-[42px_34px]">
                {/* Number */}
                <div
                  style={{ fontFamily: "var(--font-mono)" }}
                  className="text-[10px] tracking-[0.1em] text-lime group-hover:text-bg transition-colors duration-300 mb-6"
                >
                  {s.num}
                </div>

                {/* Icon */}
                <div className="text-lime group-hover:text-bg transition-colors duration-300 mb-5">
                  <Icon size={28} />
                </div>

                {/* Name */}
                <div
                  style={{ fontFamily: "var(--font-bebas)" }}
                  className="text-[26px] tracking-[0.04em] text-white group-hover:text-bg transition-colors duration-300 mb-3"
                >
                  {s.name}
                </div>

                {/* Desc */}
                <p className="text-[13px] leading-[1.65] text-[#666] group-hover:text-bg/70 transition-colors duration-300 mb-6">
                  {s.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{ fontFamily: "var(--font-mono)" }}
                      className="text-[9px] tracking-[0.07em] uppercase border border-border text-[#555] group-hover:text-bg/50 group-hover:border-bg/20 px-[9px] py-1 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
