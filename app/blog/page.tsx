import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { ArrowLeft, ArrowRight } from "lucide-react";
import * as FancyButton from "@/components/ui/fancy-button";
import { getPaginatedBlogs } from "@/lib/blog";
import { Container } from "@/components/molecules/container";
import { PageHeader, MetaChip } from "@/components/molecules/page-header";
import { SectionHeading } from "@/components/molecules/section-heading";
import { WritingRow } from "@/components/molecules/writing-row";
import * as Fade from "@/components/motion/fade";

export const metadata: Metadata = {
  title: "Blog | Abhay Bhardwaj",
  description:
    "Thoughts on software engineering, web development, and building great products.",
};

interface BlogPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const { blogs, totalPages, hasNextPage, hasPrevPage, total } =
    getPaginatedBlogs(page, 10);

  return (
    <Container className="pb-32">
      <Fade.Container className="space-y-12 md:space-y-16">
        <PageHeader
          title="Writing"
          description="Notes on writing better code, designing scalable systems and building interfaces that last."
          meta={
            <>
              <MetaChip>
                {total} {total === 1 ? "article" : "articles"}
              </MetaChip>
              <MetaChip>Engineering</MetaChip>
              <MetaChip>Design</MetaChip>
            </>
          }
        />

        <section>
          <SectionHeading title="All posts" />

          {blogs.length === 0 ? (
            <Fade.Item>
              <p className="border-t border-border py-12 text-center text-paragraph-sm text-muted-foreground">
                No posts yet. Check back soon.
              </p>
            </Fade.Item>
          ) : (
            <div className="divide-y divide-border border-t border-border">
              {blogs.map((post) => (
                <Fade.Item key={post.slug}>
                  <WritingRow post={post} />
                </Fade.Item>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav
              className="mt-8 flex items-center justify-between border-t border-border pt-6"
              aria-label="Blog pagination"
            >
              {hasPrevPage ? (
                <FancyButton.Root asChild variant="basic" size="xsmall" rounded="full">
                  <Link href={`/blog?page=${page - 1}`}>
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    Previous
                  </Link>
                </FancyButton.Root>
              ) : (
                <FancyButton.Root variant="basic" size="xsmall" rounded="full" disabled>
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  Previous
                </FancyButton.Root>
              )}

              <span className="text-paragraph-xs tabular-nums text-muted-foreground">
                Page {page} of {totalPages}
              </span>

              {hasNextPage ? (
                <FancyButton.Root asChild variant="basic" size="xsmall" rounded="full">
                  <Link href={`/blog?page=${page + 1}`}>
                    Next
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </FancyButton.Root>
              ) : (
                <FancyButton.Root variant="basic" size="xsmall" rounded="full" disabled>
                  Next
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </FancyButton.Root>
              )}
            </nav>
          )}
        </section>
      </Fade.Container>
    </Container>
  );
}
