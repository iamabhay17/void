"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Calligraph } from "calligraph";
import { cn } from "@/lib/utils";

/** Collapsible highlights + skills for an experience entry. */
export function ExperienceDetails({
  highlights = [],
  skills,
}: {
  highlights?: string[];
  skills: string[];
}) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();

  return (
    <div className="mt-3">
      {/* grid-rows 0fr → 1fr animates height without measuring */}
      <div
        id={id}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
        inert={!open}
      >
        <div className="overflow-hidden">
          {highlights.length > 0 && (
            <ul className="mt-2 space-y-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="relative pl-4 text-paragraph-sm md:text-paragraph-md text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:size-1 before:rounded-full before:bg-muted-foreground/60"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-2 mt-4 mb-1">
            {skills.map((skill) => (
              <span
                key={skill}
                className="text-label-xs px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="mt-3 inline-flex items-center gap-1 text-label-xs md:text-label-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
      >
        <Calligraph animation="snappy">{open ? "Show less" : "Show more"}</Calligraph>
        <ChevronDown
          className={cn(
            "size-3.5 transition-transform duration-200",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
