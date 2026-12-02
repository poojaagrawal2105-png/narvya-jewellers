import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || !email.includes("@") || message.length < 2) {
    return NextResponse.json({ ok: false, message: "Please add your name, email, and a message." }, { status: 400 });
  }

  if (!process.env.CONTACT_TO_EMAIL) {
    return NextResponse.json(
      {
        ok: false,
        message: "The studio inbox is not connected yet. Your message was not sent.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    {
      ok: false,
      message: "An inbox address is set, but email delivery is not implemented. Your message was not sent.",
    },
    { status: 501 },
  );
}
