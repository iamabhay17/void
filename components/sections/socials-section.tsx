"use client";

import { socialLinks } from "@/data/socials";
import Link from "next/link";
import * as Fade from "@/components/motion/fade";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/molecules/spotlight-card";
import { ContactCta } from "@/components/molecules/contact-cta";
import { cn } from "@/lib/utils";
import { tints, type Tint } from "@/lib/tints";

const SOCIAL_TINTS: Tint[] = ["violet", "sky", "rose", "emerald"];

export function SocialsSection() {
  return (
    <section>
      {/* Closing pitch: the last thing a visitor reads on the homepage */}
      <Fade.Item className="mb-10 md:mb-12">
        <p className="max-w-3xl text-[1.75rem] leading-[1.15] font-medium tracking-[-0.02em] text-balance text-foreground sm:text-[2.25rem] md:text-[2.75rem]">
          Building something ambitious?
        </p>
        <p className="mt-3 max-w-xl text-label-lg md:text-title-h6 text-muted-foreground text-pretty">
          I&rsquo;m open to interesting problems in platforms and developer tools.
        </p>
        <div className="mt-6 md:mt-8">
          <ContactCta email="hello@abhaybhardwaj.in" />
        </div>
      </Fade.Item>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {socialLinks.map((social, i) => {
          const tint = SOCIAL_TINTS[i % SOCIAL_TINTS.length];
          const t = tints[tint];
          return (
            <SpotlightCard
              as={Link}
              tint={tint}
              tintOnHover
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 p-3 transition-transform duration-300 ease-out hover:-translate-y-0.5"
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6",
                  t.chip,
                )}
              >
                {social.icon}
              </span>
              <div className="min-w-0 flex-1">
                <span className="block text-label-sm text-foreground">{social.name}</span>
                <span className="block truncate text-paragraph-xs text-muted-foreground">
                  {social.handle}
                </span>
              </div>
              <ArrowUpRight
                className="size-4 shrink-0 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
