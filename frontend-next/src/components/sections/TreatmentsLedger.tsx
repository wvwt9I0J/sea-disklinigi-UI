"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import type { Treatment } from "@/lib/types";

export function TreatmentsLedger({ treatments }: { treatments: Treatment[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = treatments[activeIdx] ?? treatments[0];

  return (
    <section className="relative overflow-hidden bg-white text-[#0A0C10] py-24 lg:py-32 hairline-t-light">
      {/* Exposed Architectural Swiss Vertical Guide Rails */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="mx-auto grid h-full max-w-[1520px] grid-cols-12 px-10">
          <div className="col-span-4 border-l border-black/[0.06]" />
          <div className="col-span-4 border-l border-black/[0.06]" />
          <div className="col-span-4 border-l border-r border-black/[0.06]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1520px] px-5 lg:px-10">
        {/* Monumental Editorial Poster Header */}
        <div className="grid grid-cols-1 gap-8 pb-16 lg:grid-cols-12 lg:items-end hairline-b-light">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(3.2rem,7.2vw,6.8rem)] font-bold uppercase leading-[0.86] tracking-[-0.03em] text-[#0A0C10]">
              TEDAVİ <span className="text-stroke-ink">MİMARİSİ</span>
            </h2>
          </div>
          <div className="lg:col-span-4 space-y-2 lg:text-right">
            <p className="font-mono-measure text-[11px] text-[#0033AF]">06 KLİNİK DİSİPLİN</p>
            <p className="text-sm leading-relaxed text-[#484E5A]">
              Standart kalıplar değil; yüz oranlarınıza, biyolojik dokunuza ve düşük doz 3D
              verilerinize göre kurgulanan kişiye özel protokoller.
            </p>
          </div>
        </div>

        {/* Main Split: Brutalist-Editorial Hairline Index + Tulsa King Dual-Plane Collage Preview */}
        <div className="grid grid-cols-1 gap-12 pt-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 7 COLS: Hairline Editorial Index */}
          <div className="lg:col-span-7 divide-y divide-black/12 border-b border-black/12">
            {treatments.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={selected}
                  className="group relative flex w-full flex-col gap-3 py-7 text-left transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono-measure text-xs ${
                          selected ? "text-[#0033AF] font-medium" : "text-[#767D8B]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={`font-display text-3xl font-bold uppercase leading-[0.94] sm:text-[2.65rem] transition-colors ${
                          selected ? "text-[#0033AF]" : "text-[#0A0C10] group-hover:text-[#0033AF]"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <span className="hidden shrink-0 font-mono-measure text-[11px] text-[#767D8B] sm:inline">
                      {item.duration}
                    </span>
                  </div>

                  <p className="pl-10 text-sm leading-relaxed text-[#484E5A] max-w-2xl">
                    {item.summary}
                  </p>

                  {selected && (
                    <div className="mt-3 pl-10 lg:hidden space-y-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <ul className="space-y-2 text-xs text-[#0A0C10]">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <Check size={14} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#0033AF]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT 5 COLS: OFFSET DUAL-LAYER PERSPECTIVE COLLAGE PLATE */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24 space-y-8">
              {/* Two-layer editorial photomontage: monochrome sculptural tooth plate behind + vivid color suite popping out */}
              <div className="relative pt-8 pb-6 pr-6">
                {/* Background Monochrome Sculpture Plate */}
                <div className="absolute right-0 top-0 h-[76%] w-[56%] overflow-hidden bg-[#050608]">
                  <img
                    src="/media/art-monochrome-arch.webp"
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover archival-silver opacity-45"
                  />
                </div>

                {/* Foreground Vivid Tulsa King Aperture */}
                <div className="relative z-10 aspect-[4/3] w-[88%] overflow-hidden border-2 border-[#0A0C10] bg-[#050608] shadow-[0_28px_70px_rgba(0,0,0,0.22)]">
                  <img
                    key={active.id}
                    src={active.image}
                    alt={active.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute left-3 top-3 bg-[#050608]/85 px-2.5 py-1 font-mono-measure text-[10px] text-white">
                    {String(activeIdx + 1).padStart(2, "0")} · {active.duration}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-[#484E5A]">{active.protocol}</p>
                <ul className="space-y-2 border-t border-black/10 pt-4 text-sm text-[#0A0C10]">
                  {active.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <Check size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#0033AF]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href={`/iletisim?tedavi=${encodeURIComponent(active.title)}`}
                    className="inline-flex h-12 items-center gap-2.5 bg-[#0033AF] px-6 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#002685]"
                  >
                    <span>3D Ön Değerlendirme Planla</span>
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}