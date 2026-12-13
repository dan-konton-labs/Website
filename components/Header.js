"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CelestialSpark, KontonVortexGlyph } from "./KontonMotifs";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#craft", label: "Craft" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNotifyClick = (event) => {
    if (pathname === "/") {
      const target = document.getElementById("notify");
      const input = document.getElementById("bd-email");
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        if (input) {
          window.setTimeout(() => input.focus({ preventScroll: true }), 420);
        }
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-gold/15 bg-ink/88 shadow-[0_12px_36px_-20px_rgba(0,0,0,0.9)]"
          : "border-white/5 bg-ink/70"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-md focus-visible:outline-gold-bright"
          aria-label="Konton Labs home"
        >
          <KontonVortexGlyph className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45" />
          <span className="flex items-baseline gap-1.5 leading-none">
            <span className="font-body text-base font-semibold tracking-[0.14em] text-parchment transition-colors group-hover:text-gold-bright">
              konton
            </span>
            <span className="font-display text-base italic text-gold-bright/90">
              Labs
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center gap-5 font-body text-sm sm:gap-8"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/about"
                ? pathname === "/about"
                : false;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 transition-colors ${
                  active
                    ? "text-gold-bright"
                    : "text-parchment/80 hover:text-gold-bright"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 right-0 flex items-center justify-center"
                  >
                    <span className="h-px w-full bg-gradient-to-r from-transparent via-gold-bright/80 to-transparent" />
                  </span>
                )}
              </Link>
            );
          })}

          <Link
            href="/#notify"
            onClick={handleNotifyClick}
            className="hidden items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 font-body text-xs font-medium tracking-wide text-gold-bright transition-all hover:border-gold-bright/60 hover:bg-gold/20 sm:inline-flex"
          >
            <CelestialSpark className="h-2.5 w-2.5 text-teal-luminous" />
            Notify me
          </Link>
        </nav>
      </div>
    </header>
  );
}
