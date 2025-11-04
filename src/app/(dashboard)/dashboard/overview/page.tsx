// (dashboard)/overview/page.tsx
// A simple server-rendered page that demonstrates instantaneous server data
// rendering thanks to full-route caching.

export const revalidate = 300; // ISR every 5 minutes for this overview.

export default function OverviewPage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold">Overview</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        This dashboard page is statically rendered and revalidated every 5
        minutes. Try navigating around — it feels instant thanks to route cache.
      </p>
    </div>
  );
}
