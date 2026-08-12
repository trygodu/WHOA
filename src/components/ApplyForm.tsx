"use client";

import { FormEvent, useState } from "react";
import Button from "./ui/Button";
import CopyField from "./ui/CopyField";

const FOLLOWER_RANGES = ["Under 1k", "1k – 10k", "10k – 50k", "50k – 200k", "200k+"];

type Confirmation = {
  code: string;
  name: string;
  portalUrl: string;
  linkUrl: string;
};

export default function ApplyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [instagram, setInstagram] = useState("");
  const [tiktok, setTiktok] = useState("");
  const [followerRange, setFollowerRange] = useState(FOLLOWER_RANGES[1]);
  const [pitch, setPitch] = useState("");
  const [agree, setAgree] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name || !email || !pitch || !agree) {
      setError("Please fill out your name, email, and a short pitch, and confirm the terms.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, instagram, tiktok, followerRange, pitch }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setConfirmation(data);
    } catch {
      setError("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return (
      <div className="rounded-md border border-flame-500/40 bg-flame-500/10 p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
          You&apos;re In
        </p>
        <h2 className="mt-4 font-display text-4xl text-bone-50">
          Welcome to WHOA, {confirmation.name.split(" ")[0]}.
        </h2>
        <p className="mt-4 text-bone-200/80">
          Your promo code is live. Share your link, your crew saves 15%, and
          you earn 10% on every sale it drives.
        </p>

        <div className="mx-auto mt-8 max-w-md space-y-5 rounded-md border border-flame-500/30 bg-ink-950 p-6 text-left">
          <CopyField label="Your promo code" value={confirmation.code} />
          <CopyField
            label="Your special link"
            value={`${origin}${confirmation.linkUrl}`}
          />
        </div>

        <Button href={confirmation.portalUrl} className="mt-8">
          Enter Your Portal →
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-bone-200/60">
            Full name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-sm border border-ink-600 bg-ink-950 px-3 py-3 text-sm focus:border-flame-500 focus:outline-none"
            placeholder="Jane Doe"
          />
        </div>
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-bone-200/60">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-sm border border-ink-600 bg-ink-950 px-3 py-3 text-sm focus:border-flame-500 focus:outline-none"
            placeholder="jane@example.com"
          />
        </div>
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-bone-200/60">
            Instagram handle (optional)
          </label>
          <input
            type="text"
            value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
            className="w-full rounded-sm border border-ink-600 bg-ink-950 px-3 py-3 text-sm focus:border-flame-500 focus:outline-none"
            placeholder="@yourhandle"
          />
        </div>
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-bone-200/60">
            TikTok handle (optional)
          </label>
          <input
            type="text"
            value={tiktok}
            onChange={(e) => setTiktok(e.target.value)}
            className="w-full rounded-sm border border-ink-600 bg-ink-950 px-3 py-3 text-sm focus:border-flame-500 focus:outline-none"
            placeholder="@yourhandle"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-bone-200/60">
            Follower range
          </label>
          <select
            value={followerRange}
            onChange={(e) => setFollowerRange(e.target.value)}
            className="w-full rounded-sm border border-ink-600 bg-ink-950 px-3 py-3 text-sm focus:border-flame-500 focus:outline-none"
          >
            {FOLLOWER_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-bone-200/60">
            Why WHOA? What&apos;s your vibe?
          </label>
          <textarea
            value={pitch}
            onChange={(e) => setPitch(e.target.value)}
            required
            rows={4}
            className="w-full rounded-sm border border-ink-600 bg-ink-950 px-3 py-3 text-sm focus:border-flame-500 focus:outline-none"
            placeholder="Tell us how you'd rep WHOA — your style, your audience, your energy."
          />
        </div>
      </div>

      <label className="flex items-start gap-3 text-sm text-bone-200/70">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-1 h-4 w-4 accent-flame-500"
        />
        I understand my code and link are personal to me, commission is paid
        on cleared orders only, and WHOA can deactivate a code for misuse.
      </label>

      {error && (
        <p className="rounded-sm border border-flame-700/50 bg-flame-700/10 px-4 py-3 text-sm text-flame-400">
          {error}
        </p>
      )}

      <div className="flex justify-end border-t border-ink-700 pt-6">
        <Button type="submit" disabled={submitting} size="lg">
          {submitting ? "Submitting..." : "Submit Application"}
        </Button>
      </div>
    </form>
  );
}
