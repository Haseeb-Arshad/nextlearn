// (dashboard)/settings/page.tsx
// Demonstrates a dynamic page that opts out of caching entirely.

import { disableCaching } from "@/_lib/cache";

export const dynamic = "force-dynamic"; // make this route always run on request

export default function SettingsPage() {
  disableCaching();
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        This page is always fresh (no caching), suitable for user-specific data
        that can’t be shared via a CDN.
      </p>
    </div>
  );
}
