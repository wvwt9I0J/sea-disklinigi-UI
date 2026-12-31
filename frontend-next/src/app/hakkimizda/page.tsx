import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { fetchClinicOverview } from "@/lib/go-client";
import { FounderSpotlight } from "@/components/sections/FounderSpotlight";
import { PerspectivePlane } from "@/components/motion/PerspectivePlane";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Klinik Değil, Bir İyileşme Vahası — Sea Dental Clinic biyofilik mimarisi, Kurucu & CEO Mustafa Deniz Güçlü ve bilimsel dayanaklarımız.",
};

export const dynamic = "force-dynamic";

const FULL_REFERENCES = [
  { name: "Eyrice ADSM — Panoramik Röntgen ve 3D Tomografi", url: "https://eyricedis.com/dis101/panoramik-rontgen-ve-3d-tomografi" },
  { name: "Avrupadent — 3D Çene ve Diş Tomografisi ve ALARA Prensibi", url: "https://avrupadent.com.tr/3d-cene-ve-dis-tomografisi/" },
  { name: "Dentram (Prof. Dr. Serhat Yalçın) — 3D Dental Tomografi Her Hastaya Gerekli mi?", url: "https://www.dentram.com/blog/genel/3d-dental-tomografi-her-hastaya-gerekli-mi/" },
  { name: "DAS Derneği (Prof. Dr. Güven Külekçi) — Diş Hekimliğinde B Tipi Otoklav Kullanımı", url: "https://das.org.tr/kitaplar/kitap2007/yazi/guven.kulekci-das-2007-yazi.pdf" },
  { name: "Dr. Gökşen İkikarakayalı — Diş Hekimi Korkusu Olan Çocuklarda Tedavi", url: "https://goksenikikarakayali.com/dis-hekimi-korkusu-olan-cocuklarda-tedavi/" },
  { name: "Pedodonti Merkezi — Çocuğun Diş Tedavisi Korkusu Nasıl Yönetilir?", url: "https://www.pedodontist.com.tr/cocugun-dis-tedavisi-korkusu-nasil-yonetilir" },
  { name: "Uzm. Dt. Tansu Erakman (DoktorTakvimi) — Dijital Gülüş Tasarımı", url: "https://www.doktortakvimi.com/blog/dijital-gulus-tasarimi-nedir-uc-boyutlu-agiz-ici-tarama-ile-estetik-ve-fonksiyonel-dis-planlamasi-uzm-dt-tansu-erakman" },
  { name: "Dt. Ezgi Aydın — Gülüş Planlaması Karar Kriterleri", url: "https://www.dtezgiaydin.com.tr/gulus-planlamasi/" },
  { name: "ArchVision — Diş Kliniği İç Mimarisi ve Tasarımı", url: "https://archvision.com.tr/proje/dis-klinigi-ic-mimarisi" },
  { name: "İpek Baycan — Modern Diş Kliniği Tasarımları", url: "https://ipekbaycan.com/tr/modern-dis-klinigi-tasarimlari-hasta-deneyimini-guclendiren-detaylar/" },
  { name: "HC International Clinic — Hasta Odaklı Mimari Sağlıkta Ne Sağlar?", url: "https://hcintclinic.com/hasta-odakli-mimari-saglikta-ne-saglar/" },
  { name: "DEEX.in — Diş Kliniği Tasarımı ve Kaygıyı Azaltan Unsurlar", url: "https://www.deex-in.com/blog/dis-klinigi-ic-tasarimi" },
];

