// (marketing)/loading.tsx
// This boundary renders while any child page in the (marketing) group is
// streaming or waiting for data.

export default function MarketingLoading() {
  return (
    <div className="animate-pulse text-zinc-500">Loading marketing content…</div>
  );
}
