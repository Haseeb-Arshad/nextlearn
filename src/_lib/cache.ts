// _lib/cache.ts
// Centralized helpers for caching and cache-busting. This is where we define
// tags, revalidation helpers, and cached data accessors using unstable_cache.

import { unstable_cache, revalidateTag, revalidatePath, unstable_noStore as noStore } from "next/cache";
import { getPostBySlug, listPosts } from "@/_lib/data";

export const TAGS = {
  posts: "posts",
};

// Cache posts for 1 hour and tag them. The route that calls this will also
// opt into static rendering (export const revalidate = 3600) to maximize speed.
export const getPostsCached = unstable_cache(
  async () => {
    const posts = await listPosts();
    return posts;
  },
  ["posts:all:v1"],
  { tags: [TAGS.posts] }
);

// Cache individual post lookups too.
export const getPostCached = (slug: string) =>
  unstable_cache(
    async (s: string) => getPostBySlug(s),
    ["post", slug, "v1"],
    { tags: [TAGS.posts, `post:${slug}`] }
  )(slug);

// For dynamic routes that must always be fresh, opt out of all caching.
export function disableCaching() {
  noStore();
}

// Invalidate caches after mutations.
export function bustPostsCache() {
  // expire: 0 = immediate expiration of caches using this tag
  revalidateTag(TAGS.posts, { expire: 0 });
  // Bust key pages that list posts.
  revalidatePath("/blog", "page");
  revalidatePath("/dashboard/posts", "page");
}
