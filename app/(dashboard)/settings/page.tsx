import { AppShell } from "@/components/layout/app-shell";

export default function SettingsPage() {
  return (
    <AppShell title="Settings">
      <div className="space-y-4">
        {[
          ["Profile", "Update AP learner profile and role metadata."],
          ["Password", "Reset password through Supabase auth recovery."],
          ["Subscription", "Manage plan and billing portal integration."],
          ["Preferences", "Placeholder for notifications and learning preferences."]
        ].map(([title, desc]) => <section key={title} className="card p-5"><h2 className="font-semibold">{title}</h2><p className="mt-2 text-sm text-slate-300">{desc}</p></section>)}
      </div>
    </AppShell>
  );
}
