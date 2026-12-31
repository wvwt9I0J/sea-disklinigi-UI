"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { ShowcaseMetric } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

export function PerspectiveHero({ metrics }: { metrics: ShowcaseMetric[] }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const floatPlateRef = useRef<HTMLDivElement | null>(null);
  const [aperture, setAperture] = useState({ top: 15, right: 16, bottom: 20, left: 26 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const scrollP = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-in]", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Frame-within-a-Frame smoothly expands toward full-bleed cinema as user scrolls!
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.7,
        onUpdate: (self) => {
          scrollP.current = self.progress;
          const k = Math.max(0, 1 - self.progress * 1.45);
          setAperture((prev) => ({
            ...prev,
            top: 15 * k,
            bottom: 20 * k,
            left: Math.max(0, prev.left * k),
            right: Math.max(0, prev.right * k),
          }));
        },
      });

      if (floatPlateRef.current) {
        gsap.to(floatPlateRef.current, {
          yPercent: -18,
          rotateY: -8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, section);

    // Optical Lens Tracking: color aperture glides pixel-locked over monochrome architecture!
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarse) {
      let rafId = 0;
      let targetNx = 0;
      let targetNy = 0;
      let curNx = 0;
      let curNy = 0;

      const onMove = (e: PointerEvent) => {
        const rect = section.getBoundingClientRect();
        targetNx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        targetNy = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      };
      const onLeave = () => {
        targetNx = 0;
        targetNy = 0;
      };

      const tick = () => {
        rafId = requestAnimationFrame(tick);
        curNx += (targetNx - curNx) * 0.065;
        curNy += (targetNy - curNy) * 0.065;
        const k = Math.max(0, 1 - scrollP.current * 1.45);
        // Shift pixel-locked color window smoothly horizontally & vertically
        const baseLeft = 26 + curNx * 10;
        const baseRight = 16 - curNx * 10;
        const baseTop = 15 + curNy * 5;
        const baseBottom = 20 - curNy * 5;

        setAperture({
          top: Math.max(0, baseTop * k),
          right: Math.max(0, baseRight * k),
          bottom: Math.max(0, baseBottom * k),
          left: Math.max(0, baseLeft * k),
        });
        setTilt({
          ry: curNx * 4.5,
          rx: curNy * -3.2,
        });
      };
      tick();

      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      return () => {
        cancelAnimationFrame(rafId);
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
        ctx.revert();
      };
    }

    return () => ctx.revert();
  }, []);

  const clipVal = `inset(${aperture.top.toFixed(2)}% ${aperture.right.toFixed(2)}% ${aperture.bottom.toFixed(2)}% ${aperture.left.toFixed(2)}%)`;

  return (
    <section
      ref={sectionRef}
      style={{ perspective: "1500px" }}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050608] pt-16 text-[#F5F6F8]"
    >
      {/* LAYER 0: FULL-BLEED MONOCHROME ARCHIVAL SEA DENTAL CLINIC ARCHITECTURE */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/media/clinic-exterior-walkway.webp"
          className="h-full w-full object-cover archival-mono opacity-48"
        >
          <source src="/videos/sea-clinic-film-1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#050608]/52" />
      </div>

      {/* LAYER 1: PIXEL-LOCKED FULL-COLOR OPTICAL APERTURE (SAME 100vw×100vh COORDINATES!) */}
      <div
        style={{ clipPath: clipVal }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/media/clinic-exterior-walkway.webp"
          className="h-full w-full object-cover"
        >
          <source src="/videos/sea-clinic-film-1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050608]/65 via-transparent to-[#050608]/30" />
      </div>

      {/* LAYER 2: SYNCHRONIZED OPTICAL FRAME BORDER + COBALT REGISTRATION CORNERS */}
      <div
        aria-hidden="true"
        style={{
          top: `${aperture.top}%`,
          right: `${aperture.right}%`,
          bottom: `${aperture.bottom}%`,
          left: `${aperture.left}%`,
        }}
        className="pointer-events-none absolute z-20 border border-white/55 shadow-[0_32px_100px_rgba(0,0,0,0.65)]"
      >
        <span className="absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-[#0033AF]" />
        <span className="absolute -right-2 -top-2 h-4 w-4 border-r-2 border-t-2 border-[#0033AF]" />
        <span className="absolute -left-2 -bottom-2 h-4 w-4 border-l-2 border-b-2 border-[#0033AF]" />
        <span className="absolute -right-2 -bottom-2 h-4 w-4 border-r-2 border-b-2 border-[#0033AF]" />
      </div>

      {/* LAYER 3: 3D TILTED OUT-OF-BOUNDS BOSPHORUS VIP DETAIL PLATE (POP-OUT IN Z-SPACE) */}
      <div
        ref={floatPlateRef}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(70px)`,
          transformStyle: "preserve-3d",
        }}
        className="pointer-events-none absolute right-6 bottom-24 z-30 hidden xl:block w-[290px] aspect-[16/10] border-2 border-white bg-[#050608] shadow-[0_32px_80px_rgba(0,0,0,0.85)] overflow-hidden"
      >
        <img
          src="/media/clinic-bosphorus-vip.webp"
          alt="Boğaz Köprüsü manzaralı VIP tedavi süiti"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-[#050608]/80 px-3 py-1.5 font-mono-measure text-[10px] text-white">
          360° BOĞAZ MANZARALI VIP SÜİT
        </div>
      </div>

      {/* LAYER 4: MONUMENTAL EDITORIAL TYPOGRAPHY & PURE BRAND COPY */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1520px] flex-1 flex-col justify-between px-5 py-8 lg:px-10 lg:py-10">
        <div data-hero-in className="space-y-3">
          <p className="font-mono-measure text-[11px] text-[#9BB7FF]">
            İSTANBUL BOĞAZI&apos;NDA YENİ NESİL DİŞ SAĞLIĞI ÜSSÜ
          </p>
          <h1 className="font-display text-[clamp(3.6rem,10.2vw,10.2rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em] text-white drop-shadow-[0_14px_32px_rgba(0,0,0,0.55)]">
            DİŞ KLİNİĞİ
            <span className="block text-stroke-white lg:inline lg:ml-5">ALGISINI</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 pb-2">
          <div data-hero-in className="lg:col-span-5 space-y-5 bg-[#050608]/68 backdrop-blur-sm p-5 border-l-2 border-[#0033AF]">
            <p className="text-sm leading-relaxed text-[#E4E7EE] sm:text-[15px]">
              İstanbul Boğazı&apos;nın panoramik manzarası, Zen göletli botanik bahçesi ve
              milimetre altı dijital diş hekimliği teknolojisiyle Sea Dental Clinic, tedaviyi
              beş yıldızlı bir yenilenme deneyimine dönüştürüyor.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/iletisim"
                className="inline-flex h-12 items-center gap-2.5 bg-[#0033AF] px-6 text-xs font-medium text-white transition-colors hover:bg-[#002685]"
              >
                <span>Ücretsiz 3D Ön Değerlendirme</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <a
                href="#biyofilik-klinik"
                className="inline-flex h-12 items-center gap-2 border border-white/30 px-5 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/8"
              >
                <span>Kliniği Keşfet</span>
                <ArrowDown size={14} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div data-hero-in className="lg:col-span-7 lg:text-right lg:pr-[310px] xl:pr-[320px]">
            <p className="font-display text-[clamp(3.2rem,8.4vw,8.4rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em] text-white drop-shadow-[0_14px_32px_rgba(0,0,0,0.65)]">
              SUYA BIRAKIN
            </p>
          </div>
        </div>
      </div>

      {/* ARCHITECTURAL METRICS STRIP (EXACT PDF SHOWCASE VALUES) */}
      <div className="relative z-30 hairline-t-dark bg-[#050608]/95">
        <div className="mx-auto grid max-w-[1520px] grid-cols-2 divide-x divide-white/10 px-5 sm:grid-cols-3 lg:grid-cols-5 lg:px-10">
          {metrics.map((m) => (
            <div
              key={m.id}
              className="px-3 py-3.5 first:pl-0 last:pr-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
            >
              <span className="font-mono-measure whitespace-nowrap text-lg font-medium text-white lg:text-xl">
                {m.value}
              </span>
              <span className="truncate text-[11px] text-[#8E96A6]">{m.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}