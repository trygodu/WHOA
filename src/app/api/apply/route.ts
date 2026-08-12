import { NextRequest, NextResponse } from "next/server";
import { createAmbassador } from "@/lib/ambassadorStore";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, instagram, tiktok, followerRange, pitch } = body ?? {};

  if (!name || !email || !followerRange || !pitch) {
    return NextResponse.json(
      { error: "Please fill out your name, email, follower range, and a short pitch." },
      { status: 400 }
    );
  }

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "That doesn't look like a valid email address." },
      { status: 400 }
    );
  }

  // NOTE: this is a demo endpoint — every application is auto-approved and
  // issued a live promo code instantly. The store (src/lib/ambassadorStore.ts)
  // is in-memory, not a database. Wire up a real review workflow and a
  // persistent store before running the program for real. See README.
  const ambassador = createAmbassador({
    name,
    email,
    instagram,
    tiktok,
    followerRange,
    pitch,
  });

  console.log("[WHOA] New ambassador approved", {
    code: ambassador.code,
    name: ambassador.name,
    email: ambassador.email,
  });

  return NextResponse.json({
    code: ambassador.code,
    name: ambassador.name,
    portalUrl: `/portal/${ambassador.code}`,
    linkUrl: `/r/${ambassador.code}`,
  });
}
