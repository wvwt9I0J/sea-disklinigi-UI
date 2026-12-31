"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { ScientificCitation } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const COL_A = [
  { src: "/media/clinic-exterior-walkway.webp", title: "Botanik Giriş Yolu", spec: "4.500 m²" },
  { src: "/media/clinic-koi-suite.webp", title: "Koi Göleti Bahçe Süiti", spec: "Doğal Işık" },
];

const COL_B = [
  { src: "/media/clinic-bosphorus-vip.webp", title: "Panoramik Boğaz VIP Süit", spec: "360° Manzara" },
  { src: "/media/art-marble-smile.webp", title: "Doğal Oran ve Gülüş", spec: "Estetik" },
];

const COL_C = [
  { src: "/media/clinic-atrium-lobby.webp", title: "Çift Katlı Cam Atrium", spec: "0 Stres" },
  { src: "/media/clinic-pedodonti-ocean.webp", title: "Okyanus Pedodonti Süiti", spec: "Tell-Show-Do" },
];

export function DentalArtSpread({ citations }: { citations: ScientificCitation[] }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const planeRef = useRef<HTMLDivElement | null>(null);
  const colARef = useRef<HTMLDivElement | null>(null);
  const colBRef = useRef<HTMLDivElement | null>(null);
  const colCRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const plane = planeRef.current;
    if (!section || !plane) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    if (reduced || !wide) return;

    // Codrops Scroll3DGrid + Staggered3DGridAnimations technique:
    // Tilted 3D perspective plane smoothly unfolds & dollies forward while columns counter-parallax in Z-space!
    const ctx = gsap.context(() => {
      gsap.fromTo(
        plane,
        {
          rotateX: 22,
          rotateY: -10,
          rotateZ: -3,
          z: -240,
          scale: 0.92,
        },
        {
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          z: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            end: "center 42%",
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        colARef.current,
        { y: 80 },
        {
          y: -70,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
        }
      );

      gsap.fromTo(
        colBRef.current,
        { y: -60 },
        {
          y: 75,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.1 },
        }
      );

      gsap.fromTo(
        colCRef.current,
        { y: 100 },
        {
          y: -85,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.95 },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ perspective: "1600px" }}
      className="relative overflow-hidden bg-[#050608] text-[#F5F6F8] py-24 lg:py-32 hairline-t-dark"
    >
      <div className="mx-auto max-w-[1520px] px-5 lg:px-10 space-y-20">
        {/* PURE BRAND MASTHEAD (ZERO META JARGON) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end hairline-b-dark pb-10">
          <div className="lg:col-span-8">
            <p className="font-mono-measure text-xs text-[#6E9BFF]">
              BOĞAZ&apos;IN HUZURU, DİŞ HEKİMLİĞİNİN ZİRVESİ
            </p>
            <h2 className="mt-3 font-display text-[clamp(3.2rem,6.8vw,6.4rem)] font-bold uppercase leading-[0.86] text-white">
              MİMARİ DENGE <span className="text-stroke-white">VE KLİNİK ZANAAT</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right space-y-3">
            <p className="text-sm leading-relaxed text-[#A2A9B6]">
              4.500 m² biyofilik kampüsün tüm tedavi süitleri, gün ışığı alan atrium ve doğal
              estetik anlayışımız tek bütün içinde kurgulandı.
            </p>
            <Link
              href="/portfoy"
              className="inline-flex h-10 items-center gap-2 border border-white/25 px-5 text-xs font-medium text-white hover:border-white hover:bg-white/6 transition-colors"
            >
              <span>Klinik Galerisini Keşfet</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        {/* CODROPS 3D PERSPECTIVE UNFOLDING STAGGERED GRID */}
        <div
          ref={planeRef}
          style={{ transformStyle: "preserve-3d" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-3 py-4"
        >
          {[
            { items: COL_A, ref: colARef, offset: "" },
            { items: COL_B, ref: colBRef, offset: "md:mt-14" },
            { items: COL_C, ref: colCRef, offset: "" },
          ].map((col, ci) => (
            <div key={ci} ref={col.ref} className={`space-y-8 ${col.offset}`}>
              {col.items.map((plate) => (
                <figure
                  key={plate.title}
                  className="group relative overflow-hidden border border-white/15 bg-[#0E1015]"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={plate.src}
                      alt={plate.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="flex items-baseline justify-between gap-3 border-t border-white/10 bg-[#050608]/92 px-4 py-3">
                    <span className="text-sm font-medium text-white">{plate.title}</span>
                    <span className="font-mono-measure text-[11px] text-[#6E9BFF]">
                      {plate.spec}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>

        {/* SCIENTIFIC LITERATURE PROOF STRIP (EXACT PDF SPECIALISTS) */}
        <div className="pt-14 hairline-t-dark space-y-6">
          <p className="font-mono-measure text-xs text-[#6E9BFF]">
            BİLİMSEL DAYANAKLAR VE UZMAN GÖRÜŞLERİ
          </p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {citations.slice(0, 3).map((c) => (
              <article key={c.id} className="space-y-3 border-l border-white/15 pl-5">
                <p className="font-mono-measure text-[11px] text-[#6E9BFF]">{c.author}</p>
                <h3 className="text-base font-medium text-white">{c.topic}</h3>
                <p className="text-xs leading-relaxed text-[#A2A9B6]">{c.quote}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}