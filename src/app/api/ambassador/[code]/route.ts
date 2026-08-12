import { NextRequest, NextResponse } from "next/server";
import { getAmbassadorByCode, updatePayout } from "@/lib/ambassadorStore";

// Ambassador dashboard payload: stats, recent orders, tier, payout info.
// Also callable directly for a future mobile app.
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const ambassador = getAmbassadorByCode(code);

  if (!ambassador) {
    return NextResponse.json(
      { error: "We couldn't find that ambassador." },
      { status: 404 }
    );
  }

  return NextResponse.json(ambassador);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const body = await request.json();
  const { method, destination } = body ?? {};

  if (!method || !destination) {
    return NextResponse.json(
      { error: "Choose a payout method and enter your destination." },
      { status: 400 }
    );
  }

  const ambassador = updatePayout(code, { method, destination });
  if (!ambassador) {
    return NextResponse.json(
      { error: "We couldn't find that ambassador." },
      { status: 404 }
    );
  }

  return NextResponse.json(ambassador);
}
