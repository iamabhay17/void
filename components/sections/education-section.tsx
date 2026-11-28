import Image from "next/image";
import { siMongodb } from "simple-icons";
import utuLogo from "@/assets/utu-logo.png";
import * as Fade from "@/components/motion/fade";
import { SectionHeading } from "@/components/molecules/section-heading";
import { SpotlightCard } from "@/components/molecules/spotlight-card";
import { education } from "@/data/open-source";

function Mark({ kind }: { kind: "Degree" | "Certification" }) {
  if (kind === "Degree") {
    return (
      <Image src={utuLogo} alt="" width={40} height={40} className="size-full object-contain p-1.5" />
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-5 fill-emerald-700 dark:fill-emerald-400"
      dangerouslySetInnerHTML={{ __html: `<path d="${siMongodb.path}"/>` }}
    />
  );
}

export const EducationSection = () => (
  <section>
    <SectionHeading title="Education" />
    <div className="grid gap-3 sm:grid-cols-2">
      {education.map((item) => {
        return (
          <Fade.Item key={item.title} className="min-w-0 *:h-full">
            <SpotlightCard tint={item.tint} tintOnHover className="flex items-center gap-3 p-4">
              <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-card">
                <Mark kind={item.kind} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-label-md text-foreground sm:truncate">{item.title}</h3>
                <p className="text-paragraph-sm text-muted-foreground sm:truncate">{item.org}</p>
                <p className="mt-0.5 text-paragraph-xs tabular-nums text-muted-foreground sm:hidden">
                  {item.period}
                </p>
              </div>
              <span className="hidden shrink-0 text-paragraph-xs tabular-nums text-muted-foreground sm:block">
                {item.period}
              </span>
            </SpotlightCard>
          </Fade.Item>
        );
      })}
    </div>
  </section>
);
