import { AppShell } from "@/components/layout/app-shell";

export default function AdminPage() {
  return <AppShell title="Admin Panel"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{["Users", "Modules", "Lessons", "Subscriptions", "Analytics"].map((item) => <div key={item} className="card p-5"><h2 className="font-semibold">{item}</h2><p className="mt-2 text-sm text-slate-300">Admin management placeholder.</p></div>)}</div></AppShell>;
}
