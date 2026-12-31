import type { Metadata } from "next";
import { fetchClinicOverview } from "@/lib/go-client";
import { PortfolioGallery } from "@/components/sections/PortfolioGallery";
import { PerspectivePlane } from "@/components/motion/PerspectivePlane";

export const metadata: Metadata = {
  title: "Portföy",
  description:
    "Sea Dental Clinic 4.500 m² biyofilik sağlık kampüsü, panoramik Boğaz VIP süitleri, 3D CBCT, sterilizasyon üssü ve okyanus temalı pedodonti süiti.",
};

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const { data } = await fetchClinicOverview();

  return (
    <div className="bg-white text-[#0A0C10]">
      {/* PURE SEA DENTAL BRAND OPENING WITH 3D DEPTH-LAYERED ARCHITECTURE (ZERO DUPLICATE 3D TOOTH) */}
      <section className="relative min-h-[88svh] overflow-hidden bg-[#050608] pt-24 pb-20 text-white flex flex-col justify-between">
        <img
          src="/media/clinic-bosphorus-vip.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover archival-mono opacity-24"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050608]/85 via-[#050608]/60 to-[#050608]" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1520px] flex-1 grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-measure text-xs text-[#6E9BFF]">
              PORTFÖY · SEA DENTAL CLINIC KAMPÜSÜ
            </p>
            <h1 className="font-display text-[clamp(3.6rem,8.4vw,8.4rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em] text-white">
              BOĞAZ&apos;IN HUZURU,
              <span className="block text-stroke-white">KLİNİĞİN ZİRVESİ</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-[#A2A9B6] sm:text-base">
              Botanik bahçeli dış cephe, çift katlı cam atrium, Boğaz Köprüsü manzaralı VIP
              süitler, 3D CBCT tanı merkezi, çift B sınıfı sterilizasyon üssü ve okyanus temalı
              pedodonti süitimizden seçkiler.
            </p>
          </div>

          <div className="lg:col-span-7">
            <PerspectivePlane
              mainImage="/media/clinic-exterior-walkway.webp"
              mainAlt="Sea Dental Clinic botanik bahçeli modern dış cephe yürüyüş yolu"
              popImage="/media/clinic-pedodonti-ocean.webp"
              popAlt="Okyanus ve balina duvar resimli Pedodonti Süiti"
              popCaption="OKYANUS TEMALI PEDODONTİ"
              popPosition="bottom-left"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1520px] px-5 py-24 lg:px-10">
        <PortfolioGallery items={data.portfolio} />
      </div>
    </div>
  );
}