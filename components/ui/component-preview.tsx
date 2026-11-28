"use client";

import { CodeXmlIcon, EyeIcon, RepeatIcon, Copy, Check, Sparkles } from "lucide-react";
import { useTheme } from "next-themes";
import React, { Suspense, lazy, ComponentType, useMemo, useState } from "react";

import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { SpotlightCard } from "@/components/molecules/spotlight-card";
import { AuroraShader } from "@/components/molecules/aurora-shader";
import { tints, type Tint } from "@/lib/tints";

// ============================================================================
// Loading Skeleton
// ============================================================================

function PreviewSkeleton() {
  return (
    <div className="flex items-center justify-center p-8 min-h-[200px]">
      <div className="flex flex-col items-center gap-3">
        <div className="size-5 border-2 border-muted-foreground/20 border-t-muted-foreground/60 rounded-full animate-spin" />
        <span className="text-label-xs text-muted-foreground/60">
          Loading...
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// Copy Button
// ============================================================================

function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Failed to copy");
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={cn(
        "flex size-8 items-center justify-center rounded-md border border-border bg-background/80 text-muted-foreground backdrop-blur-sm transition-all hover:bg-accent hover:text-foreground",
        copied && "text-green-500",
        className,
      )}
      aria-label={copied ? "Copied!" : "Copy code"}
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
    </button>
  );
}

// ============================================================================
// Component Cache & Dynamic Import
// ============================================================================

const componentCache = new Map<string, ComponentType>();

function getExampleComponent(name: string): ComponentType {
  if (componentCache.has(name)) {
    return componentCache.get(name)!;
  }

  const [folder, componentName] = name.includes("/")
    ? [
        name.substring(0, name.lastIndexOf("/")),
        name.substring(name.lastIndexOf("/") + 1),
      ]
    : [name, "default"];

  const LazyComponent = lazy(async () => {
    try {
      const module = await import(`@/examples/${folder}`);

      const pascalName = componentName
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join("");

      const Component =
        module[pascalName] ||
        module[`${pascalName}Example`] ||
        module[componentName] ||
        module.default;

      if (!Component) {
        throw new Error(`Component "${componentName}" not found in module`);
      }

      return { default: Component };
    } catch (error) {
      console.error(`Failed to load example "${name}":`, error);
      return {
        default: () => (
          <div className="p-4 text-paragraph-sm text-destructive bg-destructive/10 rounded-md">
            Failed to load: {name}
          </div>
        ),
      };
    }
  });

  componentCache.set(name, LazyComponent);
  return LazyComponent;
}

// ============================================================================
// Component Preview (Tabs Version - like chanhdai v1)
// ============================================================================

interface ComponentPreviewProps extends React.ComponentProps<"div"> {
  /** Path to the example component (e.g., "visual-hierarchy/Good") */
  name: string;
  /** Whether to show replay button for animations */
  canReplay?: boolean;
  /** Whether to remount component when theme changes */
  remountOnThemeChange?: boolean;
  /** Code to display in the code tab */
  children?: React.ReactNode;
}

const PREVIEW_TINTS: Tint[] = ["violet", "sky", "emerald", "amber", "rose"];

/** Stable tint per example so a post cycles through the palette. */
function tintFor(name: string): Tint {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return PREVIEW_TINTS[h % PREVIEW_TINTS.length];
}

