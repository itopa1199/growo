import {
  Users,
  TrendingUp,
  BarChart3,
  Code2,
  Link2,
  PenTool,
  Zap,
  Globe,
  Database,
  Shield,
  Cpu,
  Layers,
  Rocket,
  Star,
  CheckCircle2,
  MessageCircle,
  LineChart,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  num: string;
  Icon: LucideIcon;
  name: string;
  desc: string;
  tags: string[];
}

export const services: Service[] = [
  {
    num: "01",
    Icon: Users,
    name: "Community Building",
    desc: "Launch and grow communities from zero — strategy, structure, onboarding flows, and culture design that creates loyal members from day one.",
    tags: ["Discord", "Telegram", "Onboarding", "Culture"],
  },
  {
    num: "02",
    Icon: TrendingUp,
    name: "Growth & Scaling",
    desc: "Systematic scaling playbooks, referral loops, ambassador programs, and retention systems that compound community growth month over month.",
    tags: ["Referrals", "Ambassadors", "Retention"],
  },
  {
    num: "03",
    Icon: BarChart3,
    name: "Analytics Tools",
    desc: "Custom-built dashboards and analytics tools that give you real-time insight into engagement, growth, churn, and ROI across every platform.",
    tags: ["Dashboards", "KPIs", "Real-Time"],
  },
  {
    num: "04",
    Icon: Code2,
    name: "Full-Stack Dev",
    desc: "End-to-end product development with Next.js 14, Node.js, MongoDB, TypeScript and Tailwind — from MVPs to production-grade platforms.",
    tags: ["Next.js", "Node.js", "MongoDB", "TypeScript"],
  },
  {
    num: "05",
    Icon: Link2,
    name: "Smart Contracts & Web3",
    desc: "WalletConnect integration, ERC-20/721 smart contracts, DAO tooling, and Web3 onboarding for communities entering the decentralised space.",
    tags: ["Solidity", "WalletConnect", "DAO", "NFT"],
  },
  {
    num: "06",
    Icon: PenTool,
    name: "Content & Social Media",
    desc: "SEO content, thought leadership, Twitter/X strategy, newsletters, and social media management that positions your brand as a category leader.",
    tags: ["Copywriting", "Twitter/X", "SEO", "Newsletters"],
  },
];

export interface ProcessStep {
  num: string;
  Icon: LucideIcon;
  title: string;
  desc: string;
}

export const processSteps: ProcessStep[] = [
  {
    num: "01",
    Icon: LineChart,
    title: "Discovery & Audit",
    desc: "We map your goals, audience, existing assets, and gaps. Full community and technical audit.",
  },
  {
    num: "02",
    Icon: Layers,
    title: "Strategy Blueprint",
    desc: "A tailored growth playbook covering product, content, and community architecture.",
  },
  {
    num: "03",
    Icon: Rocket,
    title: "Build & Launch",
    desc: "We build the tools, platforms, and content systems — then go live with your community.",
  },
  {
    num: "04",
    Icon: TrendingUp,
    title: "Scale & Optimise",
    desc: "Ongoing analytics, iteration sprints, and growth levers to keep momentum compounding.",
  },
];

export interface StackItem {
  Icon: LucideIcon;
  name: string;
}

export const stackItems: StackItem[] = [
  { Icon: Zap,          name: "Next.js" },
  { Icon: Code2,        name: "TypeScript" },
  { Icon: Cpu,          name: "Node.js" },
  { Icon: Database,     name: "MongoDB" },
  { Icon: Layers,       name: "Tailwind" },
  { Icon: Globe,        name: "Socket.io" },
  { Icon: Shield,       name: "Solidity" },
  { Icon: Link2,        name: "WalletConnect" },
  { Icon: Rocket,       name: "Vercel" },
  { Icon: Star,         name: "Railway" },
  { Icon: CheckCircle2, name: "Firebase" },
  { Icon: MessageCircle,name: "Resend" },
];

export const marqueeItems = [
  "Community Growth",
  "Web3 & Smart Contracts",
  "Full-Stack Development",
  "Analytics Tools",
  "Content Strategy",
  "Social Media Management",
  "Wallet Connect",
  "Next.js & Node.js",
];

export const stats = [
  { num: "50+", label: "Communities Built" },
  { num: "12+", label: "Web3 Integrations" },
  { num: "3×",  label: "Avg Growth Rate" },
];

export const navLinks = ["Services", "Process", "Stack", "Work"];

export const socialLinks = {
  twitter: "https://x.com/growohq",
  github: "#",
  discord: "#",
};
