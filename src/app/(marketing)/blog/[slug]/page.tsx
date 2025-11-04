// (marketing)/blog/[slug]/page.tsx
// Dynamic route for individual blog posts. We statically generate pages for
// known slugs at build time (generateStaticParams) and revalidate occasionally.

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPostCached } from "@/_lib/cache";
import { listPosts } from "@/_lib/data";

export const revalidate = 3600; // Rebuild a post at most once per hour.

export async function generateStaticParams() {
  const posts = await listPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostCached(params.slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostCached(params.slug);
  if (!post) notFound();

  return (
    <article className="prose dark:prose-invert">
      <h1>{post.title}</h1>
      <p className="text-sm text-zinc-500">{new Date(post.date).toLocaleString()}</p>
      <p>{post.content}</p>
    </article>
  );
}
