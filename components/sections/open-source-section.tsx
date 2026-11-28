"use client";

import { ArrowUpRight } from "lucide-react";
import * as Fade from "@/components/motion/fade";
import { SectionHeading } from "@/components/molecules/section-heading";
import { SpotlightCard } from "@/components/molecules/spotlight-card";
import { AuroraShader } from "@/components/molecules/aurora-shader";
import { openSource, type OpenSourceItem } from "@/data/open-source";
import { cn } from "@/lib/utils";
import { tints } from "@/lib/tints";

function Poster({ item }: { item: OpenSourceItem }) {
  const t = tints[item.tint];
  return (
    <article className="flex h-full flex-col">
      {/* Poster art: shader field with the name set large */}
      <div
        className={cn(
          "relative isolate flex h-32 flex-col justify-between overflow-hidden rounded-lg border bg-card p-3.5 md:h-36",
          t.border,
        )}
      >
        <AuroraShader
          colors={t.shader}
          fill={0.85}
          intensity={1.2}
          falloff={false}
          className="absolute inset-0 -z-10 size-full"
        />
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-full border border-border/60 bg-card/80 px-2 py-0.5 text-label-xs text-foreground backdrop-blur-sm">
            {item.kind}
          </span>
          {item.url && (
            <span className="flex size-7 items-center justify-center rounded-full border border-border/60 bg-card/80 backdrop-blur-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight className="size-3.5 text-foreground" aria-hidden="true" />
            </span>
          )}
        </div>
        <h3 className="text-[1.625rem] leading-[0.95] font-semibold tracking-[-0.04em] text-foreground md:text-[1.875rem]">
          {item.title}
        </h3>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-2 pt-3 pb-2">
        <p className="flex-1 text-paragraph-sm text-muted-foreground">{item.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span key={tag} className={cn("rounded-md px-2 py-0.5 text-label-xs", t.chip)}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export const OpenSourceSection = () => (
  <section>
    <SectionHeading title="Open source" />
    <div className="grid gap-3 sm:grid-cols-3">
      {openSource.map((item) => (
        <Fade.Item key={item.title} className="[&>*]:h-full">
          <SpotlightCard
            {...(item.url
              ? { as: "a", href: item.url, target: "_blank", rel: "noopener noreferrer" }
              : {})}
            tint={item.tint}
            tintOnHover
            className="group block p-2"
          >
            <Poster item={item} />
          </SpotlightCard>
        </Fade.Item>
      ))}
    </div>
  </section>
);
