import { ArrowUpRight } from "lucide-react";
import { Link } from "next-view-transitions";
import { formatDate } from "@/lib/date";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime?: string;
}

interface BlogCardProps {
  post: BlogPost;
  showReadingTime?: boolean;
}

export function BlogCard({ post, showReadingTime = false }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-lg border border-border bg-card p-4 sm:p-5 hover:bg-accent/50 transition-colors duration-150"
    >
      <article className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-label-xs tabular-nums text-muted-foreground">
              {formatDate(post.date)}
            </span>
            {showReadingTime && post.readingTime && (
              <span className="text-paragraph-xs text-muted-foreground/70">
                {post.readingTime}
              </span>
            )}
          </div>
          <ArrowUpRight
            className="size-4 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-150"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-2">
          <h3 className="text-label-sm lg:text-label-md text-foreground transition-colors duration-150 text-pretty">
            {post.title}
          </h3>
          <p className="text-paragraph-sm text-muted-foreground line-clamp-2">
            {post.description}
          </p>
        </div>
      </article>
    </Link>
  );
}
