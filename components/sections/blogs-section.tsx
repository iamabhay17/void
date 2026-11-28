import { ArrowUpRight } from "lucide-react";
import { Link as NextViewTransition } from "next-view-transitions";
import { getTopBlogs } from "@/lib/blog";
import { WritingRow } from "@/components/molecules/writing-row";
import { SectionHeading } from "@/components/molecules/section-heading";
import * as Fade from "@/components/motion/fade";

export function BlogsSection() {
  const blogPosts = getTopBlogs(3);

  if (blogPosts.length === 0) {
    return null;
  }

  return (
    <section>
      <SectionHeading
        title="Writing"
        action={
          <NextViewTransition
            href="/blog"
            className="group inline-flex items-center gap-1 text-label-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            View all
            <ArrowUpRight
              className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </NextViewTransition>
        }
      />

      <div className="divide-y divide-border border-t border-border">
        {blogPosts.map((post) => (
          <Fade.Item key={post.slug}>
            <WritingRow post={post} />
          </Fade.Item>
        ))}
      </div>
    </section>
  );
}
