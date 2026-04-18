import Link from "next/link";
import { LearningModule } from "@/lib/types";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Badge } from "@/components/ui/badge";

export function ModuleCard({ module }: { module: LearningModule }) {
  return (
    <div className="card p-5 transition hover:-translate-y-0.5 hover:border-cyan-700/40">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">{module.title}</h3>
        <Badge text={module.locked ? "Locked" : "Unlocked"} tone={module.locked ? "warning" : "success"} />
      </div>
      <p className="text-sm text-slate-300">{module.description}</p>
      <div className="mt-4"><ProgressBar value={module.progress} /></div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-400"><span>{module.level}</span><span>{module.duration}</span></div>
      <Link href={`/modules/${module.slug}`} className="mt-4 inline-flex rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800">{module.progress > 0 ? "Continue" : "Start"}</Link>
    </div>
  );
}
