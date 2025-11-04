// (marketing)/docs/[[...slug]]/page.tsx
// Optional Catch-all route. It matches /docs, /docs/a, /docs/a/b, etc.
// Great for docs w/ deep paths. We'll display the slug segments.

import { disableCaching } from "@/_lib/cache";

// This route is fully dynamic to reflect live content changes or previews.
export const dynamic = "force-dynamic"; // Equivalent to no-store for this page.

export default function DocsCatchAll({ params }: { params: { slug?: string[] } }) {
  // Disable any caching for demonstration (equivalent to export const dynamic above).
  disableCaching();
  const segments = params.slug ?? [];
  return (
    <div className="grid gap-3">
      <h1 className="text-2xl font-semibold">Docs</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        You are viewing: <code>/docs/{segments.join("/")}</code>
      </p>
      <p className="text-xs text-zinc-500">This route is dynamic (no cache).</p>
    </div>
  );
}
