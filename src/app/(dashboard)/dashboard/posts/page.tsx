// (dashboard)/posts/page.tsx
// Server Component that lists posts and links to details. We'll demonstrate both
// full navigation and an intercepted modal variant.

import Link from "next/link";
import { getPostsCached } from "@/_lib/cache";
import { SWRClientExample } from "./SWRClient";

export const revalidate = 600; // ISR: refresh every 10 minutes

export default async function DashboardPosts() {
  const posts = await getPostsCached();
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold">Posts</h1>
      <ul className="grid gap-2">
        {posts.map((p) => (
          <li key={p.slug} className="flex items-center justify-between rounded border p-3">
            <div>
              <div className="font-medium">{p.title}</div>
              <div className="text-xs text-zinc-500">{new Date(p.date).toLocaleString()}</div>
            </div>
            <div className="flex gap-2">
              <Link href={`/dashboard/posts/${p.slug}`} className="text-sm underline">
                View
              </Link>
              <Link prefetch href={`/dashboard/posts/${p.slug}`} className="text-sm underline" scroll={false}>
                Quick View (modal)
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-xs text-zinc-500">
        Tip: Click Quick View to see an intercepted route render into the @modal slot.
      </p>
      <SWRClientExample />
    </div>
  );
}
