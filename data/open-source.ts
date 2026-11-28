import type { Tint } from "@/lib/tints";

export interface OpenSourceItem {
  tint: Tint;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  url?: string;
}

export const openSource: OpenSourceItem[] = [
  {
    title: "React Haiku",
    tint: "sky",
    kind: "Open source",
    description:
      "Contributed ErrorBoundary to a 1k★ hooks library: catch, log, retry. No crashed apps.",
    tags: ["React", "TypeScript"],
    url: "https://github.com/DavidHDev/react-haiku",
  },
  {
    title: "Fastree",
    tint: "amber",
    kind: "CLI · npm",
    description:
      "Scaffold a whole project from one JSON file.",
    tags: ["Node.js", "CLI"],
    url: "https://github.com/iamabhay17/fastree-cli",
  },
  {
    title: "FlexForm",
    tint: "violet",
    kind: "Side project",
    description:
      "Drag-and-drop validated forms, export clean code.",
    tags: ["React", "shadcn/ui", "Zod"],
    url: "https://github.com/iamabhay17/flex-form",
  },
];

export const education: {
  kind: "Degree" | "Certification";
  title: string;
  org: string;
  period: string;
  tint: Tint;
}[] = [
  {
    kind: "Degree",
    title: "B.Tech, Computer Science",
    org: "Uttarakhand Technical University",
    period: "2019 — 2023",
    tint: "sky",
  },
  {
    kind: "Certification",
    title: "MongoDB Associate Developer",
    org: "MongoDB University",
    period: "Certified",
    tint: "emerald",
  },
];
