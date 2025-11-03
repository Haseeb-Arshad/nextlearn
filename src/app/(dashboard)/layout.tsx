// (dashboard)/layout.tsx
// Private app shell for authenticated sections like analytics or content tools.
// The URL remains /dashboard/* thanks to the route group. We'll also declare a
// parallel route slot named "modal" so intercepted routes can render overlays.

import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Header } from "@/_components/Header";
import { Footer } from "@/_components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s | Dashboard | NextLearn",
  },
  description: "Private dashboard area for power users.",
};

export default function DashboardLayout({
  children,
  modal,
}: {
  children: ReactNode;
  // Parallel route slot. Any route rendered into @modal will appear here.
  modal: ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        {children}
      </main>
      {modal}
      <Footer />
    </div>
  );
}
