// (marketing)/layout.tsx
// Route Group Layout: This layout wraps all public-facing pages (landing, blog,
// docs). Route groups organize segments without changing the URL, so this file
// does NOT add "/(marketing)" to the path. It simply scopes a layout.

import type { Metadata } from "next";
import { Header } from "@/_components/Header";
import { Footer } from "@/_components/Footer";

export const metadata: Metadata = {
  title: {
    default: "NextLearn — Marketing",
    template: "%s | NextLearn",
  },
  description: "Public-facing marketing pages for NextLearn.",
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        {/* This <main> is the public shell (no auth) */}
        {children}
      </main>
      <Footer />
    </div>
  );
}
