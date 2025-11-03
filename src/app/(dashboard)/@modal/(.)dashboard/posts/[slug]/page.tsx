// (dashboard)/@modal/(.)posts/[slug]/page.tsx
// Intercepted route rendered into the parallel @modal slot of the dashboard
// layout. The (.) prefix means: intercept the route from the current level
// instead of navigating away, so we show a modal over the current page.

import { getPostCached } from "@/_lib/cache";
import { Modal } from "@/_ui/Modal";

export default async function PostQuickView({ params }: { params: { slug: string } }) {
  const post = await getPostCached(params.slug);
  if (!post) return null;
  return (
    <Modal>
      <div className="prose dark:prose-invert">
        <h2>{post.title}</h2>
        <p className="text-sm text-zinc-500">{new Date(post.date).toLocaleString()}</p>
        <p>{post.excerpt}</p>
      </div>
    </Modal>
  );
}