export default async function AboutPage() {
  const { data } = await fetchClinicOverview();

  return (
    <div className="bg-white text-[#0A0C10]">
      {/* PURE SEA DENTAL BRAND HERO WITH 3D DEPTH-LAYERED ARCHITECTURE */}
      <section className="relative min-h-[92svh] overflow-hidden bg-[#050608] pt-24 pb-20 text-white flex flex-col justify-between">
        <img
          src="/media/clinic-aerial-bosphorus.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover archival-mono opacity-36"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050608]/82 via-[#050608]/45 to-[#050608]" />

        <div className="relative z-10 mx-auto w-full max-w-[1520px] px-5 lg:px-10 space-y-8">
          <div className="flex items-center justify-between font-mono-measure text-[11px] text-[#6E9BFF]">
            <span>HAKKIMIZDA · BİYOFİLİK SAĞLIK KAMPÜSÜ</span>
            <span className="hidden sm:inline text-white/55">4.500 m² · İSTANBUL BOĞAZI</span>
          </div>

          <h1 className="font-display text-[clamp(3.6rem,10vw,10rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em] text-white">
            KLİNİK DEĞİL,
            <span className="block text-stroke-white">BİR İYİLEŞME VAHASI</span>
          </h1>
        </div>

        <div className="relative z-20 mx-auto mt-10 w-full max-w-[1520px] px-5 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <PerspectivePlane
                mainImage="/media/clinic-atrium-lobby.webp"
                mainAlt="Çift katlı cam atrium lobi ve kavisli karşılama bankosu"
                popImage="/media/clinic-koi-suite.webp"
                popAlt="Su bahçesine bakan zemin kat tedavi odası"
                popCaption="KOİ GÖLETİ ZEMİN KAT SÜİTİ"
                popPosition="bottom-right"
              />
            </div>

            <div className="lg:col-span-4 space-y-5 pb-2">
              <p className="text-sm leading-relaxed text-[#C2C8D4] sm:text-base">
                Geleneksel kliniklerin soğuk duvarlarını, sert köşelerini ve bunaltıcı
                koridorlarını geride bıraktık. Sea Dental Clinic&apos;te her adımınız, gün ışığıyla
                yıkanan çift katlı cam atriumdan, kavisli karşılama bankosuna ve su sesinin
                dinginliğine açılan özel tedavi süitlerine uzanır.
              </p>
              <p className="border-l-2 border-[#0033AF] pl-4 text-xs leading-relaxed text-[#A2A9B6]">
                Yetişkinlerin %15 ila %50&apos;sinde görülen diş hekimi kaygısı, bilinçli klinik
                tasarımıyla belirgin biçimde azaltılabiliyor (DEEX.in · Center for Health Design).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BIOPHILIC ARCHITECTURE, STERILIZATION & PEDODONTİ */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1520px] px-5 lg:px-10 space-y-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono-measure text-[11px] text-[#0033AF]">BİYOFİLİK MİMARİ</p>
              <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] sm:text-6xl">
                Koltuğa Oturduğunuz Anda Nabzınız Yavaşlar
              </h2>
              <p className="text-sm leading-relaxed text-[#484E5A] sm:text-base">
                Japon akçaağaçları, huş ağaçları ve taş köprülü Koi göleti manzarası eşliğinde
                tedavi görürken, diş hekimi koltuğunda olduğunuzu unutmanız için her duyusal
                detay mimari olarak kurgulandı.
              </p>
              <p className="border-l-2 border-[#0033AF] pl-4 text-xs leading-relaxed text-[#484E5A]">
                Sağlık mimarisi uzmanları, keskin köşelerden arındırılmış kavisli resepsiyon
                bankolarının ve cephe boyunca kesintisiz gün ışığı alan bekleme alanlarının
                hastanın bekleme süresini daha kısa ve sakin algılamasını sağladığını belirtiyor
                (ArchVision · İpek Baycan).
              </p>
            </div>

            <div className="lg:col-span-7">
              <PerspectivePlane
                mainImage="/media/clinic-koi-suite-alt.webp"
                mainAlt="Koi göleti manzaralı bahçe tedavi odası"
                popImage="/media/clinic-exterior-walkway.webp"
                popAlt="Botanik bahçeli dış cephe yürüyüş yolu"
                popCaption="4.500 m² BOTANİK BAHÇE"
                popPosition="top-right"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12 hairline-t-light pt-20 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#050608]">
                <img src="/media/clinic-sterilization.webp" alt="Çift B sınıfı otoklav sterilizasyon üssü" className="h-full w-full object-cover" />
                <span className="absolute left-4 bottom-4 bg-[#050608]/85 px-3 py-1 font-mono-measure text-[10px] text-white">
                  %99,9 TAHLİYE · ÇİFT B SINIFI OTOKLAV
                </span>
              </div>
              <h3 className="font-display text-4xl font-bold uppercase leading-[0.94]">
                Görünmeyen Lüks: Cerrahi Düzeyde Tam İzlenebilir Hijyen
              </h3>
              <p className="text-sm leading-relaxed text-[#484E5A]">
                Lüks yalnızca mimariyle değil, tavizsiz hijyenle ölçülür. Kliniğimizin kalbinde
                yer alan izole sterilizasyon merkezimizde her enstrüman tek tek barkodlanıp
                paketlenir, çift B Sınıfı vakumlu otoklavlardan geçirilir ve kişiye özel steril
                kitler halinde yalnızca sizin yanınızda açılır.
              </p>
            </div>

            <div className="lg:col-span-6 lg:mt-16 space-y-5">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#050608]">
                <img src="/media/clinic-pedodonti-ocean.webp" alt="Okyanus ve balina duvar resimli Pedodonti Süiti" className="h-full w-full object-cover" />
                <span className="absolute left-4 bottom-4 bg-[#050608]/85 px-3 py-1 font-mono-measure text-[10px] text-white">
                  ANLAT-GÖSTER-UYGULA · KÜÇÜK KÂŞİFLER
                </span>
              </div>
              <h3 className="font-display text-4xl font-bold uppercase leading-[0.94]">
                Çocukların Koşarak Geldiği Okyanus Temalı Diş Kliniği
              </h3>
              <p className="text-sm leading-relaxed text-[#484E5A]">
                Çocuklukta yaşanan ilk diş hekimi deneyimi, ömür boyu sürecek ağız sağlığı
                alışkanlıklarını belirler. Özel Pedodonti Süitimizde dev bir gülümseyen balina,
                tavan ekranında yüzen tropikal balıklar ve ebeveynler için bahçe manzaralı rahat
                dinlenme alanı vardır.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FounderSpotlight founder={data.founder} variant="about" />

      <section className="bg-white py-24 hairline-t-light">
        <div className="mx-auto max-w-[1520px] px-5 lg:px-10 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between hairline-b-light pb-6">
            <div>
              <p className="font-mono-measure text-xs text-[#0033AF]">KAYNAKÇA</p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase sm:text-5xl">
                Uzman Görüşleri ve Bilimsel Referanslar
              </h2>
            </div>
            <Link
              href="/iletisim"
              className="inline-flex h-11 items-center gap-2 bg-[#0033AF] px-6 text-xs font-medium text-white hover:bg-[#002685] transition-colors"
            >
              <span>Boğaz&apos;a Karşı Randevu Al</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {FULL_REFERENCES.map((ref, idx) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-4 border-b border-black/10 py-4 text-sm text-[#484E5A] hover:text-[#0033AF] transition-colors"
              >
                <span className="flex gap-3">
                  <span className="font-mono-measure text-xs text-[#767D8B]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium text-[#0A0C10] group-hover:text-[#0033AF]">
                    {ref.name}
                  </span>
                </span>
                <ExternalLink size={14} strokeWidth={1.5} className="mt-1 shrink-0 opacity-55 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}