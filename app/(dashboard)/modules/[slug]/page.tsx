import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { modules } from "@/lib/data/modules";
import Link from "next/link";

export default function ModuleDetailPage({ params }: { params: { slug: string } }) {
  const module = modules.find((item) => item.slug === params.slug);
  if (!module) return notFound();

  const lesson = module.lessons[0];

  return (
    <AppShell title={module.title}>
      <div className="grid gap-4 lg:grid-cols-3">
        <article className="card p-6 lg:col-span-2">
          <h2 className="text-xl font-semibold">Guided walkthrough</h2>
          <p className="mt-3 text-slate-300">{module.description}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-300">
            <li>What you will build: AP-ready workflow artifact.</li>
            <li>Why this matters in AP: reduce exceptions and approval delays.</li>
            <li>Expected business outcome: cleaner invoice lifecycle management.</li>
          </ul>
          {lesson ? <Link href={`/modules/${module.slug}/lesson/${lesson.id}`} className="mt-6 inline-flex rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950">Open lesson</Link> : null}
        </article>
        <aside className="card p-6">
          <h3 className="font-semibold">Module Snapshot</h3>
          <p className="mt-2 text-sm text-slate-300">Level: {module.level}</p>
          <p className="text-sm text-slate-300">Duration: {module.duration}</p>
          <p className="text-sm text-slate-300">Progress: {module.progress}%</p>
        </aside>
      </div>
    </AppShell>
  );
}
