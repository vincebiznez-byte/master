import { cn } from "@/lib/utils";

export function Badge({ text, tone = "default" }: { text: string; tone?: "default" | "success" | "warning" }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-medium",
        tone === "success" && "border-emerald-700 bg-emerald-900/40 text-emerald-300",
        tone === "warning" && "border-amber-700 bg-amber-900/40 text-amber-300",
        tone === "default" && "border-slate-700 bg-slate-800 text-slate-300"
      )}
    >
      {text}
    </span>
  );
}
