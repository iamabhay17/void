import { ArrowUpRight } from "lucide-react";
import { Link as NextViewTransition } from "next-view-transitions";
import type { BlogPostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/date";

/**
 * Writing row, matching the Experience list: title with an inline arrow,
 * date top-right, one-line summary, quiet meta. Soft background on hover.
 */
export function WritingRow({ post }: { post: BlogPostMeta }) {
  return (
    <NextViewTransition
      href={`/blog/${post.slug}`}
      className="group -mx-3 block rounded-lg px-3 py-4 transition-colors duration-200 hover:bg-muted/50 md:py-5"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="min-w-0 text-label-md text-foreground text-pretty">
          {post.title}
          <ArrowUpRight
            aria-hidden="true"
            className="ml-1 inline size-3.5 -translate-y-px text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
          />
        </h3>
        <time
          dateTime={post.date}
          className="hidden shrink-0 text-paragraph-xs tabular-nums text-muted-foreground sm:block"
        >
          {formatDate(post.date)}
        </time>
      </div>
      <p className="mt-1 line-clamp-2 text-paragraph-sm text-muted-foreground sm:line-clamp-1">
        {post.description}
      </p>
      <p className="mt-2 text-paragraph-xs text-muted-foreground">
        <time dateTime={post.date} className="sm:hidden">
          {formatDate(post.date)} ·{" "}
        </time>
        {post.readingTime}
        {post.tags?.[0] && <> · {post.tags[0]}</>}
      </p>
    </NextViewTransition>
  );
}
