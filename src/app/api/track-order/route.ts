import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const orderNumber = typeof body?.orderNumber === "string" ? body.orderNumber.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  if (!orderNumber || !phone) {
    return NextResponse.json({ ok: false, message: "Enter both an order number and a mobile number." }, { status: 400 });
  }

  return NextResponse.json(
    {
      ok: false,
      message:
        "Order tracking is not connected to an order database. No status is shown, because no orders are stored yet.",
    },
    { status: 501 },
  );
}
