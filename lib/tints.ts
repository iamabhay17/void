/**
 * Accent tints for cards, chips, icons and shader art.
 *
 * Several hues keep the site vibrant; each is a step darker than Tailwind's
 * mid-tones so it reads rich in light mode and doesn't glare in dark mode.
 * Class strings are written in full so Tailwind can see them.
 *
 * - surface / border:  the card wash (Selected work shows these on hover only)
 * - borderHover:       border colour on hover
 * - text / chip:       icons, labels, tags
 * - glow:              cursor spotlight colour
 * - shader:            three RGB stops for <AuroraShader colors={...} />
 */
export type Tint = "emerald" | "sky" | "violet" | "amber" | "rose";

type RGB = [number, number, number];

export const tints: Record<
  Tint,
  {
    surface: string;
    border: string;
    borderHover: string;
    text: string;
    chip: string;
    glow: string;
    shader: [RGB, RGB, RGB];
  }
> = {
  emerald: {
    surface: "bg-emerald-700/[0.05] dark:bg-emerald-500/[0.07]",
    border: "border-emerald-800/15 dark:border-emerald-500/20",
    borderHover: "hover:border-emerald-700/30 dark:hover:border-emerald-500/30",
    text: "text-emerald-700 dark:text-emerald-400",
    chip: "bg-emerald-700/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
    glow: "oklch(0.6 0.14 163 / 0.16)",
    shader: [
      [0.02, 0.6, 0.4],
      [0.03, 0.55, 0.58],
      [0.2, 0.72, 0.35],
    ],
  },
  sky: {
    surface: "bg-sky-700/[0.05] dark:bg-sky-500/[0.07]",
    border: "border-sky-800/15 dark:border-sky-500/20",
    borderHover: "hover:border-sky-700/30 dark:hover:border-sky-500/30",
    text: "text-sky-700 dark:text-sky-400",
    chip: "bg-sky-700/10 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300",
    glow: "oklch(0.62 0.13 235 / 0.16)",
    shader: [
      [0.05, 0.45, 0.85],
      [0.08, 0.68, 0.82],
      [0.3, 0.38, 0.92],
    ],
  },
  violet: {
    surface: "bg-violet-700/[0.05] dark:bg-violet-500/[0.07]",
    border: "border-violet-800/15 dark:border-violet-500/20",
    borderHover: "hover:border-violet-700/30 dark:hover:border-violet-500/30",
    text: "text-violet-700 dark:text-violet-400",
    chip: "bg-violet-700/10 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300",
    glow: "oklch(0.58 0.18 293 / 0.16)",
    shader: [
      [0.42, 0.22, 0.9],
      [0.7, 0.28, 0.85],
      [0.28, 0.35, 0.95],
    ],
  },
  amber: {
    surface: "bg-amber-700/[0.06] dark:bg-amber-500/[0.07]",
    border: "border-amber-800/15 dark:border-amber-500/20",
    borderHover: "hover:border-amber-700/30 dark:hover:border-amber-500/30",
    text: "text-amber-700 dark:text-amber-400",
    chip: "bg-amber-700/10 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
    glow: "oklch(0.72 0.15 75 / 0.18)",
    shader: [
      [0.92, 0.55, 0.08],
      [0.9, 0.35, 0.18],
      [0.88, 0.72, 0.18],
    ],
  },
  rose: {
    surface: "bg-rose-700/[0.05] dark:bg-rose-500/[0.07]",
    border: "border-rose-800/15 dark:border-rose-500/20",
    borderHover: "hover:border-rose-700/30 dark:hover:border-rose-500/30",
    text: "text-rose-700 dark:text-rose-400",
    chip: "bg-rose-700/10 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300",
    glow: "oklch(0.62 0.18 12 / 0.16)",
    shader: [
      [0.9, 0.2, 0.35],
      [0.85, 0.3, 0.6],
      [0.95, 0.45, 0.3],
    ],
  },
};

/** Hero aurora: a vivid mix across the palette. */
export const heroAurora: [RGB, RGB, RGB] = [
  [0.02, 0.62, 0.42],
  [0.08, 0.5, 0.88],
  [0.48, 0.25, 0.92],
];
