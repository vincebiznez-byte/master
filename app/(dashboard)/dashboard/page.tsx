import { AppShell } from "@/components/layout/app-shell";
import { KpiCard } from "@/components/ui/kpi-card";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { CheckCircle2, Clock3, FileWarning, FolderClock, Inbox, Wallet } from "lucide-react";

const kpis = [
  [Inbox, "1,284", "Total Invoices", "+4.2% this week"],
  [Clock3, "218", "Pending Approval", "19 aged > 3 days"],
  [CheckCircle2, "887", "Approved", "94% SLA hit"],
  [FileWarning, "57", "Rejected", "6 need action today"],
  [FolderClock, "122", "Overdue", "-8 from yesterday"],
  [Wallet, "451", "Ready for Payment", "$2.4M queued"]
] as const;

export default function DashboardPage() {
  return (
    <AppShell title="AP Learning Dashboard">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map(([icon, value, label, trend]) => <KpiCard key={label} icon={icon} value={value} label={label} trend={trend} />)}
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Recent Activity</h2><Badge text="Live" tone="success" /></div>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>Completed lesson: Invoice Intake Form Builder.</li>
            <li>Scored 80% on SQL overdue invoice quiz.</li>
            <li>Resumed module: JavaScript approval workflow tracker.</li>
          </ul>
        </div>
        <div className="card p-5">
          <h2 className="font-semibold">Continue Learning</h2>
          <p className="mt-2 text-sm text-slate-300">Next recommended: Rejected vs Pending Approval Mismatch scenario.</p>
          <div className="mt-4"><ProgressBar value={62} /></div>
          <p className="mt-2 text-xs text-slate-400">Overall completion: 62%</p>
        </div>
      </section>

      <section className="card mt-6 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Invoice Status Summary</h2>
          <div className="flex gap-2">
            <input placeholder="Search invoices" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs" />
            <select className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs"><option>Status filter</option></select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-slate-400">
              <tr>
                <th className="px-3 py-2">Invoice</th><th className="px-3 py-2">Vendor</th><th className="px-3 py-2">Status</th><th className="px-3 py-2">Due Date</th><th className="px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {[['INV-4209','Vertex Supplies','Pending Approval','2026-04-22'],['INV-4217','Northwind Office','Rejected','2026-04-19'],['INV-4225','Blue Harbor Logistics','Ready for Payment','2026-04-25']].map((row)=> (
                <tr key={row[0]} className="border-b border-slate-900 hover:bg-slate-900/70">
                  <td className="px-3 py-2">{row[0]}</td><td className="px-3 py-2">{row[1]}</td><td className="px-3 py-2">{row[2]}</td><td className="px-3 py-2">{row[3]}</td><td className="px-3 py-2 text-cyan-300">Review</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </AppShell>
  );
}
