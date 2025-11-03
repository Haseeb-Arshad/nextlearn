// app/api/posts/route.ts
// Simple posts API used to demonstrate mutations and cache invalidation.
// Note: In real apps, mutations should persist to a database. We're using
// in-memory data to keep the example self-contained.

import { NextRequest, NextResponse } from "next/server";
import { createPost, listPosts } from "@/_lib/data";
import { bustPostsCache } from "@/_lib/cache";

export const runtime = "nodejs"; // standard runtime (could also run on edge)

export async function GET() {
  const posts = await listPosts();
  return NextResponse.json(posts, {
    headers: {
      // Hint browsers and CDNs that this response can be cached briefly.
      // Route handlers are not auto-cached the same way as pages.
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as {
    slug?: string;
    title?: string;
    excerpt?: string;
    content?: string;
  };

  if (!body.slug || !body.title || !body.excerpt || !body.content) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const post = await createPost({
    slug: body.slug,
    title: body.title,
    excerpt: body.excerpt,
    content: body.content,
  });

  // Bust any caches tagged with "posts" and refresh key pages.
  bustPostsCache();

  return NextResponse.json(post, { status: 201 });
}
