import { NextResponse } from "next/server";
import { planPriceMap } from "@/lib/stripe";

export async function POST(request: Request) {
  const { plan } = await request.json();
  return NextResponse.json({
    ok: true,
    message: "Stripe checkout placeholder",
    selectedPlan: plan,
    priceId: planPriceMap[plan as keyof typeof planPriceMap] ?? null
  });
}
