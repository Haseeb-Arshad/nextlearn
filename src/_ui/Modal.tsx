"use client";
// Modal: A simple client-side modal used for the @modal parallel route slot in
// the dashboard. Intercepted routes render into this slot to create an overlay.

import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

export function Modal({ children }: { children: ReactNode }) {
  const router = useRouter();

  // Close on Escape for a native feel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-lg bg-white dark:bg-zinc-900 shadow-xl ring-1 ring-black/10 dark:ring-white/10">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 p-3">
          <span className="text-sm text-zinc-500">Modal</span>
          <button
            onClick={() => router.back()}
            className="rounded px-2 py-1 text-xs hover:bg-black/5 dark:hover:bg-white/10"
          >
            Close
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
