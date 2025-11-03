// Footer: Simple shared footer. Server Component by default for zero JS.

export function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/10 mt-12 py-8 text-sm text-zinc-600 dark:text-zinc-400">
      <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4 px-4">
        <p>
          © {new Date().getFullYear()} NextLearn. Built with Next.js 16 App Router.
        </p>
        <p>
          Tip: This entire app demonstrates caching, ISR, and parallel routes.
        </p>
      </div>
    </footer>
  );
}
