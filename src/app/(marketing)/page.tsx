// (marketing)/page.tsx
// This is the landing page for "/". Because it's inside a route group, the URL
// is still "/" — route groups do not affect the path.

import Image from "next/image";
import Link from "next/link";

export const revalidate = 3600; // Statically render and revalidate every hour.

export default function Home() {
  return (
    <div className="grid gap-8">
      <section className="grid gap-4">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={120}
          height={24}
          priority
        />
        <h1 className="text-3xl font-semibold tracking-tight">
          NextLearn — A Blog + Dashboard Hybrid
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl">
          This mini app teaches the App Router: layouts, templates, dynamic
          routes, route groups, parallel routes, caching, ISR, and more. It’s
          intentionally production-lean: fast, accessible, and scalable.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            prefetch
            href="/blog"
            className="rounded-full bg-foreground text-background px-4 py-2 text-sm hover:opacity-90"
          >
            Read the Blog (ISR)
          </Link>
          <Link
            prefetch
            href="/dashboard/overview"
            className="rounded-full border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
          >
            Open the Dashboard
          </Link>
          <Link
            href="/docs/getting-started"
            className="rounded-full border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
          >
            Explore Catch-all Docs
          </Link>
        </div>
      </section>

      <section className="grid gap-4">
        <h2 className="text-xl font-semibold">Performance, by Default</h2>
        <ul className="list-disc pl-5 text-sm text-zinc-600 dark:text-zinc-400">
          <li>Static rendering with revalidation where possible</li>
          <li>Tag-based cache busting on mutations (revalidateTag)</li>
          <li>Full-route caching and CDN-friendly headers</li>
          <li>Optimized fonts and images</li>
          <li>Prefetching and client-side caching with SWR</li>
        </ul>
      </section>
    </div>
  );
}
