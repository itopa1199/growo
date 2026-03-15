import { Star } from "lucide-react";
import { marqueeItems } from "@/lib/data";

export default function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative z-10 border-t border-b border-border overflow-hidden py-3 bg-surface">
      <div className="marquee-track flex gap-14 w-max">
        {doubled.map((item, i) => (
          <div
            key={i}
            style={{ fontFamily: "var(--font-mono)" }}
            className="flex items-center gap-4 text-[10px] tracking-[0.15em] text-[#555] uppercase whitespace-nowrap"
          >
            {item}
            <Star size={8} fill="#BEFF00" color="#BEFF00" />
          </div>
        ))}
      </div>
    </div>
  );
}
