// (dashboard)/posts/[slug]/page.tsx
// Full-page details view for a post inside the dashboard.

import { notFound } from "next/navigation";
import { getPostCached } from "@/_lib/cache";

export const revalidate = 600;

export default async function PostDetails({ params }: { params: { slug: string } }) {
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
