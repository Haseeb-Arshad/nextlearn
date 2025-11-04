"use client";
// global-error.tsx
// Top-level error boundary for the entire app. This catches errors bubbling past
// route-level error boundaries and displays a friendly message.

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body className="mx-auto max-w-xl p-6">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          {error.message}
        </p>
        <button
          onClick={() => reset()}
          className="mt-6 rounded border px-3 py-1 text-sm hover:bg-black/5 dark:hover:bg-white/10"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
