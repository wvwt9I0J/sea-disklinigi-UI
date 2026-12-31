"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import type { PortfolioItem } from "@/lib/types";

const CATEGORIES = [
  "Tümü",
  "Biyofilik Mimari",
  "Boğaz VIP Süit",
  "3D CBCT & Dijital",
  "Okyanus Pedodonti",
  "Sterilizasyon",
];

const COMPARATORS = [
  {
    id: "exterior",
    title: "Biyofilik Giriş",
    leftLabel: "Dış Cephe Hatları",
    rightLabel: "Botanik Bahçe & Koi Göleti",
    image: "/media/clinic-exterior-walkway.webp",
  },
  {
    id: "vip",
    title: "Boğaz VIP Süit",
    leftLabel: "Süit Mimarisi",
    rightLabel: "360° Boğaz Köprüsü Manzarası",
    image: "/media/clinic-bosphorus-vip.webp",
  },
  {
    id: "atrium",
    title: "Cam Atrium",
    leftLabel: "Kavisli Karşılama",
    rightLabel: "Doğal Gün Işığı",
    image: "/media/clinic-atrium-lobby.webp",
  },
];

export function PortfolioGallery({ items }: { items: PortfolioItem[] }) {
  // Exclude duplicate colosseum tooth from portfolio gallery so it lives EXCLUSIVELY in one spot!
  const cleanItems = items.filter((item) => item.id !== "p-art-colosseum" && item.category !== "Dental Sanat");

  const [selectedCat, setSelectedCat] = useState("Tümü");
  const [sliderPos, setSliderPos] = useState(52);
  const [compIdx, setCompIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<number>(0);

  const filtered =
    selectedCat === "Tümü" ? cleanItems : cleanItems.filter((item) => item.category === selectedCat);

  const currentComp = COMPARATORS[compIdx];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === "ArrowLeft") setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, filtered.length]);

  return (
    <div className="space-y-24">
      {/* ARCHITECTURAL DAYLIGHT COMPARATOR (PURE CLINIC COPY) */}
      <section className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between hairline-b-light pb-6">
          <div>
            <p className="font-mono-measure text-xs text-[#0033AF]">4.500 m² BİYOFİLİK KAMPÜS</p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-[#0A0C10] sm:text-5xl">
              Mekân ve Gün Işığı Detayları
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {COMPARATORS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCompIdx(i)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors ${
                  compIdx === i
                    ? "border-[#0033AF] bg-[#0033AF] text-white"
                    : "border-black/15 text-[#484E5A] hover:border-[#0A0C10] hover:text-[#0A0C10]"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050608] select-none">
          <img src={currentComp.image} alt={currentComp.title} className="h-full w-full object-cover" />

          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img src={currentComp.image} alt="" aria-hidden="true" className="h-full w-full object-cover archival-mono" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-[#0033AF]"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -left-4 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-[#0033AF] text-white">
              <ChevronLeft size={14} strokeWidth={1.75} />
              <ChevronRight size={14} strokeWidth={1.75} className="-ml-1.5" />
            </div>
          </div>

          <div className="pointer-events-none absolute left-5 top-5 bg-[#050608]/80 px-3 py-1.5 font-mono-measure text-[11px] text-[#C2C8D4]">
            {currentComp.leftLabel}
          </div>
          <div className="pointer-events-none absolute right-5 top-5 bg-[#0033AF]/90 px-3 py-1.5 font-mono-measure text-[11px] text-white">
            {currentComp.rightLabel}
          </div>

          <input
            type="range"
            min={8}
            max={92}
            value={sliderPos}
            aria-label="Klinik mekân karşılaştırma sürgüsü"
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </section>

      {/* FILTERABLE CLINIC SPACES GALLERY */}
      <section className="space-y-10">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 hairline-b-light pb-4">
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCat(cat);
                  setLightboxIdx(null);
                }}
                className={`relative pb-3 text-sm font-medium transition-colors ${
                  active ? "text-[#0033AF]" : "text-[#767D8B] hover:text-[#0A0C10]"
                }`}
              >
                {cat}
                {active && <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#0033AF]" />}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
          {filtered.map((item, idx) => {
            const colSpan =
              item.aspect === "tall" ? "md:col-span-5" : idx % 3 === 0 ? "md:col-span-7" : "md:col-span-6";
            const imgAspect = item.aspect === "tall" ? "aspect-[4/5]" : "aspect-[16/10]";

            return (
              <article key={item.id} className={`${colSpan} group space-y-4`}>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`relative block w-full overflow-hidden bg-[#050608] text-left ${imgAspect}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-[#050608]/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 size={15} strokeWidth={1.5} />
                  </span>
                </button>

                <div className="flex items-start justify-between gap-4 border-t border-black/10 pt-3">
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-bold uppercase text-[#0A0C10] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#484E5A] max-w-xl">{item.description}</p>
                  </div>
                  <div className="shrink-0 text-right font-mono-measure">
                    <p className="text-xs font-medium text-[#0033AF]">{item.metric}</p>
                    <p className="text-[11px] text-[#767D8B]">{item.location}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* OFFICIAL CLINIC FILMS */}
      <section className="space-y-8 hairline-t-light pt-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-measure text-xs text-[#0033AF]">KLİNİK TANITIM FİLMLERİ</p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-[#0A0C10] sm:text-5xl">
              Sea Dental Clinic Turu
            </h2>
          </div>
          <div className="flex gap-2">
            {["Kampüs & VIP Süitler", "CBCT & Dijital Gülüş"].map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveVideo(i)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border transition-colors ${
                  activeVideo === i
                    ? "border-[#0033AF] bg-[#0033AF] text-white"
                    : "border-black/15 text-[#484E5A] hover:border-[#0A0C10] hover:text-[#0A0C10]"
                }`}
              >
                <Play size={13} strokeWidth={1.5} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050608]">
          <video
            key={activeVideo}
            controls
            playsInline
            poster={activeVideo === 0 ? "/media/clinic-film-1-poster.webp" : "/media/clinic-film-2-poster.webp"}
            className="h-full w-full object-cover"
          >
            <source src={activeVideo === 0 ? "/videos/sea-clinic-film-1.mp4" : "/videos/sea-clinic-film-2.mp4"} type="video/mp4" />
          </video>
        </div>
      </section>

      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIdx].title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050608]/96 p-6 text-white backdrop-blur-md"
        >
          <div className="flex items-center justify-between">
            <div className="font-mono-measure text-xs text-[#A2A9B6]">
              {String(lightboxIdx + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")} · {filtered[lightboxIdx].category}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Görseli kapat"
              className="flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:bg-white/10"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            <img src={filtered[lightboxIdx].image} alt={filtered[lightboxIdx].title} className="max-h-[76vh] max-w-full object-contain" />
          </div>

          <div className="mx-auto flex w-full max-w-5xl items-end justify-between gap-6 border-t border-white/12 pt-4">
            <div>
              <h3 className="font-display text-3xl font-bold uppercase text-white">{filtered[lightboxIdx].title}</h3>
              <p className="text-sm text-[#A2A9B6]">{filtered[lightboxIdx].description}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                aria-label="Önceki görsel"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)}
                className="flex h-10 w-10 items-center justify-center border border-white/20 hover:bg-white/10"
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="Sonraki görsel"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                className="flex h-10 w-10 items-center justify-center border border-white/20 hover:bg-white/10"
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}