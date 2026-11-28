"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { GitBranch, KeyRound, Sparkles } from "lucide-react";
import * as Fade from "@/components/motion/fade";
import { SectionHeading } from "@/components/molecules/section-heading";
import { SpotlightCard } from "@/components/molecules/spotlight-card";
import { cn } from "@/lib/utils";
import { tints, type Tint } from "@/lib/tints";
import { AuroraShader } from "@/components/molecules/aurora-shader";

/* -------------------------------------------------------------------------- */
/*  Shared card shell                                                         */
/* -------------------------------------------------------------------------- */

function ShowcaseCard({
  title,
  caption,
  tag,
  tint,
  icon: Icon,
  className,
  children,
}: {
  title: string;
  caption: string;
  tag: string;
  tint: Tint;
  icon: React.ElementType;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <SpotlightCard tint={tint} tintOnHover className={cn("flex h-full flex-col p-2", className)}>
      {/* Artwork: the colour lives here, not on the card */}
      <div
        className={cn(
          "relative isolate h-44 overflow-hidden rounded-lg border bg-card md:h-48",
          tints[tint].border,
        )}
      >
        <AuroraShader
          colors={tints[tint].shader}
          intensity={1.1}
          falloff={false}
          fill={0.75}
          className="absolute inset-0 -z-10 size-full"
        />
        {children}
      </div>
      <div className="flex flex-1 flex-col gap-1 px-3 pt-4 pb-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-label-md text-foreground">
            <Icon className={cn("size-4", tints[tint].text)} aria-hidden="true" />
            {title}
          </h3>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 font-mono text-paragraph-xs",
              tints[tint].chip,
            )}
          >
            {tag}
          </span>
        </div>
        <p className="text-paragraph-sm text-muted-foreground">{caption}</p>
      </div>
    </SpotlightCard>
  );
}

/** Runs a looping step counter only while the element is on screen. */
function useLoop(steps: number, interval: number) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setStep((s) => (s + 1) % steps), interval);
    return () => clearInterval(id);
  }, [inView, reduce, steps, interval]);

  return { ref, step: reduce ? steps - 1 : step };
}

/* -------------------------------------------------------------------------- */
/*  1. AI App Builder — a prompt types itself, then an app assembles          */
/* -------------------------------------------------------------------------- */

const PROMPTS = [
  "Build a leave request app",
  "Add a manager approval step",
  "Show a dashboard of requests",
];

