import { ReactNode } from "react";

export default function StatCard({
  label,
  value,
  hint,
  accent = "flame",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  accent?: "flame" | "magenta" | "acid" | "bone";
}) {
  const accents: Record<string, string> = {
    flame: "text-flame-400",
    magenta: "text-magenta-400",
    acid: "text-acid-400",
    bone: "text-bone-50",
  };

  return (
    <div className="rounded-lg border border-ink-700 bg-ink-900 p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bone-200/50">
        {label}
      </p>
      <p className={`mt-2 font-display text-3xl ${accents[accent]}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-bone-200/50">{hint}</p>}
    </div>
  );
}
