"use client";
// Header: Shared top navigation used by both marketing and dashboard layouts.
// We keep it in a private folder (underscore prefix) so it's not routable.
// This is a Client Component because it manages an active link state and could
// host interactive elements like theme toggles.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/dashboard/overview", label: "Dashboard" },
  { href: "/docs", label: "Docs (catch-all)" },
];

export function Header() {
  const pathname = usePathname();

  // Prefetch common routes for instant nav. Next.js prefetches visible links
  // automatically on hover/in-viewport, but we can also hint frequently visited
  // sections to be extra snappy.
  useEffect(() => {
    // No-op, Next handles <Link prefetch> by default.
  }, []);

  return (
    <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-black/40 border-b border-black/5 dark:border-white/10">
      <nav className="mx-auto max-w-6xl flex items-center gap-6 p-4 text-sm">
        <div className="font-semibold">NextLearn</div>
        <ul className="flex items-center gap-4">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                prefetch={true}
                href={l.href}
                className={
                  "px-2 py-1 rounded hover:bg-black/5 dark:hover:bg-white/10 transition " +
                  (pathname?.startsWith(l.href) && l.href !== "/"
                    ? "font-semibold"
                    : pathname === "/" && l.href === "/"
                    ? "font-semibold"
                    : "")
                }
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto text-xs text-zinc-500">
          Blazing fast by default
        </div>
      </nav>
    </header>
  );
}
