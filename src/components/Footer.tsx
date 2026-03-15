import { Twitter, Github, MessageCircle, ExternalLink } from "lucide-react";
import { socialLinks } from "@/lib/data";

const footerLinks = ["Services", "Process", "Stack", "Work", "Contact"];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#0d0d0d] border-t border-border px-[52px] py-[52px]">
      {/* Top row */}
      <div className="flex flex-wrap items-start justify-between gap-8 mb-10">
        {/* Logo */}
        <div
          style={{ fontFamily: "var(--font-bebas)" }}
          className="text-[30px] tracking-[0.1em] text-white"
        >
          GR<span className="text-lime">O</span>WO
        </div>

        {/* Tagline */}
        <p className="text-[13px] text-[#555] leading-[1.6] max-w-[360px]">
          Community growth, Web3 infrastructure, and full-stack development — all
          under one roof.
        </p>

        {/* Social icons */}
        <div className="flex gap-3">
          <a
            href={socialLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X / Twitter"
            className="w-10 h-10 border border-border flex items-center justify-center text-[#555] hover:border-lime hover:text-lime hover:bg-lime/5 transition-all duration-200"
          >
            <Twitter size={15} />
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 border border-border flex items-center justify-center text-[#555] hover:border-lime hover:text-lime hover:bg-lime/5 transition-all duration-200"
          >
            <Github size={15} />
          </a>
          <a
            href={socialLinks.discord}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discord"
            className="w-10 h-10 border border-border flex items-center justify-center text-[#555] hover:border-lime hover:text-lime hover:bg-lime/5 transition-all duration-200"
          >
            <MessageCircle size={15} />
          </a>
          <a
            href="#"
            aria-label="Website"
            className="w-10 h-10 border border-border flex items-center justify-center text-[#555] hover:border-lime hover:text-lime hover:bg-lime/5 transition-all duration-200"
          >
            <ExternalLink size={15} />
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#1a1a1a] pt-8 flex flex-wrap items-center justify-between gap-4">
        {/* Links */}
        <div className="flex flex-wrap gap-7">
          {footerLinks.map((link) => (
            <a
              key={link}
              href={link === "Contact" ? "#contact" : `#${link.toLowerCase()}`}
              style={{ fontFamily: "var(--font-mono)" }}
              className="text-[9px] tracking-[0.1em] uppercase text-[#444] hover:text-lime transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <span
          style={{ fontFamily: "var(--font-mono)" }}
          className="text-[9px] tracking-[0.08em] text-[#333]"
        >
          © {new Date().getFullYear()} GROWO. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
