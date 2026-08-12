import { Ambassador, ApplicationInput, Payout } from "@/data/types";
import { tierForSales } from "@/data/tiers";
import { generateCode, generateId } from "./codegen";

// In-memory ambassador store. This stands in for a real database — it is
// NOT persistent across server restarts or (on serverless hosts) across
// cold starts / multiple function instances. Swap this module for a real
// database-backed store, and wire /api/apply into an actual review queue
// (this demo auto-approves every application instantly), before running
// the program for real. See README for the full list of production gaps.
declare global {
  var __whoaAmbassadors: Map<string, Ambassador> | undefined;
}

const store: Map<string, Ambassador> =
  globalThis.__whoaAmbassadors ?? new Map<string, Ambassador>();

if (!globalThis.__whoaAmbassadors) {
  globalThis.__whoaAmbassadors = store;
  seedDemoAmbassador();
}

function seedDemoAmbassador() {
  const demo: Ambassador = {
    id: generateId("amb"),
    code: "WHOA-DEMO15",
    name: "Demo Ambassador",
    email: "demo@wearewhoa.art",
    instagram: "@wearewhoa.art",
    followerRange: "10k-50k",
    pitch: "Seeded preview account — explore the portal without applying.",
    joinedAt: "2026-03-01T00:00:00.000Z",
    tier: "rising",
    stats: {
      clicks: 842,
      orders: 37,
      salesCents: 187400,
      commissionCents: 18740,
      pendingCommissionCents: 4260,
      paidCommissionCents: 14480,
    },
    payout: { method: "paypal", destination: "demo@wearewhoa.art" },
    recentOrders: [
      {
        id: "ord_demo1",
        date: "2026-08-05T00:00:00.000Z",
        amountCents: 12800,
        commissionCents: 1280,
        status: "pending",
      },
      {
        id: "ord_demo2",
        date: "2026-07-28T00:00:00.000Z",
        amountCents: 6400,
        commissionCents: 640,
        status: "cleared",
      },
      {
        id: "ord_demo3",
        date: "2026-07-14T00:00:00.000Z",
        amountCents: 22000,
        commissionCents: 2200,
        status: "paid",
      },
    ],
  };
  store.set(demo.code, demo);
}

function uniqueCode(name: string): string {
  let code = generateCode(name);
  while (store.has(code)) {
    code = generateCode(name);
  }
  return code;
}

// Applications are auto-approved and turned into a live ambassador
// immediately, mirroring the instant-confirmation pattern used elsewhere
// in this codebase. A production build should hold applications in a
// review queue instead of granting a code on submit.
export function createAmbassador(input: ApplicationInput): Ambassador {
  const ambassador: Ambassador = {
    id: generateId("amb"),
    code: uniqueCode(input.name),
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    instagram: input.instagram?.trim() || undefined,
    tiktok: input.tiktok?.trim() || undefined,
    followerRange: input.followerRange,
    pitch: input.pitch.trim(),
    joinedAt: new Date().toISOString(),
    tier: "rookie",
    stats: {
      clicks: 0,
      orders: 0,
      salesCents: 0,
      commissionCents: 0,
      pendingCommissionCents: 0,
      paidCommissionCents: 0,
    },
    payout: null,
    recentOrders: [],
  };
  store.set(ambassador.code, ambassador);
  return ambassador;
}

export function getAmbassadorByCode(code: string): Ambassador | undefined {
  return store.get(code.trim().toUpperCase());
}

export function getAmbassadorByEmail(email: string): Ambassador | undefined {
  const target = email.trim().toLowerCase();
  return [...store.values()].find((a) => a.email === target);
}

export function recordClick(code: string): Ambassador | undefined {
  const ambassador = getAmbassadorByCode(code);
  if (!ambassador) return undefined;
  ambassador.stats.clicks += 1;
  return ambassador;
}

export function updatePayout(code: string, payout: Payout): Ambassador | undefined {
  const ambassador = getAmbassadorByCode(code);
  if (!ambassador) return undefined;
  ambassador.payout = payout;
  return ambassador;
}

export function recalcTier(ambassador: Ambassador): Ambassador {
  ambassador.tier = tierForSales(ambassador.stats.salesCents).id;
  return ambassador;
}
