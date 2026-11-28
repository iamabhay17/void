import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import * as Fade from "@/components/motion/fade";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/molecules/section-heading";
import { ExperienceDetails } from "@/components/molecules/experience-details";

/**
 * Clean list: no timeline rail, no cards. Entries are separated by hairlines;
 * each row gets a soft background on hover.
 */
export const ExperienceSection = () => {
  return (
    <section>
      <SectionHeading title="Experience" />
      <div className="divide-y divide-border">
        {experiences.map((exp, index) => {
          const current = index === 0;
          return (
            <Fade.Item key={`${exp.company}-${exp.title}`}>
              <div className="group -mx-3 rounded-lg px-3 py-5 transition-colors duration-200 hover:bg-muted/50 md:py-6">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-card">
                    <Image
                      src={exp.logo}
                      alt=""
                      width={36}
                      height={36}
                      className="size-full object-contain p-1.5"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <h3 className="flex flex-wrap items-center gap-2 text-label-md text-foreground">
                        {exp.title}
                        {current && (
                          <span className="rounded-full bg-emerald-700/10 px-2 py-0.5 text-label-xs text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                            Now
                          </span>
                        )}
                      </h3>
                      <span className="text-paragraph-xs tabular-nums text-muted-foreground">
                        {exp.period}
                      </span>
                    </div>
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/co inline-flex items-center gap-1 text-paragraph-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {exp.company}
                      <ArrowUpRight className="size-3.5 transition-transform group-hover/co:-translate-y-0.5 group-hover/co:translate-x-0.5" />
                    </a>

                    {exp.description && (
                      <p className="mt-2 max-w-2xl text-paragraph-sm md:text-paragraph-md text-muted-foreground">
                        {exp.description}
                      </p>
                    )}
                    <ExperienceDetails highlights={exp.highlights} skills={exp.skills} />
                  </div>
                </div>
              </div>
            </Fade.Item>
          );
        })}
      </div>
    </section>
  );
};
