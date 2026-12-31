"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Calendar, CheckCircle2, Clock, Loader2 } from "lucide-react";
import type { AppointmentRecord, SlotAvailability, Treatment } from "@/lib/types";

interface BookingConciergeProps {
  treatments: Treatment[];
  initialTreatment?: string;
}

const SUITES = [
  "Panoramik Boğaz VIP Süiti",
  "Koi Göleti Bahçe Süiti",
  "Okyanus Pedodonti Süiti",
];

function getTomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function BookingConcierge({ treatments, initialTreatment }: BookingConciergeProps) {
  const [date, setDate] = useState<string>(getTomorrowISO);
  const [slots, setSlots] = useState<SlotAvailability[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [engineInfo, setEngineInfo] = useState<string>("");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [treatment, setTreatment] = useState(
    initialTreatment || treatments[0]?.title || "Ücretsiz 3D Ön Değerlendirme"
  );
  const [suiteType, setSuiteType] = useState(SUITES[0]);
  const [selectedSlot, setSelectedSlot] = useState("11:00");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{
    appointment: AppointmentRecord;
    engine?: string;
    goRuntimeUs?: string | null;
  } | null>(null);

  useEffect(() => {
    let active = true;
    setLoadingSlots(true);
    fetch(`/api/appointments?date=${encodeURIComponent(date)}`)
      .then((r) => r.json())
      .then((payload) => {
        if (!active) return;
        const list: SlotAvailability[] = Array.isArray(payload.slots) ? payload.slots : [];
        setSlots(list);
        const firstOpen = list.find((s) => s.available);
        if (firstOpen) setSelectedSlot(firstOpen.time);
        setEngineInfo(
          payload.engine === "go"
            ? `Go 1.25 API · ${payload.goRuntimeUs ?? "<100"} µs`
            : "Next.js Node BFF"
        );
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [date]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          treatment,
          preferredDate: date,
          preferredSlot: selectedSlot,
          suiteType,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Randevu oluşturulamadı. Bilgilerinizi kontrol ediniz.");
        return;
      }

      setConfirmed({
        appointment: data.appointment,
        engine: data.engine,
        goRuntimeUs: data.goRuntimeUs,
      });

      // Refresh slot availability immediately
      const refreshed = await fetch(`/api/appointments?date=${encodeURIComponent(date)}`).then(
        (r) => r.json()
      );
      if (Array.isArray(refreshed.slots)) {
        setSlots(refreshed.slots);
      }
    } catch {
      setError("Sunucu bağlantısında geçici bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    const a = confirmed.appointment;
    return (
      <div className="space-y-8 border-t-2 border-[#0033AF] bg-[#F5F6F8] p-8 sm:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 size={28} strokeWidth={1.5} className="shrink-0 text-[#0033AF]" />
          <div className="space-y-2">
            <p className="font-mono-measure text-xs text-[#0033AF]">RANDEVU ONAY KODU</p>
            <h3 className="font-display text-4xl font-semibold text-[#0B0D12]">{a.code}</h3>
            <p className="text-sm leading-relaxed text-[#4A505C]">
              Sayın <strong className="font-semibold text-[#0B0D12]">{a.fullName}</strong>, VIP ön
              değerlendirme talebiniz kaydedildi. Kişisel hasta danışmanınız seçtiğiniz saat
              öncesinde sizinle iletişime geçecektir.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 border-t border-black/10 pt-6 sm:grid-cols-3 text-sm">
          <div>
            <dt className="text-xs text-[#767D8B]">Tarih ve Saat</dt>
            <dd className="mt-1 font-mono-measure font-medium text-[#0B0D12]">
              {a.preferredDate} · {a.preferredSlot}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#767D8B]">Tedavi Odağı</dt>
            <dd className="mt-1 font-medium text-[#0B0D12]">{a.treatment}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#767D8B]">Tercih Edilen Süit</dt>
            <dd className="mt-1 font-medium text-[#0B0D12]">{a.suiteType}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
          <span className="font-mono-measure text-xs text-[#767D8B]">
            {confirmed.engine === "go"
              ? `Go 1.25 Engine kaydı tamamlandı (${confirmed.goRuntimeUs ?? "<200"} µs)`
              : "Node BFF kaydı tamamlandı"}
          </span>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setFullName("");
              setPhone("");
              setEmail("");
              setNotes("");
            }}
            className="h-11 border border-[#0B0D12] px-5 text-sm font-medium text-[#0B0D12] hover:bg-[#0B0D12] hover:text-white transition-colors"
          >
            Yeni Randevu Oluştur
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      <div className="flex flex-wrap items-center justify-between gap-2 hairline-b-light pb-4">
        <h2 className="font-display text-3xl font-semibold text-[#0B0D12] sm:text-4xl">
          60 Saniyede VIP Ön Değerlendirme
        </h2>
        {engineInfo && (
          <span className="font-mono-measure text-[11px] text-[#0033AF]">{engineInfo}</span>
        )}
      </div>

      {/* Personal Contact Row */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-xs font-medium text-[#4A505C]">Ad Soyad *</span>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Adınız Soyadınız"
            className="h-12 w-full border-b border-black/25 bg-transparent px-1 text-base text-[#0B0D12] placeholder:text-[#98A0AE] focus:border-[#0033AF] focus:outline-none"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs font-medium text-[#4A505C]">Telefon *</span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+90 5XX XXX XX XX"
            className="h-12 w-full border-b border-black/25 bg-transparent px-1 text-base text-[#0B0D12] placeholder:text-[#98A0AE] focus:border-[#0033AF] focus:outline-none font-mono-measure"
          />
        </label>
      </div>

      {/* Email & Treatment */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-xs font-medium text-[#4A505C]">E-posta</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ornek@alanadi.com"
            className="h-12 w-full border-b border-black/25 bg-transparent px-1 text-base text-[#0B0D12] placeholder:text-[#98A0AE] focus:border-[#0033AF] focus:outline-none"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs font-medium text-[#4A505C]">İlgilendiğiniz Tedavi</span>
          <select
            value={treatment}
            onChange={(e) => setTreatment(e.target.value)}
            className="h-12 w-full border-b border-black/25 bg-transparent px-1 text-base text-[#0B0D12] focus:border-[#0033AF] focus:outline-none"
          >
            <option value="Ücretsiz 3D Ön Değerlendirme">Ücretsiz 3D Ön Değerlendirme</option>
            {treatments.map((t) => (
              <option key={t.id} value={t.title}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Date & Suite Preference */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="flex items-center gap-2 text-xs font-medium text-[#4A505C]">
            <Calendar size={14} strokeWidth={1.5} />
            <span>Tercih Edilen Tarih</span>
          </span>
          <input
            type="date"
            value={date}
            min={getTomorrowISO()}
            onChange={(e) => setDate(e.target.value)}
            className="h-12 w-full border-b border-black/25 bg-transparent px-1 text-base text-[#0B0D12] font-mono-measure focus:border-[#0033AF] focus:outline-none"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs font-medium text-[#4A505C]">Süit Tercihi</span>
          <select
            value={suiteType}
            onChange={(e) => setSuiteType(e.target.value)}
            className="h-12 w-full border-b border-black/25 bg-transparent px-1 text-base text-[#0B0D12] focus:border-[#0033AF] focus:outline-none"
          >
            {SUITES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Live Go-backed Slot Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#4A505C]">
          <span className="flex items-center gap-2 font-medium">
            <Clock size={14} strokeWidth={1.5} />
            <span>Müsait Randevu Saatleri</span>
          </span>
          {loadingSlots && <span className="font-mono-measure">Güncelleniyor...</span>}
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {slots.map((slot) => {
            const selected = selectedSlot === slot.time && slot.available;
            return (
              <button
                key={slot.time}
                type="button"
                disabled={!slot.available}
                onClick={() => setSelectedSlot(slot.time)}
                className={`flex flex-col items-center justify-center border py-3 text-center transition-colors ${
                  !slot.available
                    ? "cursor-not-allowed border-black/8 bg-[#F5F6F8] text-[#98A0AE] line-through"
                    : selected
                      ? "border-[#0033AF] bg-[#0033AF] text-white"
                      : "border-black/15 text-[#0B0D12] hover:border-[#0033AF]"
                }`}
              >
                <span className="font-mono-measure text-sm font-medium">{slot.time}</span>
                <span
                  className={`mt-0.5 text-[10px] ${
                    selected ? "text-white/80" : "text-[#767D8B]"
                  }`}
                >
                  {slot.available ? "Müsait" : "Dolu"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Notes */}
      <label className="block space-y-2">
        <span className="text-xs font-medium text-[#4A505C]">
          Notunuz veya Hassasiyetleriniz (Opsiyonel)
        </span>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Örn: İlk muayene ve dijital gülüş önizlemesi, çocuk tanışma seansı veya diş hekimi hassasiyeti"
          className="w-full border-b border-black/25 bg-transparent py-2 px-1 text-sm text-[#0B0D12] placeholder:text-[#98A0AE] focus:border-[#0033AF] focus:outline-none"
        />
      </label>

      {error && (
        <p role="alert" className="border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#767D8B] max-w-sm">
          İlk randevuda klinik muayene esas alınır; 3D tomografi yalnızca hekim kararıyla düşük
          doz protokolünde uygulanır.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-13 items-center gap-2.5 bg-[#0033AF] px-8 text-sm font-medium text-white transition-colors hover:bg-[#00278A] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Kaydediliyor</span>
            </>
          ) : (
            <>
              <span>Online Randevu Oluştur</span>
              <ArrowUpRight size={17} strokeWidth={1.5} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}