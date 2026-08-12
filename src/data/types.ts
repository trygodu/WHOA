export type AmbassadorTier = "rookie" | "rising" | "icon";

export type PayoutMethod = "paypal" | "venmo" | "bank";

export type OrderStatus = "pending" | "cleared" | "paid";

export type AmbassadorOrder = {
  id: string;
  date: string; // ISO date
  amountCents: number;
  commissionCents: number;
  status: OrderStatus;
};

export type AmbassadorStats = {
  clicks: number;
  orders: number;
  salesCents: number;
  commissionCents: number;
  pendingCommissionCents: number;
  paidCommissionCents: number;
};

export type Payout = {
  method: PayoutMethod;
  destination: string;
};

export type Ambassador = {
  id: string;
  code: string;
  name: string;
  email: string;
  instagram?: string;
  tiktok?: string;
  followerRange: string;
  pitch: string;
  joinedAt: string; // ISO date
  tier: AmbassadorTier;
  stats: AmbassadorStats;
  payout: Payout | null;
  recentOrders: AmbassadorOrder[];
};

export type ApplicationInput = {
  name: string;
  email: string;
  instagram?: string;
  tiktok?: string;
  followerRange: string;
  pitch: string;
};
