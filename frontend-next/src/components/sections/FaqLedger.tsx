"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, MessageCircle, Minus, Plus } from "lucide-react";
import type { FAQItem } from "@/lib/types";

export function FaqLedger({ faqs }: { faqs: FAQItem[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <>
      <section className="bg-[#F5F6F8] text-[#0B0D12] py-24 lg:py-28 hairline-t-light">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] font-semibold leading-[0.96] text-[#0B0D12]">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-sm leading-relaxed text-[#4A505C]">
              Klinik muayene, ALARA düşük doz 3D görüntüleme, gülüş mock-up süreci ve kaygı
              yönetimi hakkında net yanıtlar.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/12 border-t border-b border-black/12">
            {faqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#0033AF]"
                  >
                    <span className="text-base font-medium text-[#0B0D12] sm:text-lg">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-[#0033AF]" aria-hidden="true">
                      {isOpen ? (
                        <Minus size={18} strokeWidth={1.5} />
                      ) : (
                        <Plus size={18} strokeWidth={1.5} />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-10 text-sm leading-relaxed text-[#4A505C] sm:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DECISIVE FINAL CTA BAND (High-Contrast Cobalt + Architectural Photo Depth) */}
      <section className="relative overflow-hidden bg-[#0033AF] text-white py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <img
            src="/media/clinic-aerial-bosphorus.webp"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover archival-mono"
          />
          <div className="absolute inset-0 bg-[#0033AF]/82" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-10 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-display text-[clamp(2.8rem,5.4vw,5rem)] font-semibold leading-[0.94] tracking-[-0.025em] text-white">
              Gülüşünüzü Boğaz&apos;ın En Huzurlu Kliniğinde Yeniden Keşfedin
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              VIP muayene ve dijital analiz randevunuzu 60 saniyede oluşturun. Boğaz
              manzaralı süitlerimizde kişisel hasta danışmanınız sizi karşılasın.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row lg:justify-end">
            <Link
              href="/iletisim"
              className="inline-flex h-13 items-center justify-center gap-2 bg-white px-7 text-sm font-semibold text-[#0033AF] transition-colors hover:bg-[#F5F6F8]"
            >
              <span>Online Randevu Oluştur</span>
              <ArrowUpRight size={17} strokeWidth={1.5} />
            </Link>
            <a
              href="https://wa.me/902120000000?text=Merhaba%2C%20Sea%20Dental%20Clinic%20VIP%20%C3%B6n%20de%C4%9Ferlendirme%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 border border-white/40 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle size={17} strokeWidth={1.5} />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}