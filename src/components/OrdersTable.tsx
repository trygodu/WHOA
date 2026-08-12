import { AmbassadorOrder } from "@/data/types";
import { formatCents, formatDate } from "@/lib/format";
import Badge from "./ui/Badge";

const STATUS_TONE: Record<AmbassadorOrder["status"], "flame" | "acid" | "bone"> = {
  pending: "flame",
  cleared: "acid",
  paid: "bone",
};

export default function OrdersTable({ orders }: { orders: AmbassadorOrder[] }) {
  if (orders.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-ink-600 bg-ink-900/40 p-6 text-sm text-bone-200/60">
        No sales yet — once someone uses your code or link, orders show up
        here within minutes.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-md border border-ink-700">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead>
          <tr className="border-b border-ink-700 text-[11px] uppercase tracking-wider text-bone-200/50">
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold">Order total</th>
            <th className="px-4 py-3 font-semibold">Your commission</th>
            <th className="px-4 py-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-ink-700 last:border-0">
              <td className="px-4 py-3 text-bone-200/70">{formatDate(order.date)}</td>
              <td className="px-4 py-3 text-bone-50">{formatCents(order.amountCents)}</td>
              <td className="px-4 py-3 text-flame-400">
                {formatCents(order.commissionCents)}
              </td>
              <td className="px-4 py-3">
                <Badge tone={STATUS_TONE[order.status]}>{order.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
