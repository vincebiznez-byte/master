import { AppShell } from "@/components/layout/app-shell";
import { modules } from "@/lib/data/modules";

export default function LessonPage({ params }: { params: { slug: string; lessonId: string } }) {
  const module = modules.find((item) => item.slug === params.slug);
  const lesson = module?.lessons.find((item) => item.id === params.lessonId);

  if (!module || !lesson) {
    return <AppShell title="Lesson not found"><div className="card p-6">Lesson unavailable.</div></AppShell>;
  }

  return (
    <AppShell title={lesson.title}>
      <div className="grid gap-4 lg:grid-cols-3">
        <article className="card space-y-5 p-6 lg:col-span-2">
          <div>
            <h2 className="text-lg font-semibold">AP scenario</h2>
            <p className="mt-2 text-sm text-slate-300">{lesson.apScenario}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Lesson content</h2>
            <p className="mt-2 text-sm text-slate-300">{lesson.content}</p>
          </div>
          <div>
            <h3 className="font-medium">Expected output</h3>
            <div className="mt-2 rounded-xl border border-cyan-700/40 bg-cyan-900/10 p-4 text-sm text-cyan-100">{lesson.expectedOutput}</div>
          </div>
          <button className="rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950">Mark as Complete</button>
        </article>
        <aside className="card p-6">
          <h3 className="font-semibold">Lesson checklist</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
            {lesson.steps.map((step) => <li key={step}>{step}</li>)}
          </ul>
          <h4 className="mt-6 font-semibold">Why this matters in AP</h4>
          <p className="mt-2 text-sm text-slate-300">Standardized fields reduce downstream matching errors and improve approval cycle times.</p>
        </aside>
      </div>
    </AppShell>
  );
}
