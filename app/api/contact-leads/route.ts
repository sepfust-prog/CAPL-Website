import { NextResponse } from "next/server";
import { submitLead } from "@/services/strapi";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    await submitLead(payload);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, message: "Unable to submit lead" }, { status: 502 });
  }
}
