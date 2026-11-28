import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { getAllBlogs, getBlogBySlug } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import { mdxComponents } from "@/lib/mdx-components";
import { Container } from "@/components/molecules/container";
import { PageHeader, MetaChip } from "@/components/molecules/page-header";
import { SectionHeading } from "@/components/molecules/section-heading";
import { WritingRow } from "@/components/molecules/writing-row";
import * as Fade from "@/components/motion/fade";
import {
  TableOfContents,
  MobileTableOfContents,
} from "@/components/molecules/toc";

const TAG_TINTS = ["violet", "sky", "emerald", "amber"] as const;

interface BlogPostPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  const blogs = getAllBlogs();
  return blogs.map((blog) => ({
    // Split the slug into segments for catch-all route
    slug: blog.slug.split("/"),
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  // Join slug segments back into a path
  const slugPath = slug.join("/");
  const post = getBlogBySlug(slugPath);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Abhay Bhardwaj`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: ["Abhay Bhardwaj"],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  // Join slug segments back into a path
  const slugPath = slug.join("/");
  const post = getBlogBySlug(slugPath);

  if (!post) {
    notFound();
  }

  const morePosts = getAllBlogs()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <Fade.Container>
      <Container className="pb-32">
        <article>
          <Fade.Item>
            <Link
              href="/blog"
              className="group mb-4 inline-flex items-center gap-1 text-label-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft
                className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Writing
            </Link>
          </Fade.Item>

          <PageHeader
            title={post.title}
            description={post.description}
            meta={
              <>
                <MetaChip>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </MetaChip>
                <MetaChip>{post.readingTime}</MetaChip>
                {post.tags?.map((tag, i) => (
                  <MetaChip key={tag} tint={TAG_TINTS[i % TAG_TINTS.length]}>
                    {tag}
                  </MetaChip>
                ))}
              </>
            }
          />

          <div className="mt-10 md:mt-14" />

          {/* Content */}
          <Fade.Item>
            <div className="max-w-none">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      rehypeSlug,
                    ],
                  },
                }}
              />
            </div>
          </Fade.Item>

          {/* Footer: keep reading, same rows as the homepage */}
          <footer className="mt-16 md:mt-24">
            {morePosts.length > 0 && (
              <section className="mb-10">
                <SectionHeading title="Keep reading" />
                <div className="divide-y divide-border border-t border-border">
                  {morePosts.map((p) => (
                    <Fade.Item key={p.slug}>
                      <WritingRow post={p} />
                    </Fade.Item>
                  ))}
                </div>
              </section>
            )}
            <Fade.Item>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1 border-t border-border pt-6 text-label-sm text-muted-foreground transition-colors hover:text-foreground w-full"
              >
                <ArrowLeft
                  className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                All writing
              </Link>
            </Fade.Item>
          </footer>
        </article>
        {/* TOC Sidebar - Desktop */}
        <aside className="hidden xl:block w-64 pl-10">
          <TableOfContents />
        </aside>
        {/* TOC - Mobile */}
        <MobileTableOfContents />
      </Container>
    </Fade.Container>
  );
}
