import canonicalFallback from "@/data/clinic-overview.json";
import type { ClinicOverview } from "./types";

export const GO_BACKEND_URL =
  process.env.GO_BACKEND_URL?.replace(/\/$/, "") || "http://127.0.0.1:8080";

export async function fetchClinicOverview(): Promise<{
  data: ClinicOverview;
  source: "go-engine" | "local-fallback";
  goRuntimeUs?: string | null;
}> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1400);
    const res = await fetch(`${GO_BACKEND_URL}/api/v1/clinic/overview`, {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as ClinicOverview;
      return {
        data,
        source: "go-engine",
        goRuntimeUs: res.headers.get("x-go-runtime-us"),
      };
    }
  } catch {
    // Graceful fallback if Go server is offline during static build
  }

  return {
    data: canonicalFallback as ClinicOverview,
    source: "local-fallback",
    goRuntimeUs: null,
  };
}