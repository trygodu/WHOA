import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import StatCard from "@/components/ui/StatCard";
import CopyField from "@/components/ui/CopyField";
import TierProgress from "@/components/TierProgress";
import OrdersTable from "@/components/OrdersTable";
import ResourcesPanel from "@/components/ResourcesPanel";
import PayoutForm from "@/components/PayoutForm";
import { getAmbassadorByCode } from "@/lib/ambassadorStore";
import { formatCents } from "@/lib/format";

export const metadata: Metadata = {
  title: "Your Portal",
};

export default async function AmbassadorPortalPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const ambassador = getAmbassadorByCode(code);

  if (!ambassador) {
    return (
      <div className="py-24">
        <Container className="max-w-lg text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
            WHOA Ambassador Portal
          </p>
          <h1 className="font-display text-4xl text-bone-50">
            We couldn&apos;t find that ambassador.
          </h1>
          <p className="mt-4 text-bone-200/70">
            Double-check your code, or use the link from your application
            confirmation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/portal">Try Again</Button>
            <Button href="/apply" variant="outline">
              Apply
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  const linkUrl = `/r/${ambassador.code}`;
  const firstName = ambassador.name.split(" ")[0];

  return (
    <div className="pb-24">
      <section className="border-b border-ink-700 bg-ink-900/60 grain">
        <Container className="py-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
            WHOA Ambassador Portal
          </p>
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <h1 className="font-display text-4xl leading-[0.95] text-bone-50 sm:text-5xl">
                Welcome back, {firstName}.
              </h1>
              <p className="mt-3 text-bone-200/70">
                Everything about your link, your code, and your commission —
                live.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="flame">{ambassador.tier} tier</Badge>
              <Badge tone="bone">10% commission</Badge>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            <StatCard label="Clicks" value={ambassador.stats.clicks} accent="bone" />
            <StatCard label="Orders" value={ambassador.stats.orders} accent="bone" />
            <StatCard
              label="Sales driven"
              value={formatCents(ambassador.stats.salesCents)}
              accent="flame"
            />
            <StatCard
              label="Total earned"
              value={formatCents(ambassador.stats.commissionCents)}
              accent="magenta"
            />
            <StatCard
              label="Pending"
              value={formatCents(ambassador.stats.pendingCommissionCents)}
              accent="acid"
            />
            <StatCard
              label="Paid out"
              value={formatCents(ambassador.stats.paidCommissionCents)}
              accent="bone"
            />
          </div>
        </Container>
      </section>

      <Container className="mt-14 grid gap-10 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
              Your Link & Code
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <CopyField label="Promo code (15% off)" value={ambassador.code} />
              <CopyField label="Special link" value={linkUrl} />
            </div>
            <p className="mt-3 text-xs text-bone-200/50">
              Your link auto-applies your code at checkout and attributes the
              sale to you — no code needed for whoever clicks it.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
              Recent Orders
            </p>
            <OrdersTable orders={ambassador.recentOrders} />
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
              Resources
            </p>
            <ResourcesPanel code={ambassador.code} />
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
              Tier
            </p>
            <TierProgress tier={ambassador.tier} salesCents={ambassador.stats.salesCents} />
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
              Payout Settings
            </p>
            <div className="rounded-lg border border-ink-700 bg-ink-900 p-6">
              <PayoutForm code={ambassador.code} payout={ambassador.payout} />
              <p className="mt-4 text-xs text-bone-200/50">
                Commission clears 14 days after a sale, then rolls into your
                next payout.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
