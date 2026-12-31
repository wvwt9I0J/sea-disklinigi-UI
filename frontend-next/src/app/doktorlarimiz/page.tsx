import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { fetchClinicOverview } from "@/lib/go-client";
import { FounderSpotlight } from "@/components/sections/FounderSpotlight";
import { PerspectivePlane } from "@/components/motion/PerspectivePlane";

export const metadata: Metadata = {
  title: "Doktorlarımız",
  description:
    "Kurucu & CEO Mustafa Deniz Güçlü liderliğinde Sea Dental Clinic multidisipliner hekim kadrosu ve bilimsel diş hekimliği protokolleri.",
};

export const dynamic = "force-dynamic";

export default async function DoctorsPage() {
  const { data } = await fetchClinicOverview();

  return (
    <div className="bg-white text-[#0A0C10] pt-16">
      {/* SWISS ARCHITECTURAL OPENING — PURE PDF COPY */}
      <section className="relative overflow-hidden bg-white py-16 lg:py-24 hairline-b-light">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="mx-auto grid h-full max-w-[1520px] grid-cols-12 px-10">
            <div className="col-span-4 border-l border-black/[0.06]" />
            <div className="col-span-4 border-l border-black/[0.06]" />
            <div className="col-span-4 border-l border-r border-black/[0.06]" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1520px] px-5 lg:px-10 space-y-10">
          <div className="flex items-center justify-between font-mono-measure text-[11px] text-[#0033AF]">
            <span>DOKTORLARIMIZ · UZMAN KADRO &amp; KLİNİK BİRİMLERİ</span>
            <span className="hidden sm:inline text-[#767D8B]">SEA DENTAL CLINIC</span>
          </div>

          <h1 className="font-display text-[clamp(3.6rem,9.8vw,9.8rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em] text-[#0A0C10]">
            TEKNOLOJİ ARAÇTIR,
            <span className="block text-stroke-ink">TEMEL KLİNİK BİLGİDİR</span>
          </h1>

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 pt-4">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-sm leading-relaxed text-[#484E5A] sm:text-base">
                Dijital gülüş tasarımı yalnızca ekranda estetik bir dizilim oluşturmak değil;
                estetik, fonksiyon ve biyolojik uyumun birlikte planlanmasıdır. Sağlıklı diş
                dokusunu korumak her tedavide birincil önceliğimizdir.
              </p>
              <Link
                href="/iletisim"
                className="inline-flex h-12 items-center gap-2 bg-[#0033AF] px-6 text-xs font-medium text-white hover:bg-[#002685] transition-colors"
              >
                <span>Ücretsiz 3D Ön Değerlendirme</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <PerspectivePlane
                mainImage="/media/clinic-doctors-welcome.webp"
                mainAlt="Klinik girişinde bahçe ve gölet eşliğinde hekim karşılaması"
                popImage="/media/clinic-bosphorus-consult.webp"
                popAlt="Boğaz VIP süitinde dijital gülüş planlaması"
                popCaption="BOĞAZ VIP SÜİT KONSÜLTASYONU"
                popPosition="top-right"
              />
            </div>
          </div>
        </div>
      </section>

      <FounderSpotlight founder={data.founder} variant="home" />

      {/* 4 MULTIDISCIPLINARY CLINICAL DEPARTMENTS */}
      <section className="bg-[#050608] py-24 lg:py-32 text-[#F5F6F8]">
        <div className="mx-auto max-w-[1520px] px-5 lg:px-10 space-y-20">
          <div className="hairline-b-dark pb-8">
            <p className="font-mono-measure text-xs text-[#6E9BFF]">MULTİDİSİPLİNER UZMANLIK</p>
            <h2 className="mt-2 font-display text-5xl font-bold uppercase leading-[0.9] sm:text-6xl">
              Her Süit, Kendi Uzmanlık Disiplini İçin Tasarlandı
            </h2>
          </div>

          <div className="divide-y divide-white/12">
            {data.departments.map((dept, idx) => (
              <article key={dept.id} className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12">
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/20 bg-[#0E1015]">
                    <img src={dept.image} alt={dept.department} className="h-full w-full object-cover" />
                    <span className="absolute left-4 top-4 bg-[#050608]/85 px-3 py-1 font-mono-measure text-[10px] text-[#9BB7FF]">
                      {dept.suiteName}
                    </span>
                  </div>
                </div>

                <div className={`lg:col-span-5 space-y-5 ${idx % 2 === 1 ? "lg:order-1 lg:pr-8" : "lg:pl-8"}`}>
                  <p className="font-mono-measure text-xs text-[#6E9BFF]">
                    {String(idx + 1).padStart(2, "0")} / {dept.leadRole}
                  </p>
                  <h3 className="font-display text-4xl font-bold uppercase leading-[0.94] text-white sm:text-5xl">
                    {dept.department}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#C2C8D4] sm:text-base">{dept.description}</p>
                  <p className="border-l-2 border-[#0033AF] pl-4 text-xs leading-relaxed text-[#A2A9B6]">
                    {dept.methodology}
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 font-mono-measure text-[11px] text-white/85">
                    {dept.technologies.map((tech) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <ShieldCheck size={14} strokeWidth={1.5} className="text-[#4D82FF]" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLINICAL DIAGNOSTICS & EXPERT LITERATURE (ZERO REPEATED 3D TOOTH) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1520px] px-5 lg:px-10 space-y-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono-measure text-xs text-[#0033AF]">KORUYUCU VE KİŞİYE ÖZEL YAKLAŞIM</p>
              <h2 className="font-display text-5xl font-bold uppercase leading-[0.9]">
                Hekim–Hasta İletişiminde Tam Şeffaflık
              </h2>
              <p className="text-sm leading-relaxed text-[#484E5A] sm:text-base">
                Dijital önizleme bir sonuç garantisi değil, hekim-hasta iletişimini güçlendiren
                bir planlama aracıdır. Uygun vakalarda beyazlatma, kompozit bonding veya
                ortodonti gibi koruyucu seçenekler öncelikle değerlendirilir.
              </p>
            </div>
            <div className="lg:col-span-7">
              <PerspectivePlane
                mainImage="/media/clinic-cbct-3d.webp"
                mainAlt="3D Dental Tomografi (CBCT) çekim ünitesi ve dijital radyoloji kontrol masası"
                popImage="/media/clinic-bosphorus-vip.webp"
                popAlt="Boğaz manzaralı VIP tedavi odası"
                popCaption="75–200 µm CBCT & ALARA"
                popPosition="bottom-left"
              />
            </div>
          </div>

          <div className="space-y-8 hairline-t-light pt-14">
            <h3 className="font-display text-4xl font-bold uppercase">
              Uzman Diş Hekimlerinin Görüşleri ve Literatür Dayanakları
            </h3>
            <div className="divide-y divide-black/12 border-t border-b border-black/12">
              {data.citations.map((c) => (
                <div key={c.id} className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-baseline">
                  <div className="lg:col-span-4 space-y-1">
                    <p className="font-semibold text-[#0A0C10]">{c.topic}</p>
                    <p className="font-mono-measure text-[11px] text-[#0033AF]">{c.author}</p>
                  </div>
                  <p className="lg:col-span-8 text-sm leading-relaxed text-[#484E5A]">{c.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}