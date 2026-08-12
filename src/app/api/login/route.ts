import { NextRequest, NextResponse } from "next/server";
import { getAmbassadorByCode, getAmbassadorByEmail } from "@/lib/ambassadorStore";

// Demo-only auth: resolves an ambassador by promo code or email, no
// password. Good enough to gate the portal for a prototype; replace with
// real authentication (magic link, password + hashing, or an identity
// provider) before this handles real payout information.
export async function POST(request: NextRequest) {
  const body = await request.json();
  const identifier = (body?.identifier ?? "").trim();

  if (!identifier) {
    return NextResponse.json(
      { error: "Enter your promo code or the email you applied with." },
      { status: 400 }
    );
  }

  const ambassador = identifier.includes("@")
    ? getAmbassadorByEmail(identifier)
    : getAmbassadorByCode(identifier);

  if (!ambassador) {
    return NextResponse.json(
      {
        error:
          "We couldn't find that ambassador. Double-check your code or email, or apply if you're new.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ code: ambassador.code });
}
