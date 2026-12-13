"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CelestialSpark,
  CircuitCorner,
  KontonVortexGlyph,
} from "./KontonMotifs";
import SpotlightCard from "./SpotlightCard";

const FORGE_STEPS = [
  {
    step: "01",
    label: "Concept",
    state: "done",
    detail: "Real problem chosen, noisy distractions cut.",
  },
  {
    step: "02",
    label: "Architecture",
    state: "done",
    detail: "Core foundation laid without shortcuts or debt.",
  },
  {
    step: "03",
    label: "Crafting",
    state: "active",
    detail: "In active development — refining every workflow and edge.",
  },
  {
    step: "04",
    label: "Release",
    state: "upcoming",
    detail: "First public launch later this year. Subscribers hear first.",
  },
];

export default function StudioBlueprint() {
  const [selectedStep, setSelectedStep] = useState(2);
  const currentForge = FORGE_STEPS[selectedStep];

  return (
    <section
      aria-labelledby="blueprint-heading"
      className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24"
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.22em] text-teal-luminous">
            <CelestialSpark className="h-3 w-3" />
            The Blueprint
          </p>
          <h2
            id="blueprint-heading"
            className="font-display text-3xl font-semibold text-parchment sm:text-4xl"
          >
            Small studio.{" "}
            <span className="italic text-gold-bright">Long horizon.</span>
          </h2>
        </div>

        <Link
          href="/about"
          className="group inline-flex items-center gap-2 font-body text-sm text-mist transition-colors hover:text-gold-bright"
        >
          Read the full story
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            &rarr;
          </span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Card 1: Independent Craft */}
        <SpotlightCard className="flex flex-col justify-between p-7">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <span className="font-display text-xs tracking-widest text-gold-dim">
                01 / ETHOS
              </span>
              <KontonVortexGlyph className="h-6 w-6 opacity-85" />
            </div>
            <h3 className="font-display text-xl font-medium text-parchment">
              One builder, no committees
            </h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-mist">
              No investors pushing vanity metrics. No bloated roadmap theatre.
              Every decision &mdash; from architecture to typography &mdash;
              stays close to the craft.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 border-t border-white/[0.06] pt-4 text-xs text-parchment/75">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-bright" />
            <span>Self-funded &amp; independent</span>
          </div>
        </SpotlightCard>

        {/* Card 2: Active Build with Interactive Forge Track */}
        <SpotlightCard className="relative flex flex-col justify-between overflow-hidden border-gold/25 bg-gradient-to-b from-ink2/80 to-ink/85 p-7">
          <CircuitCorner
            position="top-right"
            className="pointer-events-none absolute right-0 top-0 h-14 w-24 text-teal-bright/40"
          />
          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-beacon-ring rounded-full bg-teal-luminous opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-luminous" />
              </span>
              <span className="font-body text-xs uppercase tracking-[0.18em] text-teal-luminous">
                02 / In the Forge
              </span>
            </div>

            <h3 className="font-display text-xl font-medium text-parchment">
              First product underway
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-mist">
              Built to be genuinely useful from day one, releasing later this
              year. Inspect the current stage below:
            </p>

            {/* Interactive 4-node circuit progress track */}
            <div className="mt-5">
              <div className="relative flex items-center justify-between">
                <div
                  aria-hidden="true"
                  className="absolute left-2 right-2 top-1/2 h-px -translate-y-1/2 bg-white/10"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-2 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-teal-luminous via-gold to-gold-bright transition-all duration-300"
                  style={{ width: "64%" }}
                />

                {FORGE_STEPS.map((item, idx) => {
                  const isSelected = selectedStep === idx;
                  const isDone = item.state === "done";
                  const isActive = item.state === "active";

                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setSelectedStep(idx)}
                      onMouseEnter={() => setSelectedStep(idx)}
                      aria-label={`Stage ${item.step}: ${item.label}`}
                      aria-pressed={isSelected}
                      className="group relative z-10 flex flex-col items-center gap-1.5 focus-visible:outline-gold-bright"
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-200 ${
                          isActive
                            ? "border-gold-bright bg-ink shadow-[0_0_12px_rgba(237,212,147,0.65)]"
                            : isDone
                            ? "border-teal-luminous bg-teal/30"
                            : "border-white/20 bg-ink"
                        } ${isSelected ? "scale-125" : "group-hover:scale-110"}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive
                              ? "bg-gold-bright"
                              : isDone
                              ? "bg-teal-luminous"
                              : "bg-mist/40"
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-white/[0.07] bg-ink/70 px-3.5 py-2.5">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
                  <span className="font-medium text-gold-bright">
                    {currentForge.step} &middot; {currentForge.label}
                  </span>
                  <span className="text-teal-luminous/85">
                    {currentForge.state === "active"
                      ? "Now"
                      : currentForge.state === "done"
                      ? "Complete"
                      : "Next"}
                  </span>
                </div>
                <p className="mt-1 font-body text-xs leading-relaxed text-mist">
                  {currentForge.detail}
                </p>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Card 3: The Parent Roof */}
        <SpotlightCard className="flex flex-col justify-between p-7">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <span className="font-display text-xs tracking-widest text-gold-dim">
                03 / HORIZON
              </span>
              <CelestialSpark className="h-4 w-4 text-gold-bright/85" />
            </div>
            <h3 className="font-display text-xl font-medium text-parchment">
              The roof, not just one release
            </h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-mist">
              Prove the first product first. Once it earns its keep, Konton Labs
              becomes the quiet parent house for a family of focused tools held
              to the exact same bar.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 border-t border-white/[0.06] pt-4 text-xs text-parchment/75">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-bright" />
            <span>One product at a time</span>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
