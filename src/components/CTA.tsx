import { ArrowRight, Rocket } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative z-10 px-[52px] py-[110px] bg-lime overflow-hidden">
      {/* Watermark */}
      <div
        aria-hidden
        style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "38vw",
          lineHeight: 1,
          bottom: "-60px",
          left: "-10px",
        }}
        className="absolute pointer-events-none text-black/[0.05] tracking-[-0.02em] whitespace-nowrap select-none"
      >
        G
      </div>

      <div className="relative z-10">
        {/* Label */}
        <div
          style={{ fontFamily: "var(--font-mono)" }}
          className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-black/40 mb-5"
        >
          <Rocket size={12} /> Ready to grow?
        </div>

        {/* Title */}
        <h2
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(50px, 8vw, 96px)",
            lineHeight: 0.95,
          }}
          className="text-bg mb-10"
        >
          LET&apos;S BUILD
          <br />
          SOMETHING
          <br />
          BIG.
        </h2>

        {/* CTA */}
        <button
          style={{ fontFamily: "var(--font-mono)" }}
          className="inline-flex items-center gap-2.5 bg-bg text-lime text-[11px] tracking-[0.1em] uppercase font-bold px-11 py-[17px] hover:bg-surface transition-all duration-200 hover:-translate-y-0.5 cursor-none"
        >
          Start a Conversation <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}
