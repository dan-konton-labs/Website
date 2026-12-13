import SwirlMark from "../../components/SwirlMark";
import StudioTimeline from "../../components/StudioTimeline";
import SignupForm from "../../components/SignupForm";
import Reveal from "../../components/Reveal";
import SpotlightCard from "../../components/SpotlightCard";
import {
  CelestialSpark,
  CircuitCorner,
  KontonVortexGlyph,
  TopographicDivider,
} from "../../components/KontonMotifs";

export const metadata = {
  title: "About — Konton Labs",
};

export default function About() {
  return (
    <div className="relative overflow-hidden">
      {/* Subtle ambient parallax echo of the hero motif set */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-80">
        <SwirlMark variant="ambient" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <div className="animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.22em] text-gold-bright">
            <CelestialSpark className="h-3 w-3 text-teal-luminous" />
            About
          </p>

          <h1 className="font-display text-4xl font-semibold tracking-tight text-parchment sm:text-5xl">
            Konton Labs
          </h1>

          <p className="mt-8 font-body text-lg leading-relaxed text-mist">
            Konton Labs is one person, no investors, and an unreasonable number
            of late nights. We&rsquo;re not chasing hype &mdash; we&rsquo;re
            building things people actually use, one at a time. Right now that
            means a product in the works and a lot of coffee. Later it means
            Konton Labs becomes the roof over a few of these, once they&rsquo;ve
            earned it.
          </p>
        </div>

        {/* Etymology / Name motif card */}
        <Reveal delay={80} className="mt-12">
          <SpotlightCard className="relative overflow-hidden p-7 sm:p-8">
            <CircuitCorner
              position="top-right"
              className="pointer-events-none absolute right-0 top-0 h-16 w-28 text-teal-bright/40"
            />
            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-gold/30 bg-ink/80">
                <span className="font-display text-2xl text-gold-bright">
                  混沌
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-teal-luminous">
                  <KontonVortexGlyph className="h-4 w-4" />
                  <span>Why &ldquo;Konton&rdquo;</span>
                </div>
                <p className="mt-2 font-body text-sm leading-relaxed text-parchment/85 sm:text-base">
                  In Japanese, <em>konton</em> (混沌) names primordial chaos
                  &mdash; not disorder for its own sake, but the fertile swirl
                  where new things are born before they take crisp, usable form.
                </p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <TopographicDivider className="my-8" />

        {/* Interactive Roadmap Timeline */}
        <Reveal delay={100}>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-medium text-parchment sm:text-3xl">
                Where things stand
              </h2>
              <span className="font-body text-xs text-mist/70">
                Select any stage to expand
              </span>
            </div>

            <StudioTimeline />
          </div>
        </Reveal>

        {/* Quiet newsletter invite at bottom of About */}
        <Reveal delay={120} className="mt-20 border-t border-white/[0.07] pt-14 text-center">
          <p className="font-display text-2xl font-medium text-parchment">
            Want a note when the first release lands?
          </p>
          <SignupForm id="about-notify" inputId="about-bd-email" />
        </Reveal>
      </div>
    </div>
  );
}
