// (marketing)/template.tsx
// Templates are like layouts, but they re-render on navigation. This is handy
// when you want entry/exit animations or to reset state on each visit.

export default function MarketingTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
