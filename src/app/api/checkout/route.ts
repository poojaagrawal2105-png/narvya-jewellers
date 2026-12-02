import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json({ ok: false, message: "Your bag is empty. No order was created." }, { status: 400 });
  }

  const key = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key || !secret) {
    return NextResponse.json(
      {
        ok: false,
        code: "PAYMENTS_NOT_CONFIGURED",
        message:
          "Payments are not enabled. Add Razorpay keys and server-side order verification before accepting payment. No order was created and no payment was taken.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    {
      ok: false,
      code: "VERIFICATION_REQUIRED",
      message:
        "Payment keys are present, but order creation stays off until signature verification is implemented. No payment was taken and no order was created.",
    },
    { status: 501 },
  );
}
