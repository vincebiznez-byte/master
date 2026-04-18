import { AppShell } from "@/components/layout/app-shell";
import { modules } from "@/lib/data/modules";
import { ProgressBar } from "@/components/ui/progress-bar";

export default function ProgressPage() {
  return (
    <AppShell title="Progress">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-4"><p className="text-sm text-slate-400">Completed lessons</p><p className="text-3xl font-semibold">14</p></div>
        <div className="card p-4"><p className="text-sm text-slate-400">Average quiz score</p><p className="text-3xl font-semibold">82%</p></div>
        <div className="card p-4"><p className="text-sm text-slate-400">Certificate eligibility</p><p className="text-3xl font-semibold">In Progress</p></div>
      </div>
      <div className="card mt-5 p-5">
        <h2 className="font-semibold">Module progress</h2>
        <div className="mt-4 space-y-4">
          {modules.map((module) => <div key={module.id}><div className="mb-1 flex justify-between text-sm"><span>{module.title}</span><span>{module.progress}%</span></div><ProgressBar value={module.progress} /></div>)}
        </div>
      </div>
    </AppShell>
  );
}
