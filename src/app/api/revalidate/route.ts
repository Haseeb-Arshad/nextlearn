// app/api/revalidate/route.ts
// A tiny webhook to remotely bust caches by tag or path. Useful when content
// changes and you want instant freshness without waiting for ISR.

import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET ?? "dev-secret";
  const { searchParams } = new URL(req.url);
  if (searchParams.get("secret") !== secret) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as {
    tag?: string;
    path?: string;
  };

  if (body.tag) revalidateTag(body.tag, { expire: 0 });
  if (body.path) revalidatePath(body.path, "page");

  return NextResponse.json({ revalidated: true });
}
