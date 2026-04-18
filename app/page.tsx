import Link from "next/link";
import { Button } from "@/components/ui/button";
import { sampleScenarios } from "@/lib/data/modules";

export default function HomePage() {
  return (
    <div>
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className="font-semibold">Accounting Coding Lab</Link>
          <div className="flex gap-3 text-sm">
            <Link href="/features">Features</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/login">Login</Link>
            <Button href="/signup" className="px-3 py-1.5 text-sm">Sign Up</Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-cyan-300">AP-focused coding platform</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">Learn coding through real AP workflows</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-300">Accounting Coding Lab helps AP Analysts, Specialists, Team Leads and Managers learn technical skills by solving daily Accounts Payable operations: invoice intake, approval routing, aging, reconciliation, and payment readiness.</p>
        <div className="mt-8 flex gap-3">
          <Button href="/signup">Start Free</Button>
          <Button href="/modules" className="bg-slate-800 text-slate-100 hover:bg-slate-700">View AP Modules</Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-8 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
        {["Practical tutorials", "Live demo style labs", "Workflow simulations", "Scenario-driven assessments"].map((item) => (
          <div key={item} className="card p-4 text-sm text-slate-300">{item}</div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold">Demo AP training scenarios</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sampleScenarios.map((scenario) => (
            <div key={scenario} className="card p-4 text-sm text-slate-300">{scenario}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold">Pricing preview</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            ["Free", "$0", "Core AP coding modules"],
            ["Pro", "$29", "Full modules, quizzes, certificates"],
            ["Team", "$149", "Organization access and team tracking"]
          ].map(([name, price, desc]) => (
            <div key={name} className="card p-5"><p className="text-lg font-semibold">{name}</p><p className="text-3xl font-bold">{price}<span className="text-sm text-slate-400">/mo</span></p><p className="mt-2 text-sm text-slate-300">{desc}</p></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold">FAQ</h2>
        <div className="mt-4 space-y-3">
          <div className="card p-4"><p className="font-medium">Is this generic coding school content?</p><p className="text-sm text-slate-300">No. Every tutorial is linked to AP operations like invoice intake, exception handling, and approval bottlenecks.</p></div>
          <div className="card p-4"><p className="font-medium">Can AP managers track team progress?</p><p className="text-sm text-slate-300">Yes, Team plan includes organization memberships and progress placeholders.</p></div>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-10 text-center text-sm text-slate-400">© {new Date().getFullYear()} Accounting Coding Lab · Built for Accounts Payable teams.</footer>
    </div>
  );
}
