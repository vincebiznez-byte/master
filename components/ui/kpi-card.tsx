import { LucideIcon } from "lucide-react";

export function KpiCard({ icon: Icon, value, label, trend }: { icon: LucideIcon; value: string; label: string; trend: string }) {
  return (
    <div className="card p-4">
      <div className="mb-3 flex items-center justify-between">
        <Icon className="h-5 w-5 text-cyan-300" />
        <span className="text-xs text-slate-400">{trend}</span>
      </div>
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-sm text-slate-400">{label}</p>
    </div>
  );
}
