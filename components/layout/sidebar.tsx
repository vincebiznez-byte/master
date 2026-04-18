"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const nav = [
  ["Dashboard", "/dashboard"],
  ["AP Modules", "/modules"],
  ["Progress", "/progress"],
  ["Assessments", "/assessments"],
  ["Certificates", "/certificates"],
  ["Billing", "/billing"],
  ["Settings", "/settings"]
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-800 bg-slate-950/95 p-4 lg:block">
      <Link href="/dashboard" className="mb-8 block rounded-xl bg-slate-900 p-3 text-lg font-semibold">
        Accounting Coding Lab
      </Link>
      <nav className="space-y-2">
        {nav.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "block rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800/70 hover:text-white",
              pathname.startsWith(href) && "bg-cyan-500/15 text-cyan-300"
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
