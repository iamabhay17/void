"use client";

import * as React from "react";
import { useAnimate, useReducedMotion } from "motion/react";
import { Calligraph } from "calligraph";

/**
 * Cycles through phrases. Calligraph morphs shared letters; a wide stagger
 * turns each swap into a slow wave, and a blur on the wrapper softens it.
 * (Calligraph's spring presets top out at ~0.5s, so stagger is the slow lever.)
 */
export function RotatingText({
  words,
  interval = 4200,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [i, setI] = React.useState(0);
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const mounted = React.useRef(false);

  React.useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduce, interval, words.length]);

  React.useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (reduce || !scope.current) return;
    animate(
      scope.current,
      { filter: ["blur(15px)", "blur(0px)"], opacity: [0.7, 1] },
      { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
    );
  }, [i, reduce, animate, scope]);

  return (
    <>
      {/* Screen readers get the full list once, not a ticking region */}
      <span className="sr-only">{words.join(", ")}</span>
      <span
        ref={scope}
        aria-hidden="true"
        className="inline-block will-change-[filter]"
      >
        <Calligraph
          animation="bouncy"
          trend={1}
          stagger={0.05}
          drift={{ x: 4, y: 3 }}
          className={className}
        >
          {words[i]}
        </Calligraph>
      </span>
    </>
  );
}
