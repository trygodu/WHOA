import { ReactNode } from "react";

export default function Badge({
  children,
  tone = "flame",
}: {
  children: ReactNode;
  tone?: "flame" | "bone" | "acid" | "magenta";
}) {
  const tones: Record<string, string> = {
    flame: "bg-flame-500/15 text-flame-400 border-flame-500/30",
    bone: "bg-bone-50/10 text-bone-100 border-bone-50/20",
    acid: "bg-acid-400/15 text-acid-400 border-acid-400/30",
    magenta: "bg-magenta-500/15 text-magenta-400 border-magenta-500/30",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
