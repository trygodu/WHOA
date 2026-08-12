import { AmbassadorTier } from "./types";

export type TierInfo = {
  id: AmbassadorTier;
  label: string;
  thresholdCents: number; // lifetime sales driven to reach this tier
  perks: string[];
};

// Commission stays a flat 10% at every tier — tiers unlock perks and
// recognition, not a better rate.
export const TIERS: TierInfo[] = [
  {
    id: "rookie",
    label: "Rookie",
    thresholdCents: 0,
    perks: [
      "Your own promo code & link",
      "Portal access with live stats",
      "Caption + graphic starter pack",
    ],
  },
  {
    id: "rising",
    label: "Rising",
    thresholdCents: 50000, // $500 lifetime sales
    perks: [
      "Everything in Rookie",
      "24-hour early access to new drops",
      "Shoutout on the WHOA story rotation",
    ],
  },
  {
    id: "icon",
    label: "Icon",
    thresholdCents: 250000, // $2,500 lifetime sales
    perks: [
      "Everything in Rising",
      "A free piece from every new drop",
      "VIP invite to WHOADEGA events",
      "Featured on @wearewhoa.art",
    ],
  },
];

export function tierForSales(lifetimeSalesCents: number): TierInfo {
  let current = TIERS[0];
  for (const tier of TIERS) {
    if (lifetimeSalesCents >= tier.thresholdCents) {
      current = tier;
    }
  }
  return current;
}

export function nextTier(current: AmbassadorTier): TierInfo | null {
  const idx = TIERS.findIndex((t) => t.id === current);
  if (idx === -1 || idx === TIERS.length - 1) return null;
  return TIERS[idx + 1];
}

export function tierInfo(id: AmbassadorTier): TierInfo {
  return TIERS.find((t) => t.id === id) ?? TIERS[0];
}
