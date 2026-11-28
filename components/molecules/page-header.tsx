import * as Fade from "@/components/motion/fade";
import { AuroraShader } from "@/components/molecules/aurora-shader";
import { heroAurora, tints, type Tint } from "@/lib/tints";
import { cn } from "@/lib/utils";

/**
 * Header card for inner pages, sharing the homepage hero's language:
 * a short aurora strip, then title, one-line description and optional meta.
 */
export function PageHeader({
  title,
  description,
  meta,
}: {
  title: string;
  description: string;
  meta?: React.ReactNode;
}) {
  return (
    <Fade.Item>
      <header className="relative w-full overflow-hidden rounded-xl border border-border bg-card">
        <div aria-hidden="true" className="relative h-12 overflow-hidden sm:h-24">
          <AuroraShader
            colors={heroAurora}
            fill={0.85}
            intensity={1.1}
            className="absolute inset-0 size-full"
          />
          <div className="absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-card to-transparent sm:h-12" />
        </div>
        <div className="px-4 pb-4 sm:px-8 sm:pb-8">
          <h1 className="text-title-h6 sm:text-title-h5 md:text-title-h4 text-foreground text-balance">{title}</h1>
          <p className="mt-1 max-w-xl text-paragraph-sm md:text-paragraph-md text-muted-foreground text-pretty sm:mt-2">
            {description}
          </p>
          {meta && <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:mt-5 sm:gap-2">{meta}</div>}
        </div>
      </header>
    </Fade.Item>
  );
}

/** Small chip for header meta (counts, topics). Neutral unless tinted. */
export function MetaChip({ children, tint }: { children: React.ReactNode; tint?: Tint }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-label-xs",
        tint ? tints[tint].chip : "border border-border bg-muted text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}
