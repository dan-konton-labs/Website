import Link from "next/link";
import SwirlMark from "../components/SwirlMark";
import HeroEmblem from "../components/HeroEmblem";
import SignupForm from "../components/SignupForm";
import ChaosToFormLab from "../components/ChaosToFormLab";
import StudioBlueprint from "../components/StudioBlueprint";
import Reveal from "../components/Reveal";
import {
  CelestialSpark,
  CircuitCorner,
  KumoCloud,
  TopographicDivider,
} from "../components/KontonMotifs";

export default function Home() {
  return (
    <div className="relative">
      {/* SECTION 1: HERO */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 pb-14 pt-8 sm:pb-16 sm:pt-10">
        <SwirlMark variant="hero" />

        <div className="relative z-10 mx-auto max-w-2xl text-center animate-fade-up">
          <HeroEmblem />

          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-ink/60 px-4 py-1.5 font-body text-xs uppercase tracking-widest text-gold-bright backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-beacon-ring rounded-full bg-teal-luminous opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-luminous" />
            </span>
            <span>Currently building &mdash; first release later this year</span>
          </div>

          <h1 className="font-display text-5xl font-semibold leading-[1.06] tracking-tight text-parchment sm:text-6xl">
            One builder.
            <br />
            <span className="text-gold-sheen italic">No shortcuts.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg font-body text-base leading-relaxed text-mist sm:text-lg">
            We&rsquo;re not chasing hype &mdash; we&rsquo;re distilling creative
            chaos into focused software people actually use, one product at a
            time.
          </p>

          <SignupForm />

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-sm">
            <a
              href="#craft"
              className="group inline-flex items-center gap-2 text-gold-bright/90 transition-colors hover:text-gold-bright"
            >
              <span>Explore the craft</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-y-0.5"
              >
                &darr;
              </span>
            </a>
            <span aria-hidden="true" className="text-white/15">
              |
            </span>
            <Link
              href="/about"
              className="text-mist/85 underline decoration-mist/30 underline-offset-4 transition-colors hover:text-gold-bright hover:decoration-gold-bright/50"
            >
              Read more about Konton Labs
            </Link>
          </div>
        </div>
      </section>

      <TopographicDivider />

      {/* SECTION 2: INTERACTIVE CHAOS-TO-FORM STUDIO INSTRUMENT */}
      <Reveal>
        <ChaosToFormLab />
      </Reveal>

      <TopographicDivider />

      {/* SECTION 3: STUDIO BLUEPRINT & INTERACTIVE FORGE TRACK */}
      <Reveal delay={60}>
        <StudioBlueprint />
      </Reveal>

      {/* SECTION 4: QUIET CLOSING INVITATION */}
      <Reveal delay={80}>
        <section
          aria-label="Closing invitation"
          className="relative mx-auto max-w-5xl px-6 pb-24 pt-10 sm:pb-28"
        >
          <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-b from-ink2/75 via-ink2/50 to-ink/90 px-8 py-14 text-center shadow-[0_28px_72px_-32px_rgba(0,0,0,0.9)] sm:px-14 sm:py-16">
            {/* Subtle matching Konton motifs framing the closing card */}
            <KumoCloud className="pointer-events-none absolute -left-8 top-6 w-40 text-gold/20" />
            <KumoCloud
              flip
              className="pointer-events-none absolute -right-8 bottom-6 w-40 text-teal-bright/25"
            />
            <CircuitCorner
              position="top-right"
              className="pointer-events-none absolute right-0 top-0 h-16 w-28 text-gold/30"
            />
            <CircuitCorner
              position="bottom-left"
              className="pointer-events-none absolute bottom-0 left-0 h-16 w-28 text-teal-bright/30"
            />

            <div className="relative z-10 mx-auto max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold-bright">
                <CelestialSpark className="h-3 w-3 text-teal-luminous" />
                <span>First Release</span>
                <CelestialSpark className="h-3 w-3 text-teal-luminous" />
              </div>

              <h2 className="font-display text-3xl font-semibold text-parchment sm:text-4xl">
                Quietly forging{" "}
                <span className="italic text-gold-bright">what&rsquo;s next.</span>
              </h2>

              <p className="mx-auto mt-4 max-w-md font-body text-sm leading-relaxed text-mist sm:text-base">
                Leave your email for launch news when the first product is ready
                to put in your hands, and the occasional update after that.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#notify"
                  className="btn-gold-craft inline-flex items-center gap-2 rounded-lg px-6 py-3 font-body text-sm font-semibold text-ink"
                >
                  Join the launch list
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-ink/60 px-6 py-3 font-body text-sm font-medium text-parchment transition-colors hover:border-gold/45 hover:text-gold-bright"
                >
                  About Konton Labs
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
