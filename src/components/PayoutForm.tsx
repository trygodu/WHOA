"use client";

import { FormEvent, useState } from "react";
import { Payout, PayoutMethod } from "@/data/types";

const METHODS: { id: PayoutMethod; label: string; placeholder: string }[] = [
  { id: "paypal", label: "PayPal", placeholder: "you@email.com" },
  { id: "venmo", label: "Venmo", placeholder: "@your-venmo" },
  { id: "bank", label: "Bank transfer", placeholder: "Routing + account number" },
];

export default function PayoutForm({
  code,
  payout,
}: {
  code: string;
  payout: Payout | null;
}) {
  const [method, setMethod] = useState<PayoutMethod>(payout?.method ?? "paypal");
  const [destination, setDestination] = useState(payout?.destination ?? "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    if (!destination.trim()) {
      setError("Enter where we should send your commission.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/ambassador/${code}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method, destination }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setSaved(true);
    } catch {
      setError("Network error — please try again.");
    } finally {
      setSaving(false);
    }
  }

  const active = METHODS.find((m) => m.id === method)!;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {METHODS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMethod(m.id)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
              method === m.id
                ? "border-flame-500 bg-flame-500/15 text-flame-400"
                : "border-ink-600 text-bone-200/60 hover:text-bone-50"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        placeholder={active.placeholder}
        className="w-full rounded-sm border border-ink-600 bg-ink-950 px-3 py-3 text-sm focus:border-flame-500 focus:outline-none"
      />

      {error && <p className="text-sm text-flame-400">{error}</p>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center rounded-sm bg-flame-gradient px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink-950 transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Payout Info"}
        </button>
        {saved && <span className="text-xs text-acid-400">Saved</span>}
      </div>
    </form>
  );
}
