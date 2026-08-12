"use client";

import { useState } from "react";

export default function CopyField({
  label,
  value,
  mono = true,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bone-200/50">
        {label}
      </p>
      <div className="flex items-stretch gap-0 overflow-hidden rounded-sm border border-ink-600">
        <div
          className={`flex-1 truncate bg-ink-800 px-4 py-3 text-sm text-bone-50 ${
            mono ? "font-mono" : ""
          }`}
        >
          {value}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="shrink-0 bg-flame-gradient px-4 py-3 text-xs font-semibold uppercase tracking-wider text-ink-950 transition-opacity hover:opacity-90"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
