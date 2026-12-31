import { NextRequest, NextResponse } from "next/server";
import { GO_BACKEND_URL } from "@/lib/go-client";

const fallbackSlots = [
  { time: "09:30", available: true, suite: "Boğaz VIP Süit" },
  { time: "11:00", available: true, suite: "Koi Bahçe Süiti" },
  { time: "13:30", available: true, suite: "Boğaz VIP Süit" },
  { time: "15:00", available: true, suite: "Koi Bahçe Süiti" },
  { time: "16:30", available: true, suite: "Boğaz VIP Süit" },
  { time: "18:00", available: true, suite: "Koi Bahçe Süiti" },
];

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") || "";
  try {
    const url = date
      ? `${GO_BACKEND_URL}/api/v1/appointments/slots?date=${encodeURIComponent(date)}`
      : `${GO_BACKEND_URL}/api/v1/appointments/slots`;
    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (res.ok) {
      const payload = await res.json();
      return NextResponse.json(
        { ...payload, engine: "go", goRuntimeUs: res.headers.get("x-go-runtime-us") },
        { status: 200 }
      );
    }
  } catch {
    // Fallback when Go engine is offline
  }

  return NextResponse.json(
    { date, slots: fallbackSlots, engine: "next-fallback" },
    { status: 200 }
  );
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Geçersiz başvuru verisi" }, { status: 400 });
  }

  try {
    const res = await fetch(`${GO_BACKEND_URL}/api/v1/appointments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(2500),
    });
    const payload = await res.json();
    return NextResponse.json(
      { ...payload, engine: "go", goRuntimeUs: res.headers.get("x-go-runtime-us") },
      { status: res.status }
    );
  } catch {
    // Deterministic Node BFF fallback if Go engine is not running yet
    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").trim();
    if (fullName.length < 2 || phone.length < 7) {
      return NextResponse.json(
        { error: "Lütfen ad soyad ve geçerli bir telefon numarası giriniz" },
        { status: 422 }
      );
    }
    const code = "SEA-" + Math.random().toString(16).slice(2, 8).toUpperCase();
    return NextResponse.json(
      {
        message: "VIP ön değerlendirme randevunuz alındı",
        engine: "next-fallback",
        appointment: {
          ...body,
          code,
          status: "confirmed",
          createdAt: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  }
}