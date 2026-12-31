"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PerspectivePlaneProps {
  mainImage: string;
  mainAlt: string;
  popImage: string;
  popAlt: string;
  popCaption?: string;
  popPosition?: "bottom-right" | "top-right" | "bottom-left";
  className?: string;
}

export function PerspectivePlane({
  mainImage,
  mainAlt,
  popImage,
  popAlt,
  popCaption,
  popPosition = "bottom-right",
  className = "",
}: PerspectivePlaneProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const pop = popRef.current;
    if (!wrap || !stage || !pop) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { rotateX: 9, rotateY: -6, z: -70 },
        {
          rotateX: 0,
          rotateY: 0,
          z: 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top 92%",
            end: "center 45%",
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        pop,
        { y: 38 },
        {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, wrap);

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarse) {
      const rx = gsap.quickTo(stage, "rotateX", { duration: 0.7, ease: "power3.out" });
      const ry = gsap.quickTo(stage, "rotateY", { duration: 0.7, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        ry(nx * 7);
        rx(ny * -5);
      };
      const onLeave = () => {
        rx(0);
        ry(0);
      };
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      return () => {
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerleave", onLeave);
        ctx.revert();
      };
    }

    return () => ctx.revert();
  }, []);

  const popPosCls =
    popPosition === "top-right"
      ? "-top-6 right-5"
      : popPosition === "bottom-left"
        ? "-bottom-8 -left-4"
        : "-bottom-8 right-6";

  return (
    <div ref={wrapRef} style={{ perspective: "1300px" }} className={`relative ${className}`}>
      <div ref={stageRef} style={{ transformStyle: "preserve-3d" }} className="relative w-full">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/25 bg-[#050608] shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
          <img src={mainImage} alt={mainAlt} className="h-full w-full object-cover" />
        </div>

        <div
          ref={popRef}
          style={{ transform: "translateZ(65px)" }}
          className={`hidden sm:block absolute z-20 w-[40%] max-w-[280px] aspect-[16/10] border-2 border-white bg-[#050608] shadow-[0_28px_70px_rgba(0,0,0,0.75)] overflow-hidden ${popPosCls}`}
        >
          <img src={popImage} alt={popAlt} className="h-full w-full object-cover" />
          {popCaption && (
            <div className="absolute inset-x-0 bottom-0 bg-[#050608]/80 px-2.5 py-1 font-mono-measure text-[10px] text-white">
              {popCaption}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}