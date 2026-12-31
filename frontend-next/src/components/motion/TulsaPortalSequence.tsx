"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sculpture3DCanvas } from "@/components/three/Sculpture3DCanvas";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { idx: "01", label: "Biyofilik Mimari" },
  { idx: "02", label: "Boğaz VIP Süitler" },
  { idx: "03", label: "3D CBCT & Dijital Tanı" },
  { idx: "04", label: "Sterilizasyon & Pedodonti" },
];

export function TulsaPortalSequence() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      setIsDesktop(!reduced && wide);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!isDesktop || !stageRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stageRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.85,
        onUpdate: (self) => setProgress(self.progress),
      });
    }, stageRef);

    return () => ctx.revert();
  }, [isDesktop]);

  if (!isDesktop) {
    return (
      <section id="biyofilik-klinik" className="bg-[#050608] text-[#F5F6F8] py-20 px-5 space-y-20">
        <article className="mx-auto max-w-3xl space-y-4">
          <p className="font-mono-measure text-[11px] text-[#6E9BFF]">01 / BİYOFİLİK MİMARİ</p>
          <h2 className="font-display text-4xl font-bold uppercase leading-[0.94]">
            Koltuğa Oturduğunuz Anda Nabzınız Yavaşlar
          </h2>
          <img src="/media/clinic-atrium-lobby.webp" alt="Çift katlı cam atrium" className="aspect-[16/10] w-full object-cover border border-white/20" />
          <p className="text-sm leading-relaxed text-[#A2A9B6]">
            Geleneksel kliniklerin soğuk duvarlarını, sert köşelerini ve bunaltıcı koridorlarını
            geride bıraktık. Çift katlı cam atrium, kavisli karşılama bankosu ve Koi göletiyle
            tedavi deneyimi tamamen sakinleşir.
          </p>
        </article>

        <article className="mx-auto max-w-3xl space-y-4">
          <p className="font-mono-measure text-[11px] text-[#6E9BFF]">02 / BOĞAZ MANZARALI VIP SÜİTLER</p>
          <h2 className="font-display text-4xl font-bold uppercase leading-[0.94]">
            İstanbul&apos;un En Güzel Manzarasına Karşı Kişiye Özel Gülüş Mimarisi
          </h2>
          <img src="/media/clinic-bosphorus-vip.webp" alt="Boğaz VIP Süit" className="aspect-[16/10] w-full object-cover border border-white/20" />
          <p className="text-sm leading-relaxed text-[#A2A9B6]">
            Burada herkese aynı kalıp dişler yapılmaz. Yüz oranlarınız, dudak dinamiğiniz,
            çiğneme kuvvetiniz ve doğal diş dokunuz dijital tarayıcılarla analiz edilir.
          </p>
        </article>

        {/* THE ONE AND ONLY 3D COLOSSEUM TOOTH SHOWCASE ON THE SITE */}
        <article className="mx-auto max-w-3xl space-y-4">
          <p className="font-mono-measure text-[11px] text-[#6E9BFF]">03 / 3D GÖRÜNTÜLEME VE DİJİTAL TANI MERKEZİ</p>
          <h2 className="font-display text-4xl font-bold uppercase leading-[0.94]">
            Tahmine Yer Yok: 15 Saniyede Milimetre Altı 3D Haritalama
          </h2>
          <div className="h-[430px] w-full bg-[#050608]">
            <Sculpture3DCanvas artwork="colosseum-tooth" interactive showCalipers className="h-full w-full" />
          </div>
          <p className="text-sm leading-relaxed text-[#A2A9B6]">
            10–20 saniyelik düşük doz CBCT taramasıyla çene kemiği yoğunluğu, sinir kanalları ve
            gizli kök anatomisi 75–200 µm çözünürlükte analiz edilir.
          </p>
        </article>

        <article className="mx-auto max-w-3xl space-y-4">
          <p className="font-mono-measure text-[11px] text-[#6E9BFF]">04 / ÇİFT B SINIFI STERİLİZASYON &amp; PEDODONTİ</p>
          <h2 className="font-display text-4xl font-bold uppercase leading-[0.94]">
            Görünmeyen Lüks ve Çocukların Koşarak Geldiği Okyanus Süiti
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <img src="/media/clinic-sterilization.webp" alt="Çift B Sınıfı Otoklav" className="aspect-[16/10] w-full object-cover border border-white/15" />
            <img src="/media/clinic-pedodonti-ocean.webp" alt="Okyanus Pedodonti Süiti" className="aspect-[16/10] w-full object-cover border border-white/15" />
          </div>
        </article>
      </section>
    );
  }

  const sceneIdx = Math.min(3, Math.floor(progress * 4));
  const localP = Math.min(1, Math.max(0, (progress - sceneIdx * 0.25) / 0.25));

  // Real 3D Camera Dolly + Perspective Plane Math (preserve-3d)
  const s1InsetX = Math.max(5, 32 - localP * 27);
  const s1InsetY = Math.max(7, 17 - localP * 10);
  const s1RotY = (0.5 - localP) * 10;
  const s1DollyZ = localP * 90;

  const s2InsetY = Math.max(8, 28 - localP * 20);
  const s2InsetX = Math.max(4, 18 - localP * 14);
  const s2RotX = (0.5 - localP) * 8;

  const diagTop = 60 - localP * 18;
  const diagBot = 40 - localP * 18;

  return (
    <section
      id="biyofilik-klinik"
      ref={stageRef}
      className="relative h-[460vh] w-full bg-[#050608] text-[#F5F6F8]"
    >
      <div
        style={{ perspective: "1500px" }}
        className="sticky top-0 h-screen w-full overflow-hidden bg-[#050608]"
      >
      {/* SCENE 01: 3D CAMERA DOLLY FROM ARCHIVAL DENTAL MYTH INTO BIOPHILIC ATRIUM */}
      <div
        style={{ transformStyle: "preserve-3d" }}
        className={`absolute inset-0 transition-opacity duration-500 ${
          sceneIdx === 0 ? "opacity-100 z-20" : "opacity-0 z-0 pointer-events-none"
        }`}
      >
        <img
          src="/media/art-vintage-dental.webp"
          alt=""
          aria-hidden="true"
          style={{ transform: `translateZ(-220px) scale(${1.18 + localP * 0.1})` }}
          className="absolute inset-0 h-full w-full object-cover archival-mono opacity-26"
        />
        <div className="absolute inset-0 bg-[#050608]/64" />

        {/* 3D Tilting & Dolly-In Color Aperture: Double-Height Atrium */}
        <div
          style={{
            clipPath: `inset(${s1InsetY}% ${s1InsetX}% ${s1InsetY}% ${s1InsetX}%)`,
            transform: `translateZ(${s1DollyZ}px) rotateY(${s1RotY}deg)`,
          }}
          className="absolute inset-0"
        >
          <img
            src="/media/clinic-atrium-lobby.webp"
            alt="Çift katlı cam atrium lobi ve kavisli karşılama bankosu"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050608]/80 via-[#050608]/10 to-[#050608]/35" />
        </div>

        {/* Out-of-Bounds Foreground Koi Pond Plane (Z = +120px) */}
        <div
          style={{
            transform: `translate3d(${(0.5 - localP) * 110}px, ${(0.5 - localP) * -45}px, 120px) rotateY(${-s1RotY * 0.7}deg)`,
          }}
          className="absolute right-12 bottom-20 z-30 w-[33vw] max-w-[460px] aspect-[16/10] border-2 border-white bg-[#050608] shadow-[0_40px_100px_rgba(0,0,0,0.88)] overflow-hidden"
        >
          <img src="/media/clinic-koi-suite.webp" alt="Koi göleti manzaralı zemin kat tedavi odası" className="h-full w-full object-cover" />
          <div className="absolute bottom-3 left-3 bg-[#050608]/82 px-2.5 py-1 font-mono-measure text-[10px] text-white">
            KOİ GÖLETİ ZEMİN KAT SÜİTİ
          </div>
        </div>

        <div className="absolute left-10 bottom-20 z-30 max-w-2xl space-y-4">
          <p className="font-mono-measure text-xs text-[#6E9BFF]">01 / BİYOFİLİK MİMARİ</p>
          <h2 className="font-display text-[clamp(3rem,5.2vw,5.4rem)] font-bold uppercase leading-[0.88] text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.8)]">
            Koltuğa Oturduğunuz Anda Nabzınız Yavaşlar
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-white/90 bg-[#050608]/70 backdrop-blur-sm p-4 border-l-2 border-[#0033AF]">
            Yetişkinlerin %15 ila %50&apos;sinde görülen diş hekimi kaygısı bilinçli klinik
            tasarımıyla azaltılabiliyor. Kavisli banko, Japon akçaağaçları ve Koi göletiyle
            tedavide dinginlik öne çıkar.
          </p>
        </div>
      </div>

      {/* SCENE 02: 360° BOSPHORUS VIP SUITE — 3D HORIZON TILT & POP-OUT */}
      <div
        style={{ transformStyle: "preserve-3d" }}
        className={`absolute inset-0 transition-opacity duration-500 ${
          sceneIdx === 1 ? "opacity-100 z-20" : "opacity-0 z-0 pointer-events-none"
        }`}
      >
        <img
          src="/media/clinic-aerial-bosphorus.webp"
          alt=""
          aria-hidden="true"
          style={{ transform: `translateZ(-240px) scale(${1.22 - localP * 0.08})` }}
          className="absolute inset-0 h-full w-full object-cover archival-mono opacity-42"
        />
        <div className="absolute inset-0 bg-[#050608]/55" />

        <div
          aria-hidden="true"
          style={{ transform: `translate3d(${(0.5 - localP) * 160}px, 0, -60px)` }}
          className="pointer-events-none absolute inset-x-0 top-14 z-10 whitespace-nowrap select-none"
        >
          <span className="font-display text-[15vw] font-bold uppercase leading-none text-white/[0.06]">
            360° BOĞAZ · VIP SÜİT · 360° BOĞAZ
          </span>
        </div>

        <div
          style={{
            clipPath: `inset(${s2InsetY}% ${s2InsetX}% ${s2InsetY}% ${s2InsetX}%)`,
            transform: `rotateX(${s2RotX}deg) translateZ(${localP * 75}px)`,
          }}
          className="absolute inset-0 z-20"
        >
          <img src="/media/clinic-bosphorus-vip.webp" alt="Panoramik Boğaz Köprüsü üst kat VIP süiti" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050608]/75 via-transparent to-[#050608]/45" />
        </div>

        <div
          style={{ transform: `translate3d(0, ${(localP - 0.5) * 95}px, 130px) rotateY(-6deg)` }}
          className="absolute right-12 top-24 z-30 w-[23vw] max-w-[330px] aspect-[3/4] border-2 border-white bg-[#050608] shadow-[0_40px_90px_rgba(0,0,0,0.88)] overflow-hidden"
        >
          <img src="/media/clinic-bosphorus-consult.webp" alt="Boğaz manzarasında dijital gülüş tasarımı" className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-[#050608]/85 p-3 font-mono-measure text-[10px] text-white">
            DİJİTAL GÜLÜŞ TASARIMI &amp; MOCK-UP
          </div>
        </div>

        <div className="absolute left-10 bottom-20 z-30 max-w-2xl space-y-4">
          <p className="font-mono-measure text-xs text-[#6E9BFF]">02 / BOĞAZ MANZARALI VIP SÜİTLER</p>
          <h2 className="font-display text-[clamp(3rem,5.2vw,5.4rem)] font-bold uppercase leading-[0.88] text-white">
            İstanbul&apos;un En Güzel Manzarasına Karşı Gülüş Mimarisi
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-white/90 bg-[#050608]/72 backdrop-blur-sm p-4 border-l-2 border-[#0033AF]">
            Üst kat panoramik Boğaz süitlerimizde karşınızda yalnızca masmavi deniz ve köprü
            silueti vardır. Yüz oranlarınız ve dudak dinamiğiniz dijital tarayıcılarla analiz
            edilir.
          </p>
        </div>
      </div>

      {/* SCENE 03: THE EXCLUSIVE SINGLE 3D COLOSSEUM-TOOTH SHOWCASE (CBCT & 75 µm) */}
      <div
        className={`absolute inset-0 bg-[#050608] transition-opacity duration-500 ${
          sceneIdx === 2 ? "opacity-100 z-20" : "opacity-0 z-0 pointer-events-none"
        }`}
      >
        <img
          src="/media/clinic-cbct-3d.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover archival-mono opacity-14"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
        >
          <span className="font-display text-[19vw] font-bold uppercase leading-none text-white/[0.04]">
            75 MİKRON
          </span>
        </div>

        <div className="relative z-20 mx-auto grid h-full max-w-[1520px] grid-cols-12 items-center px-10 pt-14 pb-16">
          <div className="col-span-4 space-y-10 pr-6">
            <div className="space-y-3">
              <p className="font-mono-measure text-xs text-[#6E9BFF]">03 / 3D GÖRÜNTÜLEME VE DİJİTAL TANI (CBCT)</p>
              <h2 className="font-display text-[clamp(2.6rem,4vw,4.2rem)] font-bold uppercase leading-[0.9] text-white">
                Tahmine Yer Yok: 15 Saniyede 3D Haritalama
              </h2>
            </div>

            <div className="space-y-6">
              <div className="relative border-t border-white/18 pt-4">
                <span className="font-mono-measure text-xs text-white">75–200 µm ÇÖZÜNÜRLÜK</span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A2A9B6]">
                  10–20 saniyelik konforlu taramayla çene kemiği yoğunluğu, sinir kanalları ve
                  gizli kök anatomisi üç boyutlu olarak analiz edilir.
                </p>
                <span aria-hidden="true" className="absolute -right-10 top-0 h-[1px] w-10 bg-[#0033AF]" />
              </div>

              <div className="relative border-t border-white/18 pt-4">
                <span className="font-mono-measure text-xs text-white">DOĞRU ENDİKASYON VE ALARA</span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A2A9B6]">
                  Dijital panoramik röntgen radyasyon dozunu %70–80 azaltır; 3D görüntüleme
                  yalnızca klinik muayene sonrası gerçek tıbbi ihtiyaçta uygulanır.
                </p>
                <span aria-hidden="true" className="absolute -right-10 top-0 h-[1px] w-10 bg-white/30" />
              </div>
            </div>
          </div>

          <div className="col-span-4 relative flex h-[78vh] items-center justify-center">
            <Sculpture3DCanvas
              artwork="colosseum-tooth"
              scrollProgress={localP}
              interactive
              showCalipers
              className="h-full w-full"
            />
          </div>

          <div className="col-span-4 space-y-6 pl-6">
            <div className="relative border-t border-white/18 pt-4">
              <span aria-hidden="true" className="absolute -left-10 top-0 h-[1px] w-10 bg-[#0033AF]" />
              <span className="font-mono-measure text-xs text-white">SIFIR SÜRPRİZ İMPLANT PLANLAMASI</span>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A2A9B6]">
                Dış merkezlere gitmeden klinik içi CBCT verisiyle dikişsiz, hızlı ve
                öngörülebilir kılavuzlu cerrahi planlanır.
              </p>
            </div>

            <div className="relative border-t border-white/18 pt-4">
              <span aria-hidden="true" className="absolute -left-10 top-0 h-[1px] w-10 bg-white/30" />
              <span className="font-mono-measure text-xs text-white">SAĞLIKLI DOKU KORUMASI</span>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A2A9B6]">
                Dijital tasarım ve mock-up rehberleri, estetik, fonksiyon ve biyolojik uyumu
                birlikte korur.
              </p>
            </div>

            <div className="pt-3">
              <div className="aspect-[16/10] w-full overflow-hidden border border-white/20">
                <img src="/media/clinic-cbct-3d.webp" alt="3D Dental Tomografi (CBCT) çekim ünitesi" className="h-full w-full object-cover" />
              </div>
              <p className="mt-2 font-mono-measure text-[10px] text-[#767D8B]">
                KLİNİK İÇİ 3D CBCT &amp; DİJİTAL RADYOLOJİ KONTROL ÜNİTESİ
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SCENE 04: DIAGONAL SPLIT — CLASS-B STERILIZATION × OCEAN PEDODONTİ */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          sceneIdx === 3 ? "opacity-100 z-20" : "opacity-0 z-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0">
          <img src="/media/clinic-pedodonti-ocean.webp" alt="Okyanus ve balina duvar resimli Pedodonti Süiti" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050608]/88 via-[#050608]/15 to-transparent" />
        </div>

        <div
          style={{ clipPath: `polygon(0 0, ${diagTop}% 0, ${diagBot}% 100%, 0 100%)` }}
          className="absolute inset-0 z-10"
        >
          <img src="/media/clinic-sterilization.webp" alt="Çift B Sınıfı Otoklav Sterilizasyon Üssü" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/82 via-[#050608]/25 to-[#050608]/85" />
        </div>

        <div className="absolute left-10 top-24 z-20 max-w-md space-y-3">
          <p className="font-mono-measure text-xs text-[#6E9BFF]">04 / HASTANE ÖTESİ STERİLİZASYON ÜSSÜ</p>
          <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] text-white">
            Görünmeyen Lüks: Çift B Sınıfı Otoklav
          </h2>
          <p className="text-xs leading-relaxed text-white/88">
            Her enstrüman tek tek barkodlanıp paketlenir, üç aşamalı ön vakumla havayı
            %0,1&apos;in altına indiren çift Class-B otoklavlardan geçirilir ve yalnızca sizin
            yanınızda açılır.
          </p>
        </div>

        <div className="absolute right-10 bottom-20 z-20 max-w-md text-right space-y-3">
          <p className="font-mono-measure text-xs text-[#9BB7FF]">KÜÇÜK KÂŞİFLER PEDODONTİ DÜNYASI</p>
          <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] text-white">
            Çocukların Koşarak Geldiği Okyanus Süiti
          </h2>
          <p className="text-xs leading-relaxed text-white/90">
            Dev gülümseyen balina, tavan akvaryum ekranı ve Anlat-Göster-Uygula (Tell-Show-Do)
            protokolüyle ömür boyu sürecek sağlıklı ağız alışkanlıkları.
          </p>
        </div>
      </div>

      {/* CLEAN CHAPTER INDICATOR RAIL */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 hairline-t-dark bg-[#050608]/86 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1520px] items-center justify-between px-10 py-3">
          <div className="flex items-center gap-8">
            {CHAPTERS.map((c, idx) => (
              <div key={c.idx} className="flex items-center gap-2.5">
                <span className={`font-mono-measure text-[11px] ${idx === sceneIdx ? "text-white font-medium" : "text-white/35"}`}>
                  {c.idx}
                </span>
                <span className={`text-xs ${idx === sceneIdx ? "text-white" : "text-white/40"}`}>
                  {c.label}
                </span>
                {idx === sceneIdx && <span className="h-[2px] w-6 bg-[#0033AF]" />}
              </div>
            ))}
          </div>
          <span className="font-mono-measure text-[11px] text-white/60">
            {String(Math.round(progress * 100)).padStart(2, "0")}% · SEA DENTAL CLINIC
          </span>
        </div>
      </div>
      </div>
    </section>
  );
}