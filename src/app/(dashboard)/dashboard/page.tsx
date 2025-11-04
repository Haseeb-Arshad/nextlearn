// (dashboard)/page.tsx — entry to the dashboard route group at /dashboard
import Link from "next/link";

export default function DashboardIndex() {
  return (
    <div className="grid gap-2">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Choose a section to explore modern App Router features.
      </p>
      <ul className="list-disc pl-5 text-sm">
        <li>
          <Link href="/dashboard/overview">Overview (ISR)</Link>
        </li>
        <li>
          <Link href="/dashboard/posts">Posts (parallel + intercepted routes)</Link>
        </li>
        <li>
          <Link href="/dashboard/settings">Settings (dynamic)</Link>
        </li>
      </ul>
    </div>
  );
}
