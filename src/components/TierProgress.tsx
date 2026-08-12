import { AmbassadorTier } from "@/data/types";
import { nextTier, tierInfo } from "@/data/tiers";
import { formatCents } from "@/lib/format";

export default function TierProgress({
  tier,
  salesCents,
}: {
  tier: AmbassadorTier;
  salesCents: number;
}) {
  const current = tierInfo(tier);
  const next = nextTier(tier);

  const progress = next
    ? Math.min(100, Math.round((salesCents / next.thresholdCents) * 100))
    : 100;

  return (
    <div className="rounded-lg border border-ink-700 bg-ink-900 p-6">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bone-200/50">
          Current tier
        </p>
        <span className="rounded-full border border-flame-500/30 bg-flame-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-flame-400">
          {current.label}
        </span>
      </div>

      <ul className="mt-4 space-y-2">
        {current.perks.map((perk) => (
          <li key={perk} className="flex items-start gap-2 text-sm text-bone-200/70">
            <span className="mt-0.5 text-flame-500">✦</span>
            {perk}
          </li>
        ))}
      </ul>

      {next && (
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-bone-200/50">
            <span>
              {formatCents(salesCents)} of {formatCents(next.thresholdCents)} to{" "}
              <span className="text-bone-100">{next.label}</span>
            </span>
            <span>{progress}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink-700">
            <div
              className="h-full bg-flame-gradient"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
