"use client";

import { motion, useReducedMotion } from "motion/react";

/** Words fade (and un-blur) in one after another, once. */
export function TextGenerate({
  text,
  className,
  delay = 0.2,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <p className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          initial={{ opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: delay + i * 0.04, duration: 0.4, ease: "easeOut" }}
          className="inline-block whitespace-pre"
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </p>
  );
}
