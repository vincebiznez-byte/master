import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <Sidebar />
      <main className="min-h-screen lg:ml-64">
        <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <AppHeader title={title} />
          {children}
        </div>
      </main>
    </div>
  );
}
