import { AppShell } from "@/components/layout/app-shell";
import { ModuleCard } from "@/components/modules/module-card";
import { modules } from "@/lib/data/modules";

export default function ModulesPage() {
  return (
    <AppShell title="AP Modules">
      <div className="mb-4 flex gap-3"><input placeholder="Search modules" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" /><select className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"><option>Filter by level</option></select></div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => <ModuleCard key={module.id} module={module} />)}
      </section>
    </AppShell>
  );
}
