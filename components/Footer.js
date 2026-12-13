import Link from "next/link";
import { KontonVortexGlyph } from "./KontonMotifs";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-9 text-center font-body text-xs text-mist sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <KontonVortexGlyph className="h-5 w-5 opacity-85" />
          <p>&copy; {new Date().getFullYear()} Konton Labs. All rights reserved.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-mist/75">
          <span>Built one product at a time.</span>
          <span aria-hidden="true" className="hidden text-gold/35 sm:inline">
            &middot;
          </span>
          <span className="font-display text-[13px] tracking-wide text-gold/80">
            混沌 &mdash; Creativity from chaos
          </span>
          <span aria-hidden="true" className="hidden text-gold/35 sm:inline">
            &middot;
          </span>
          <Link
            href="/about"
            className="transition-colors hover:text-gold-bright"
          >
            About
          </Link>
          <Link
            href="/privacy"
            className="transition-colors hover:text-gold-bright"
          >
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
