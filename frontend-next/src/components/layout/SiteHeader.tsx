"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa", idx: "01" },
  { href: "/hakkimizda", label: "Hakkımızda", idx: "02" },
  { href: "/doktorlarimiz", label: "Doktorlarımız", idx: "03" },
  { href: "/portfoy", label: "Portföy", idx: "04" },
  { href: "/iletisim", label: "İletişim", idx: "05" },
];

const DARK_TOP_ROUTES = new Set(["/", "/hakkimizda", "/portfoy"]);

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isDark = DARK_TOP_ROUTES.has(pathname) && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-300 ${
          isDark
            ? "bg-[#050608]/35 text-[#F5F6F8] border-b border-white/10 backdrop-blur-md"
            : "bg-white/95 text-[#0A0C10] border-b border-black/10 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1520px] items-center justify-between px-5 lg:px-10">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              aria-label="Sea Dental Clinic Ana Sayfa"
              className="flex items-center shrink-0"
            >
              <img
                src={isDark ? "/brand/sea-logo-white.png" : "/brand/sea-logo-blue.png"}
                alt="Sea Dental Clinic"
                className="h-7 w-auto object-contain"
                width={94}
                height={40}
              />
            </Link>
            <span
              className={`hidden xl:inline-block h-4 w-[1px] ${
                isDark ? "bg-white/18" : "bg-black/15"
              }`}
              aria-hidden="true"
            />
            <span
              className={`hidden xl:inline font-mono-measure text-[11px] ${
                isDark ? "text-white/55" : "text-[#767D8B]"
              }`}
            >
              41°04&apos;K 29°02&apos;D · İSTANBUL BOĞAZI
            </span>
          </div>

          <nav aria-label="Ana menü" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-baseline gap-1.5 py-1 text-[14px] font-medium transition-colors duration-200 ${
                    active
                      ? isDark
                        ? "text-white"
                        : "text-[#0033AF]"
                      : isDark
                        ? "text-white/68 hover:text-white"
                        : "text-[#484E5A] hover:text-[#0A0C10]"
                  }`}
                >
                  <span className="font-mono-measure text-[10px] opacity-55">{item.idx}</span>
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className={`absolute inset-x-0 -bottom-[21px] h-[2px] ${
                        isDark ? "bg-white" : "bg-[#0033AF]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/iletisim"
              className="hidden h-10 items-center gap-2 bg-[#0033AF] px-5 text-xs font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#002685] md:inline-flex"
            >
              <span>Randevu Al</span>
              <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
              className={`inline-flex h-10 w-10 items-center justify-center border transition-colors md:hidden ${
                isDark
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-black/15 text-[#0A0C10] hover:bg-black/5"
              }`}
            >
              {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobil navigasyon"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050608] px-6 pb-10 pt-24 text-white md:hidden"
        >
          <nav className="flex flex-col border-t border-white/12">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-baseline justify-between border-b border-white/12 py-5 font-display text-4xl font-semibold transition-colors ${
                    active ? "text-[#4D82FF]" : "text-white hover:text-[#4D82FF]"
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono-measure text-xs text-white/40">{item.idx}</span>
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight size={20} strokeWidth={1.5} />
                </Link>
              );
            })}
          </nav>

          <Link
            href="/iletisim"
            onClick={() => setMenuOpen(false)}
            className="flex h-13 w-full items-center justify-center gap-2 bg-[#0033AF] px-6 text-sm font-medium text-white"
          >
            <span>Boğaz&apos;a Karşı Randevu Al</span>
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      )}
    </>
  );
}