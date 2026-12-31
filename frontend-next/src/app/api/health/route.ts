import { NextResponse } from "next/server";
import { GO_BACKEND_URL } from "@/lib/go-client";

export async function GET() {
  try {
    const res = await fetch(`${GO_BACKEND_URL}/api/v1/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });
    if (res.ok) {
      const goHealth = await res.json();
      return NextResponse.json(
        {
          bff: "next-node-runtime",
          goConnected: true,
          goRuntimeUs: res.headers.get("x-go-runtime-us"),
          engine: goHealth,
        },
        { status: 200 }
      );
    }
  } catch {
    // Go offline fallback
  }

  return NextResponse.json(
    {
      bff: "next-node-runtime",
      goConnected: false,
      engine: null,
    },
    { status: 200 }
  );
}