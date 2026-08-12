// Turns "Jane Doe" into a promo code like "WHOA-JANE-7X2Q".
export function generateCode(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? "WHOA";
  const clean = first.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 8) || "CREW";
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `WHOA-${clean}-${suffix}`;
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}
