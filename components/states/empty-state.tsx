export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="card flex min-h-40 items-center justify-center p-6 text-center">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-slate-400">{description}</p>
      </div>
    </div>
  );
}
