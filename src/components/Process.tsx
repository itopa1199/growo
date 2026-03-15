"use client";

import { ArrowRight } from "lucide-react";
import { processSteps } from "@/lib/data";
import { useReveal } from "@/lib/useReveal";

export default function Process() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="process"
      className="relative z-10 px-[52px] py-[110px] bg-surface border-t border-b border-border"
    >
      {/* Label */}
      <div
        style={{ fontFamily: "var(--font-mono)" }}
        className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-lime uppercase mb-4"
      >
        <span className="text-[#444]">//</span> How It Works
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
        THE{" "}
        <span
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.18)",
            color: "transparent",
          }}
        >
          PROCESS
        </span>
      </h2>

      {/* Steps */}
      <div
        ref={ref}
        className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-border"
      >
        {processSteps.map((step, i) => {
          const Icon = step.Icon;
          return (
            <div
              key={step.num}
              className={`relative p-[42px_30px] group transition-colors duration-250 hover:bg-surface2 ${
                i < processSteps.length - 1 ? "border-r border-border" : ""
              }`}
            >
              {/* Big number */}
              <div
                style={{ fontFamily: "var(--font-bebas)" }}
                className="text-[58px] text-border leading-none mb-5 group-hover:text-lime transition-colors duration-300"
              >
                {step.num}
              </div>

              {/* Icon */}
              <div className="text-lime mb-3">
                <Icon size={20} />
              </div>

              {/* Title */}
              <div className="text-[15px] font-semibold text-white mb-2.5">
                {step.title}
              </div>

              {/* Desc */}
              <p className="text-[13px] leading-[1.6] text-[#555]">{step.desc}</p>

              {/* Arrow connector */}
              {i < processSteps.length - 1 && (
                <div className="hidden lg:flex absolute -right-[11px] top-12 w-[22px] h-[22px] items-center justify-center bg-surface z-10">
                  <ArrowRight size={13} color="#BEFF00" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
