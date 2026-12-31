import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { fetchClinicOverview } from "@/lib/go-client";
import { BookingConcierge } from "@/components/sections/BookingConcierge";

export const metadata: Metadata = {
  title: "İletişim & VIP Randevu",
  description:
    "Sea Dental Clinic İstanbul Boğazı kampüsünde 60 saniyede ücretsiz 3D ön değerlendirme ve VIP muayene randevusu oluşturun.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ tedavi?: string }>;
}) {
  const [{ data }, params] = await Promise.all([fetchClinicOverview(), searchParams]);

  return (
    <div className="bg-white text-[#0A0C10] pt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100svh-4rem)]">
        {/* LEFT 5 COLS: MONUMENTAL OBSIDIAN TULSA KING ARCHITECTURAL CONCIERGE POSTER */}
        <aside className="relative overflow-hidden bg-[#050608] text-white lg:col-span-5 flex flex-col justify-between p-8 lg:p-12">
          <img
            src="/media/clinic-aerial-bosphorus.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover archival-mono opacity-28"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050608]/88 via-[#050608]/72 to-[#050608]/95" />

          <div className="relative z-10 space-y-6">
            <p className="font-mono-measure text-[11px] text-[#6E9BFF]">
              05 / İLETİŞİM &amp; VIP HASTA CONCIERGE
            </p>
            <h1 className="font-display text-[clamp(3rem,5vw,4.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.025em] text-white">
              BOĞAZ&apos;A KARŞI
              <span className="block text-stroke-white">RANDEVU ALIN</span>
            </h1>

            {/* Framed Tulsa King Living Color Aperture inside Obsidian Poster */}
            <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden border border-white/30 bg-[#0E1015]">
              <img
                src="/media/clinic-bosphorus-vip.webp"
                alt="Panoramik Boğaz VIP Süiti"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 bottom-3 bg-[#050608]/80 px-2.5 py-1 font-mono-measure text-[10px] text-white">
                41°04&apos;K · 29°02&apos;D · 4.500 m²
              </span>
            </div>
          </div>

          <div className="relative z-10 mt-10 space-y-6">
            <div className="divide-y divide-white/12 border-t border-b border-white/12 text-sm">
              <div className="flex items-start gap-3 py-4">
                <MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#4D82FF]" />
                <span className="text-[#D2D6DF]">
                  Sea Dental Clinic Biyofilik Kampüsü, İstanbul Boğazı Sahil Hattı
                </span>
              </div>
              <div className="flex items-center gap-3 py-4 font-mono-measure">
                <Phone size={16} strokeWidth={1.5} className="shrink-0 text-[#4D82FF]" />
                <span className="text-white">+90 212 000 00 00</span>
              </div>
              <div className="flex items-center gap-3 py-4 font-mono-measure">
                <Mail size={16} strokeWidth={1.5} className="shrink-0 text-[#4D82FF]" />
                <span className="text-[#D2D6DF]">concierge@seadentalclinic.com</span>
              </div>
              <div className="flex items-start gap-3 py-4">
                <Clock size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#4D82FF]" />
                <span className="text-[#A2A9B6]">
                  Pzt – Cmt: 09:00 – 19:30 · Pazar: Uluslararası VIP Randevu
                </span>
              </div>
            </div>

            <a
              href="https://wa.me/902120000000?text=Merhaba%2C%20Sea%20Dental%20Clinic%20VIP%20randevu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noreferrer"
              className="flex h-12 w-full items-center justify-center gap-2.5 border border-white/30 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#050608]"
            >
              <MessageCircle size={16} strokeWidth={1.5} />
              <span>WhatsApp Concierge ile Hemen Yazın</span>
            </a>
          </div>
        </aside>

        {/* RIGHT 7 COLS: GALLERY-WHITE LIVE GO 1.25 BOOKING CONCIERGE */}
        <div className="lg:col-span-7 bg-white px-6 py-12 sm:px-12 lg:px-16 lg:py-16 flex items-center">
          <div className="w-full max-w-2xl mx-auto">
            <BookingConcierge
              treatments={data.treatments}
              initialTreatment={params.tedavi}
            />
          </div>
        </div>
      </div>
    </div>
  );
}