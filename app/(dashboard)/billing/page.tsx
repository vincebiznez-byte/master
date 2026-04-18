import { AppShell } from "@/components/layout/app-shell";

export default function BillingPage() {
  return <AppShell title="Billing"><div className="grid gap-4 md:grid-cols-3">{["Free", "Pro", "Team"].map((plan) => <div key={plan} className="card p-5"><h2 className="text-lg font-semibold">{plan}</h2><p className="mt-2 text-sm text-slate-300">Feature gating and subscription status tracking enabled via Stripe scaffolding.</p><button className="mt-4 rounded-lg bg-cyan-500 px-3 py-2 text-sm font-medium text-slate-950">Checkout Placeholder</button></div>)}</div></AppShell>;
}
