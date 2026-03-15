import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GROWO — Community Growth & Web3 Infrastructure",
  description:
    "GROWO helps brands and projects build thriving communities from scratch — combining growth strategy, Web3 infrastructure, full-stack development, and data-driven content at every layer.",
  keywords: [
    "community growth",
    "web3",
    "smart contracts",
    "full stack development",
    "social media management",
    "analytics",
    "next.js",
  ],
  openGraph: {
    title: "GROWO — Community Growth & Web3 Infrastructure",
    description:
      "Community growth, Web3 infrastructure, and full-stack development — all under one roof.",
    type: "website",
    url: "https://growohq.com",
  },
  twitter: {
    card: "summary_large_image",
    site: "@growohq",
    creator: "@growohq",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
