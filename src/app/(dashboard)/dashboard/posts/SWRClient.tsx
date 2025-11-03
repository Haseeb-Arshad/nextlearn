"use client";
// SWR-like client-side caching example without external deps. This fetches the
// posts API and caches results in-memory with a stale-while-revalidate pattern.

import { useEffect, useRef, useState } from "react";

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
};

const memoryCache = new Map<string, { data: Post[]; updatedAt: number }>();

async function fetcher(url: string): Promise<Post[]> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export function SWRClientExample() {
  const key = "/api/posts";
  const [data, setData] = useState<Post[] | undefined>(() => memoryCache.get(key)?.data);
  const [loading, setLoading] = useState(!memoryCache.has(key));
  const fetching = useRef(false);

  // Initial load + background revalidate if stale.
  useEffect(() => {
    const cached = memoryCache.get(key);
    const isStale = !cached || Date.now() - cached.updatedAt > 60_000; // 1 min TTL

    const doFetch = async (background = false) => {
      if (fetching.current) return;
      fetching.current = true;
      if (!background) setLoading(true);
      try {
        const fresh = await fetcher(key);
        memoryCache.set(key, { data: fresh, updatedAt: Date.now() });
        setData(fresh);
      } finally {
        fetching.current = false;
        setLoading(false);
      }
    };

    if (!cached) doFetch(false);
    else if (isStale) doFetch(true);
  }, [key]);

  // Revalidate on focus
  useEffect(() => {
    const onFocus = () => {
      const cached = memoryCache.get(key);
      const isStale = !cached || Date.now() - cached.updatedAt > 60_000;
      if (isStale) fetcher(key).then((fresh) => {
        memoryCache.set(key, { data: fresh, updatedAt: Date.now() });
        setData(fresh);
      });
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [key]);

  return (
    <div className="rounded border p-3">
      <div className="text-sm font-medium">Client Cache (SWR-like)</div>
      {loading && <div className="text-xs text-zinc-500">Loading…</div>}
      {data && (
        <div className="mt-2 text-xs text-zinc-500">
          Cached {data.length} posts in the browser. This updates in the
          background when the tab refocuses.
        </div>
      )}
      <button
        className="mt-2 rounded border px-2 py-1 text-xs hover:bg-black/5 dark:hover:bg-white/10"
        onClick={async () => {
          const fresh = await fetcher(key);
          memoryCache.set(key, { data: fresh, updatedAt: Date.now() });
          setData(fresh);
        }}
      >
        Revalidate Now
      </button>
    </div>
  );
}