/** "visual-hierarchy/ColorContrast" → "Color Contrast" */
function labelFor(name: string) {
  const last = name.split("/").pop() ?? name;
  return last.replace(/[-_]/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2");
}

const TAB_TRIGGER =
  "h-7 flex-none gap-1.5 rounded-full px-2.5 text-label-xs text-muted-foreground hover:bg-muted/70 hover:text-foreground dark:text-muted-foreground dark:hover:text-foreground";

export function ComponentPreview({
  className,
  name,
  canReplay = false,
  remountOnThemeChange = false,
  children,
  ...props
}: ComponentPreviewProps) {
  const { resolvedTheme } = useTheme();
  const [replay, setReplay] = useState(0);

  const ExampleComponent = useMemo(() => getExampleComponent(name), [name]);
  const tint = tintFor(name);
  const t = tints[tint];

  const codeElement = React.Children.toArray(children)[0] as
    | React.ReactElement
    | undefined;

  return (
    <div className={cn("my-6 md:my-10 not-prose", className)} {...props}>
      <SpotlightCard tint={tint} tintOnHover className="p-2">
        <Tabs defaultValue="preview" className="flex w-full flex-col gap-2">
          {/* Header: example name + tabs + replay */}
          <div className="flex items-center justify-between gap-3 px-2 pt-1">
            <div className="flex min-w-0 items-center gap-2">
              <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-md", t.chip)}>
                <Sparkles className="size-3.5" aria-hidden="true" />
              </span>
              <span className="truncate text-label-sm text-foreground">{labelFor(name)}</span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <div className="flex rounded-full border border-border bg-background/70 p-0.5">
                <TabsList
                  className="h-auto rounded-full bg-transparent p-0"
                  indicatorClassName="bg-muted"
                  indicatorRadius="9999px"
                >
                  <TabsTrigger
                    value="preview"
                    className={TAB_TRIGGER}
                    activeClassName="text-foreground dark:text-foreground"
                    style={{ WebkitTapHighlightColor: "transparent" }}
                  >
                    <EyeIcon className="size-3.5" />
                    Preview
                  </TabsTrigger>
                  {codeElement && (
                    <TabsTrigger
                      value="code"
                      className={TAB_TRIGGER}
                      activeClassName="text-foreground dark:text-foreground"
                      style={{ WebkitTapHighlightColor: "transparent" }}
                    >
                      <CodeXmlIcon className="size-3.5" />
                      Code
                    </TabsTrigger>
                  )}
                </TabsList>
              </div>
              {canReplay && (
                <button
                  onClick={() => setReplay((v) => v + 1)}
                  className="flex size-8 items-center justify-center rounded-full border border-border bg-background/70 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="Replay animation"
                >
                  <RepeatIcon className="size-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Preview: demo on a shader panel in the card's colour */}
          <TabsContent value="preview" className="mt-0">
            <div
              className={cn(
                "relative isolate flex min-h-[240px] items-center justify-center overflow-hidden rounded-lg border bg-muted/60 p-6 md:min-h-[280px]",
                t.border,
              )}
            >
              {/* Calm tint of the card's colour, with a faint slow shader glow */}
              <div aria-hidden="true" className={cn("absolute inset-0 -z-20", t.surface)} />
              <AuroraShader
                colors={t.shader}
                intensity={0.35}
                fill={0.3}
                falloff={false}
                className="absolute inset-0 -z-10 size-full opacity-70"
              />
              <div
                key={`${replay}-${remountOnThemeChange ? resolvedTheme : "static"}`}
                className="relative z-10"
              >
                <Suspense fallback={<PreviewSkeleton />}>
                  <ExampleComponent />
                </Suspense>
              </div>
            </div>
          </TabsContent>

          {/* Code */}
          {codeElement && (
            <TabsContent value="code" className="mt-0">
              <div className="overflow-hidden rounded-lg border border-border bg-card [&_[data-slot=code-block]]:my-0 [&_[data-slot=code-block]]:rounded-none [&_[data-slot=code-block]]:border-0">
                {codeElement}
              </div>
            </TabsContent>
          )}
        </Tabs>
      </SpotlightCard>
    </div>
  );
}

// ============================================================================
// Component Preview V2 (Stacked Version - like chanhdai v2)
// Shows preview on top, code below
// ============================================================================

export function ComponentPreviewStacked({
  className,
  name,
  canReplay = false,
  remountOnThemeChange = false,
  children,
  ...props
}: ComponentPreviewProps) {
  const { resolvedTheme } = useTheme();
  const [replay, setReplay] = useState(0);

  const ExampleComponent = useMemo(() => getExampleComponent(name), [name]);

  const codeElement = React.Children.toArray(children)[0] as
    | React.ReactElement
    | undefined;

  return (
    <div className={cn("my-6 md:my-10 not-prose", className)} {...props}>
      {/* Preview Section */}
      <div
        className={cn(
          "border border-border bg-muted overflow-hidden",
          codeElement ? "rounded-t-xl border-b-0" : "rounded-xl",
        )}
      >
        {canReplay && (
          <div className="flex justify-end p-2 pb-0">
            <button
              onClick={() => setReplay((v) => v + 1)}
              className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="Replay animation"
            >
              <RepeatIcon className="size-3.5" />
            </button>
          </div>
        )}

        <div
          className="relative flex min-h-[280px] items-center justify-center p-6"
        >
          <div
            key={`${replay}-${remountOnThemeChange ? resolvedTheme : "static"}`}
            className="relative z-10"
          >
            <Suspense fallback={<PreviewSkeleton />}>
              <ExampleComponent />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Code Section */}
      {codeElement && (
        <div className="rounded-b-xl border border-t-0 border-border overflow-hidden [&>pre]:border-0 [&>pre]:rounded-none [&>pre]:m-0 [&_figure]:m-0 [&_figure]:rounded-none [&_figure]:border-0 [&_[data-rehype-pretty-code-figure]]:m-0 [&_[data-rehype-pretty-code-figure]]:rounded-none [&_[data-rehype-pretty-code-figure]]:border-0 [&_[data-slot=code-block]]:my-0 [&_[data-slot=code-block]]:border-0 [&_[data-slot=code-block]]:rounded-none [&_pre]:max-h-80 [&_pre]:overflow-y-auto">
          {codeElement}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// Simple Preview (Just the preview, no code)
// ============================================================================

export function Preview({
  className,
  name,
  canReplay = false,
  remountOnThemeChange = false,
  ...props
}: Omit<ComponentPreviewProps, "children">) {
  const { resolvedTheme } = useTheme();
  const [replay, setReplay] = useState(0);

  const ExampleComponent = useMemo(() => getExampleComponent(name), [name]);

  return (
    <div className={cn("my-6 md:my-10 not-prose", className)} {...props}>
      <div className="rounded-xl border border-border overflow-hidden">
        {canReplay && (
          <div className="flex justify-end p-2 pb-0 bg-muted">
            <button
              onClick={() => setReplay((v) => v + 1)}
              className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="Replay animation"
            >
              <RepeatIcon className="size-3.5" />
            </button>
          </div>
        )}

        <div
          className="relative flex min-h-[280px] items-center justify-center bg-muted p-6"
        >
          <div
            key={`${replay}-${remountOnThemeChange ? resolvedTheme : "static"}`}
            className="relative z-10"
          >
            <Suspense fallback={<PreviewSkeleton />}>
              <ExampleComponent />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
