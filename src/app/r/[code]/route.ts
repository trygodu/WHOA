import { NextRequest, NextResponse } from "next/server";
import { getAmbassadorByCode, recordClick } from "@/lib/ambassadorStore";

const STORE_URL = "https://www.wearewhoa.art";

// The "special link" every ambassador shares. Logs a click, then forwards
// to the live WHOA store with the ambassador's code attached so it can
// auto-apply the 15% discount and attribute the resulting order.
//
// NOTE: ref/promo as query params is a placeholder handoff — this app
// doesn't control wearewhoa.art's storefront. Wiring real attribution
// needs one of: a Shopify (or equivalent) discount-code deep link plus an
// order-webhook back to this app's /api/ambassador endpoints, or a shared
// affiliate platform. Until that's wired up, clicks are tracked here but
// orders placed on the live store are NOT reported back automatically —
// see README.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const ambassador = getAmbassadorByCode(code);

  if (!ambassador) {
    return NextResponse.redirect(STORE_URL, { status: 302 });
  }

  recordClick(ambassador.code);

  const destination = new URL(STORE_URL);
  destination.searchParams.set("ref", ambassador.code);
  destination.searchParams.set("promo", ambassador.code);

  return NextResponse.redirect(destination.toString(), { status: 302 });
}
