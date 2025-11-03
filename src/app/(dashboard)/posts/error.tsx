"use client";
// (dashboard)/posts/error.tsx — Route-level error boundary for posts section.

export default function PostsError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded border border-red-500/30 bg-red-500/10 p-4">
      <div className="font-semibold">Posts failed to load</div>
      <div className="text-sm text-red-700 dark:text-red-300">{error.message}</div>
      <button
        onClick={() => reset()}
        className="mt-2 rounded border px-2 py-1 text-xs hover:bg-white/10"
      >
        Try again
      </button>
    </div>
  );
}
