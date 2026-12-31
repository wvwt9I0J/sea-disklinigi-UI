"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Phone, Clock } from "lucide-react";

interface HealthState {
  goConnected: boolean;
  goRuntimeUs?: string | null;
  engine?: { goVersion?: string; bookings?: number } | null;
}

export function SiteFooter() {
  const [health, setHealth] = useState<HealthState | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setHealth(d);
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-[#090B0F] text-[#F6F7FA] hairline-t-dark">
      <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-20 lg:px-12 lg:pt-28">
        <div className="grid grid-cols-1 gap-12 pb-20 lg:grid-cols-12 hairline-b-dark">
          <div className="lg:col-span-5 space-y-6">
            <img
              src="/brand/sea-logo-white.png"
              alt="Sea Dental Clinic"
              className="h-10 w-auto object-contain"
              width={132}
              height={56}
            />
            <p className="max-w-md text-base leading-relaxed text-[#A4ABB8]">
              İstanbul Boğazı&apos;nın panoramik manzarası, Zen göletli botanik bahçesi ve
              milimetre altı dijital diş hekimliği teknolojisiyle beş yıldızlı klinik mimarisi.
            </p>
            <div className="pt-2">
              <Link
                href="/iletisim"
                className="inline-flex h-12 items-center gap-2 bg-[#0033AF] px-6 text-sm font-medium text-white transition-colors hover:bg-[#00278A]"
              >
                <span>Ücretsiz 3D Ön Değerlendirme</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-medium text-[#717887]">Sayfalar</h3>
            <ul className="space-y-3 text-sm text-[#D2D6DF]">
              <li><Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link></li>
              <li><Link href="/hakkimizda" className="hover:text-white transition-colors">Hakkımızda</Link></li>
              <li><Link href="/doktorlarimiz" className="hover:text-white transition-colors">Doktorlarımız</Link></li>
              <li><Link href="/portfoy" className="hover:text-white transition-colors">Portföy</Link></li>
              <li><Link href="/iletisim" className="hover:text-white transition-colors">İletişim & Randevu</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-medium text-[#717887]">Klinik Odakları</h3>
            <ul className="space-y-3 text-sm text-[#D2D6DF]">
              <li>Dijital Gülüş Tasarımı</li>
              <li>Kılavuzlu 3D İmplantoloji</li>
              <li>75 µm CBCT Görüntüleme</li>
              <li>Çift B Sınıfı Sterilizasyon</li>
              <li>Okyanus Temalı Pedodonti</li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-medium text-[#717887]">Boğaz Kampüsü</h3>
            <ul className="space-y-3 text-sm text-[#D2D6DF]">
              <li className="flex items-start gap-3">
                <MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#4D82FF]" />
                <span>İstanbul Boğazı Sahil Hattı, 4.500 m² Biyofilik Kampüs</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} strokeWidth={1.5} className="shrink-0 text-[#4D82FF]" />
                <span className="font-mono-measure">+90 212 000 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} strokeWidth={1.5} className="shrink-0 text-[#4D82FF]" />
                <span>Pazartesi – Cumartesi · 09:00 – 19:30</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental typographic close */}
        <div className="py-10 overflow-hidden select-none">
          <p className="font-display text-[clamp(3.2rem,11.5vw,10.5rem)] font-semibold leading-[0.88] tracking-[-0.03em] text-white/[0.07]">
            SEA DENTAL CLINIC
          </p>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-[#717887] sm:flex-row sm:items-center sm:justify-between hairline-t-dark">
          <p>© {new Date().getFullYear()} Sea Dental Clinic · Kurucu &amp; CEO: Mustafa Deniz Güçlü</p>
          <div className="flex flex-wrap items-center gap-6 font-mono-measure">
            <span>
              {health?.goConnected
                ? `Go API Aktif · ${health.engine?.goVersion ?? "go1.25"} · ${health.goRuntimeUs ?? "<100"} µs`
                : "Next.js Node BFF Aktif"}
            </span>
            <span>İstanbul, Türkiye</span>
          </div>
        </div>
      </div>
    </footer>
  );
}