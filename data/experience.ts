import cosmoLogo from "@/assets/cosmo-logo.png";
import hroneLogo from "@/assets/hrone-logo.webp";
import { StaticImageData } from "next/image";

interface ExperienceItem {
  period: string;
  title: string;
  company: string;
  companyUrl?: string;
  skills: string[];
  description?: string;
  highlights?: string[];
  logo: StaticImageData;
}

export const experiences: ExperienceItem[] = [
  {
    period: "Since June 2025",
    title: "Software Engineer 2 (Platform)",
    company: "HROne",
    companyUrl: "https://www.hrone.cloud",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "MongoDB",
      "Redis",
      "AWS",
    ],
    description:
      "Own architecture for the no-code CMS platform. My component and rendering patterns are used org-wide.",
    highlights: [
      "AI App Builder: real-time editor + conversational AI. Hours to minutes.",
      "Visual workflow engine with async, conditional and branching steps.",
      "RBAC on Redis bitsets: sub-millisecond checks across tenants.",
    ],
    logo: hroneLogo,
  },
  {
    period: "2023 — 2025",
    title: "Founding Engineer",
    company: "Cosmocloud",
    companyUrl: "https://www.cosmocloud.io",
    skills: [
      "React",
      "TypeScript",
      "FastAPI",
      "AWS",
      "Python",
      "MongoDB",
      "Redis",
    ],
    description:
      "Early engineer on a no-code backend platform, later acquired by HROne.",
    highlights: [
      "5+ API builder templates, incl. Gemini vector search.",
      "Dynamic RBAC and per-plan rate limiting.",
      "Billing for multi-user orgs, coupons and quotas.",
      "Multi-env deployments, secrets, and 10+ workflow nodes.",
    ],
    logo: cosmoLogo,
  },
  {
    period: "2019 — 2021",
    title: "Software Engineer Intern",
    company: "Cosmocloud",
    companyUrl: "https://www.cosmocloud.io",
    skills: ["React", "TypeScript", "FastAPI", "AWS", "Python"],

    description:
      "Built Environments and Secrets to simplify API development and testing.",
    logo: cosmoLogo,
  },
];