function AppBuilderDemo() {
  // 0–39 typing ticks, then 40–59 the app is shown
  const { ref, step } = useLoop(60, 90);
  const [round, setRound] = React.useState(0);
  const prompt = PROMPTS[round % PROMPTS.length];
  const typed = prompt.slice(0, Math.min(prompt.length, step));
  const built = step >= prompt.length + 4;

  React.useEffect(() => {
    if (step === 59) setRound((r) => r + 1);
  }, [step]);

  return (
    <div ref={ref} className="absolute inset-0 flex flex-col gap-3 p-4">
      <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 shadow-xs">
        <Sparkles className="size-3.5 shrink-0 text-violet-700 dark:text-violet-400" aria-hidden="true" />
        <span className="truncate font-mono text-paragraph-xs text-foreground">
          {typed}
          <span className="ml-px inline-block h-3 w-px translate-y-0.5 animate-pulse bg-foreground" />
        </span>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-2">
        <AnimatePresence mode="popLayout">
          {built &&
            [
              "col-span-2 row-span-2",
              "col-span-1",
              "col-span-1",
              "col-span-3",
            ].map((span, i) => (
              <motion.div
                key={`${round}-${i}`}
                initial={{ opacity: 0, scale: 0.95, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ delay: i * 0.08, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "flex flex-col justify-end gap-1.5 rounded-md border border-border bg-card p-2",
                  span,
                )}
              >
                <div className="h-1.5 w-2/3 rounded-full bg-muted-foreground/25" />
                <div className="h-1.5 w-1/3 rounded-full bg-muted-foreground/15" />
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Workflow engine — a run travels a branching flow                       */
/* -------------------------------------------------------------------------- */

const NODES = [
  { id: "trigger", label: "Leave filed", x: 14, y: 50 },
  { id: "check", label: "Days > 3?", x: 40, y: 50 },
  { id: "yes", label: "Manager", x: 68, y: 24 },
  { id: "no", label: "Auto-approve", x: 68, y: 76 },
  { id: "done", label: "Notify", x: 90, y: 50 },
] as const;

const EDGES = [
  ["trigger", "check"],
  ["check", "yes"],
  ["check", "no"],
  ["yes", "done"],
  ["no", "done"],
] as const;

function WorkflowDemo() {
  // 8 steps per run; alternate branch every run
  const { ref, step } = useLoop(16, 550);
  const branch = step < 8 ? "yes" : "no";
  const s = step % 8;
  const path = ["trigger", "check", branch, "done"];
  const reached = path.slice(0, Math.min(path.length, Math.floor(s / 2) + 1));

  const pos = (id: string) => NODES.find((n) => n.id === id)!;
  const edgeActive = (a: string, b: string) =>
    reached.includes(a) && reached.includes(b);

  return (
    <div ref={ref} className="absolute inset-0">
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {EDGES.map(([a, b]) => {
          const p = pos(a);
          const q = pos(b);
          const active = edgeActive(a, b);
          return (
            <line
              key={`${a}-${b}`}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              vectorEffect="non-scaling-stroke"
              className={cn(
                "transition-[stroke,stroke-width] duration-300",
                active ? "stroke-sky-600 dark:stroke-sky-400" : "stroke-border",
              )}
              strokeWidth={active ? 1.5 : 1}
              strokeDasharray={active ? "0" : "3 3"}
            />
          );
        })}
      </svg>
      {NODES.map((n) => {
        const active = reached.includes(n.id);
        const current = reached[reached.length - 1] === n.id;
        return (
          <div
            key={n.id}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border px-2 py-1 font-mono text-[0.625rem] transition-all duration-300 md:text-paragraph-xs",
              active
                ? "border-sky-600/40 bg-card text-foreground shadow-sm"
                : "border-border bg-card/80 text-muted-foreground",
              current && "ring-2 ring-sky-500/25",
            )}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            {n.label}
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. RBAC on bitsets — flip bits, watch the check resolve                   */
/* -------------------------------------------------------------------------- */

const PERMS = ["read", "create", "edit", "delete", "share", "admin"] as const;
const REQUIRED = 1 << 2; // edit

function RbacDemo() {
  const [mask, setMask] = React.useState(0b000011);
  const allowed = (mask & REQUIRED) === REQUIRED;

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4">
      <div className="grid grid-cols-3 gap-1.5">
        {PERMS.map((perm, i) => {
          const on = (mask >> i) & 1;
          return (
            <button
              key={perm}
              type="button"
              aria-pressed={!!on}
              onClick={() => setMask((m) => m ^ (1 << i))}
              className={cn(
                "flex items-center justify-between gap-1 rounded-md border px-2 py-1.5 font-mono text-paragraph-xs transition-colors duration-150 active:scale-[0.97]",
                on
                  ? "border-emerald-500/40 bg-emerald-500/10 text-foreground"
                  : "border-border bg-card/50 text-muted-foreground hover:text-foreground",
                i === 2 && "ring-1 ring-emerald-500/40",
              )}
            >
              {perm}
              <span className={on ? "text-emerald-700 dark:text-emerald-400" : ""}>{on}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-1 font-mono text-paragraph-xs">
        <div className="flex justify-between text-muted-foreground">
          <span>role</span>
          <span className="tabular-nums text-foreground">
            {mask.toString(2).padStart(6, "0").split("").reverse().join("")}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">can(edit)</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={String(allowed)}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className={cn(
                "rounded px-1.5",
                allowed ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
              )}
            >
              {allowed ? "allowed" : "denied"}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. Numbers                                                                */
/* -------------------------------------------------------------------------- */

/** Achievements not already shown by the demos above. */
const POSTER: { value: string; label: string; tint: Tint }[] = [
  { value: "0→1", label: "Founding engineer, acquired by HROne", tint: "emerald" },
  { value: "3+", label: "Years shipping to production", tint: "sky" },
  { value: "5+", label: "Production API templates", tint: "violet" },
  { value: "1k★", label: "OSS library I contributed to", tint: "amber" },
];

function PosterCard() {
  return (
    <SpotlightCard tint="amber" tintOnHover className="grid h-full grid-cols-2">
      {POSTER.map((item, i) => (
        <div
          key={item.label}
          className={cn(
            "flex min-h-28 flex-col justify-between gap-3 p-4 sm:min-h-36 sm:p-5 md:min-h-40",
            i % 2 === 0 && "border-r border-border",
            i < 2 && "border-b border-border",
          )}
        >
          <span
            className={cn(
              "text-[2rem] leading-none font-semibold tracking-[-0.04em] tabular-nums sm:text-[2.5rem] md:text-[3rem]",
              tints[item.tint].text,
            )}
          >
            {item.value}
          </span>
          <span className="text-subheading-2xs uppercase text-muted-foreground md:text-subheading-xs">
            {item.label}
          </span>
        </div>
      ))}
    </SpotlightCard>
  );
}

/* -------------------------------------------------------------------------- */

export function HighlightsSection() {
  return (
    <section>
      <SectionHeading title="Selected work" />
      <div className="grid gap-3 md:grid-cols-6">
        <Fade.Item className="md:col-span-4">
          <ShowcaseCard
            title="AI App Builder"
            tag="HROne"
            tint="violet"
            icon={Sparkles}
            caption="Describe an app, get a working one. Build time went from hours to minutes."
          >
            <AppBuilderDemo />
          </ShowcaseCard>
        </Fade.Item>
        <Fade.Item className="md:col-span-2">
          <ShowcaseCard
            title="RBAC on bitsets"
            tag="try it"
            tint="emerald"
            icon={KeyRound}
            caption="Multi-tenant permissions resolved in under a millisecond."
          >
            <RbacDemo />
          </ShowcaseCard>
        </Fade.Item>
        <Fade.Item className="md:col-span-3">
          <ShowcaseCard
            title="Workflow engine"
            tag="HROne"
            tint="sky"
            icon={GitBranch}
            caption="Async, conditional and branching flows for teams who don't write code."
          >
            <WorkflowDemo />
          </ShowcaseCard>
        </Fade.Item>
        <Fade.Item className="md:col-span-3 [&>*]:h-full">
          <PosterCard />
        </Fade.Item>
      </div>
    </section>
  );
}
