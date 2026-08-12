"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./ui/Button";

export default function LoginForm() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!identifier.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      router.push(`/portal/${data.code}`);
    } catch {
      setError("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        placeholder="WHOA-XXXX-XXXX or your email"
        className="flex-1 rounded-sm border border-ink-600 bg-ink-950 px-3 py-3 font-mono text-sm uppercase tracking-wider focus:border-flame-500 focus:outline-none"
      />
      <Button type="submit" disabled={submitting}>
        {submitting ? "Checking..." : "Enter Portal"}
      </Button>
      {error && (
        <p className="w-full text-sm text-flame-400 sm:absolute">{error}</p>
      )}
    </form>
  );
}
