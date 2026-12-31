import { NextResponse } from "next/server";
import { fetchClinicOverview } from "@/lib/go-client";

export async function GET() {
  const result = await fetchClinicOverview();
  const headers: Record<string, string> = {
    "X-Data-Source": result.source,
  };
  if (result.goRuntimeUs) {
    headers["X-Go-Runtime-Us"] = result.goRuntimeUs;
  }
  return NextResponse.json(result.data, { status: 200, headers });
}