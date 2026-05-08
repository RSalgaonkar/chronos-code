import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "chronos-code",
    timestamp: new Date().toISOString()
  });
}