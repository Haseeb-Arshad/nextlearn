// RootLayout: This file wraps every route in the application. It's where we
// register global styles, fonts, and app-wide providers. Think of it as the
// skeleton that all pages slot into.
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// Import global styles from a single place. Keeping CSS in src/styles keeps the
// app/ directory focused on routing. This file is tree-shaken and loaded once.
import "@/styles/globals.css";

// Register variable fonts. We store the CSS variable names so Tailwind (via
// globals.css) can reference them and keep typography consistent across themes.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Default SEO applied to every route. Child layouts/pages can override this via
// export const metadata or generateMetadata.
export const metadata: Metadata = {
  title: {
    default: "NextLearn — A Next.js 16 App Router Tutorial",
    template: "%s | NextLearn",
  },
  description:
    "A production-grade example that teaches App Router architecture, caching, and performance in Next.js 16.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The html/body wrapper is the global shell for the entire site.
  return (
    <html lang="en" className="bg-background text-foreground">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        {/* Parallel routes (like @modal) from nested layouts will render here if
            surfaced at this level. */}
      </body>
    </html>
  );
}
