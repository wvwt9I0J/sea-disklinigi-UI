"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { FounderProfile } from "@/lib/types";

interface FounderSpotlightProps {
  founder: FounderProfile;
  variant?: "home" | "about";
}

export function FounderSpotlight({ founder, variant = "home" }: FounderSpotlightProps) {
  const [portraitIdx, setPortraitIdx] = useState(variant === "about" ? 1 : 0);
  const cutout = founder.cutouts[portraitIdx] ?? "/media/ceo-mustafa-navy-cutout.png";

  return (
    <section className="relative overflow-hidden bg-[#F4F5F7] text-[#0A0C10] pt-24 lg:pt-32 hairline-t-light">
      <div className="mx-auto max-w-[1520px] px-5 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 hairline-b-light font-mono-measure text-[11px] text-[#484E5A]">
          <span>KURUCU &amp; CEO · SEA DENTAL CLINIC</span>
          <div className="flex items-center gap-2">
            {[0, 1].map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPortraitIdx(idx)}
                aria-label={`Kurucu fotoğrafı ${idx + 1}`}
                className={`h-2.5 w-6 transition-colors ${
                  portraitIdx === idx ? "bg-[#0033AF]" : "bg-black/15 hover:bg-black/35"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative pt-10 lg:pt-12">
          <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
            <p className="font-display text-[clamp(3.6rem,11vw,11.2rem)] font-bold uppercase leading-[0.91] tracking-[-0.03em] text-[#0A0C10]">
              MUSTAFA DENİZ
              <span className="block text-stroke-ink">GÜÇLÜ</span>
            </p>
          </div>

          <div className="relative z-10 -mt-6 sm:-mt-16 lg:-mt-32 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="hidden lg:col-span-3 lg:block pb-12 space-y-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-black/15 bg-[#050608]">
                <img
                  src="/media/clinic-atrium-lobby.webp"
                  alt="Sea Dental Clinic Atrium Mimarisi"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[#050608]/80 px-3 py-2 font-mono-measure text-[10px] text-white">
                  4.500 m² · BOĞAZ KAMPÜSÜ
                </div>
              </div>
              <p className="font-mono-measure text-[11px] text-[#767D8B]">
                İSTANBUL BOĞAZI · BİYOFİLİK KAMPÜS
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center items-end">
              <img
                key={cutout}
                src={cutout}
                alt={`${founder.name} — ${founder.role}`}
                className="h-[460px] sm:h-[560px] lg:h-[620px] w-auto object-contain object-bottom"
              />
            </div>

            <div className="lg:col-span-4 pb-12 space-y-6">
              <div className="h-[2px] w-12 bg-[#0033AF]" aria-hidden="true" />
              <blockquote className="font-display text-3xl font-semibold leading-[1.02] text-[#0A0C10] sm:text-4xl">
                &ldquo;{founder.statement}&rdquo;
              </blockquote>
              <p className="text-sm leading-relaxed text-[#484E5A] sm:text-base">
                {founder.philosophy}
              </p>
              <div className="pt-4 border-t border-black/12 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#0A0C10]">{founder.name}</p>
                  <p className="font-mono-measure text-[11px] text-[#767D8B]">
                    Kurucu &amp; CEO · Sea Dental Clinic
                  </p>
                </div>
                {variant === "home" && (
                  <Link
                    href="/hakkimizda"
                    className="inline-flex h-10 items-center gap-2 bg-[#0A0C10] px-5 text-xs font-medium text-white hover:bg-[#0033AF] transition-colors"
                  >
                    <span>Hakkımızda</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}