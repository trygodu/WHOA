import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { TIERS } from "@/data/tiers";
import { formatCents } from "@/lib/format";

export default function TiersSection() {
  return (
    <section id="tiers" className="border-b border-ink-700 bg-ink-900 grain py-24">
      <Container>
        <SectionHeading
          eyebrow="Level Up"
          title="10% commission, always. Perks that grow."
          description="Every ambassador earns the same flat 10% from day one. Climb tiers by lifetime sales driven to unlock more access and recognition."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <div
              key={tier.id}
              className={`rounded-lg border p-8 ${
                i === TIERS.length - 1
                  ? "border-flame-500/40 bg-ink-950"
                  : "border-ink-700 bg-ink-950"
              }`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-flame-400">
                Tier {i + 1}
              </p>
              <h3 className="mt-2 font-display text-3xl text-bone-50">
                {tier.label}
              </h3>
              <p className="mt-1 text-sm text-bone-200/50">
                {tier.thresholdCents === 0
                  ? "Starting tier"
                  : `${formatCents(tier.thresholdCents)}+ lifetime sales`}
              </p>
              <ul className="mt-6 space-y-3">
                {tier.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-2 text-sm text-bone-200/70"
                  >
                    <span className="mt-0.5 text-flame-500">✦</span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
