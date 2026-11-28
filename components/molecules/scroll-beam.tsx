"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Timeline rail: a faint vertical line with a beam that fills as the
 * list scrolls through the viewport. Children render to the right.
 */
export function ScrollBeam({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  const height = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative pl-14">
      <div
        aria-hidden="true"
        className="absolute left-[18px] top-6 bottom-6 w-px bg-border"
      >
        <motion.div
          style={{ height }}
          className="w-full origin-top rounded-full bg-linear-to-b from-primary/0 via-primary/70 to-primary"
        />
      </div>
      {children}
    </div>
  );
}

/** Dot that sits on the rail, aligned with an entry's title. */
export function BeamDot() {
  return (
    <span
      aria-hidden="true"
      className="absolute -left-4 top-[2.15rem] flex size-[11px] items-center justify-center rounded-full border border-border bg-background md:-left-6 md:top-[2.65rem]"
    >
      <span className="size-1 rounded-full bg-primary/70" />
    </span>
  );
}
