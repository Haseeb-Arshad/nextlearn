// (marketing)/blog/page.tsx
// Blog index: statically rendered list of posts with ISR and cache tags.

import Link from "next/link";
import { getPostsCached } from "@/_lib/cache";

export const revalidate = 3600; // ISR: regenerate at most once per hour.

export const metadata = {
  title: "Blog",
  description: "Marketing blog powered by cached Server Components.",
};

export default async function BlogIndex() {
  const posts = await getPostsCached();

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Blog</h1>
      <ul className="grid gap-3">
        {posts.map((p) => (
          <li key={p.slug} className="rounded border p-4 hover:bg-black/5 dark:hover:bg-white/10">
            <Link prefetch href={`/blog/${p.slug}`} className="font-medium">
              {p.title}
            </Link>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {p.excerpt}
            </p>
            <p className="mt-1 text-xs text-zinc-500">{new Date(p.date).toLocaleString()}</p>
          </li>
        ))}
      </ul>
      <p className="text-sm text-zinc-500">
        Tip: This page uses full-route caching and revalidates every hour.
      </p>
    </div>
  );
}
