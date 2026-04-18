export function AppHeader({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-10 mb-6 flex items-center justify-between gap-4 border-b border-slate-800 bg-slate-950/80 py-4 backdrop-blur">
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="flex items-center gap-3">
        <input className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" placeholder="Search lessons or invoices..." />
        <button className="rounded-lg border border-slate-700 p-2 text-slate-300">🔔</button>
        <button className="rounded-lg border border-slate-700 px-3 py-2 text-sm">AP User ▾</button>
      </div>
    </header>
  );
}
