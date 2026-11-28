import { Link } from "next-view-transitions";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { Container } from "@/components/molecules/container";
import { PageHeader, MetaChip } from "@/components/molecules/page-header";
import { SectionHeading } from "@/components/molecules/section-heading";
import * as Fade from "@/components/motion/fade";

export default function Playground() {
  return (
    <Container className="pb-32">
      <Fade.Container className="space-y-12 md:space-y-16">
        <PageHeader
          title="Playground"
          description="UI experiments built to sharpen interface craft, visual clarity and purposeful motion."
          meta={
            <>
              <MetaChip>Components</MetaChip>
              <MetaChip>Animations</MetaChip>
              <MetaChip>Craft</MetaChip>
            </>
          }
        />

        <section>
          <SectionHeading title="Experiments" />
          <Fade.Item>
            <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-14 text-center">
              <span className="flex size-10 items-center justify-center rounded-lg bg-violet-700/10 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
                <FlaskConical className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-label-md text-foreground">Cooking something new</p>
              <p className="mt-1 max-w-sm text-paragraph-sm text-muted-foreground">
                Experiments land here soon. Meanwhile, the writing has live demos.
              </p>
              <Link
                href="/blog"
                className="group mt-5 inline-flex items-center gap-1 text-label-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Read the writing
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Fade.Item>
        </section>
      </Fade.Container>
    </Container>
  );
}
