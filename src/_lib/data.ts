// _lib/data.ts
// Tiny in-memory data layer to keep the example self-contained. In a real app
// this would talk to your database (Prisma/Drizzle/SQL/Firestore/etc).
// Keeping it under _lib means it isn't routable and can be imported by Server
// Components, API routes, and utility modules.

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string; // ISO string
};

// Seed content — in a real system this comes from your database.
const POSTS: Post[] = [
  {
    slug: "welcome-to-nextlearn",
    title: "Welcome to NextLearn",
    excerpt:
      "A playful, production-grade tour of the Next.js 16 App Router ecosystem.",
    content:
      "NextLearn is a miniature app demonstrating App Router, caching, ISR, and performance best practices. Enjoy the ride!",
    date: new Date().toISOString(),
  },
  {
    slug: "caching-superpowers",
    title: "Caching Superpowers in Next.js 16",
    excerpt: "How full-route caching, ISR, and tag revalidation make apps fly.",
    content:
      "We'll explore revalidateTag, force-cache vs no-store, and how to bust caches safely on mutations.",
    date: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    slug: "app-router-patterns",
    title: "App Router Patterns",
    excerpt:
      "Layouts, templates, parallel routes, and intercepted routes — with examples.",
    content:
      "Route groups keep URLs clean while organizing features. Parallel routes let us render modals or side panels without changing the URL structure.",
    date: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
];

export async function listPosts(): Promise<Post[]> {
  // Simulate a light DB call; the App Router will cache at the route level
  // depending on the page's caching policy.
  return POSTS.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return POSTS.find((p) => p.slug === slug);
}

export async function createPost(input: Omit<Post, "date"> & { date?: string }): Promise<Post> {
  const now = new Date().toISOString();
  const post: Post = { date: input.date ?? now, ...input } as Post;
  POSTS.unshift(post);
  return post;
}
