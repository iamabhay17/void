"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { tints, type Tint } from "@/lib/tints";

/**
 * Card with a soft glow that follows the cursor.
 * Pointer position is written to CSS vars, so there are no React re-renders.
 */
export function SpotlightCard({
  className,
  children,
  as: Component = "div",
  tint,
  tintOnHover = false,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
  /** Optional accent: tints the surface, border and cursor glow. */
  tint?: Tint;
  /** Keep the card neutral; the tint shows only as the cursor glow. */
  tintOnHover?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}) {
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      onPointerMove={onPointerMove}
      className={cn(
        "group/spot relative isolate overflow-hidden rounded-xl border bg-card transition-[border-color,background-color] duration-300",
        tint && !tintOnHover ? tints[tint].border : "border-border",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            `radial-gradient(${tintOnHover ? 260 : 420}px circle at var(--x, 50%) var(--y, 50%), ${tint ? tints[tint].glow : "color-mix(in oklab, var(--foreground) 7%, transparent)"}, transparent 45%)`,
        }}
      />
      {tint && !tintOnHover && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 -z-20",
            tints[tint].surface,
          )}
        />
      )}
      {children}
    </Component>
  );
}
