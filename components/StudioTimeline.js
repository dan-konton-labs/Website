"use client";

import { useState } from "react";
import SpotlightCard from "./SpotlightCard";

const STAGES = [
  {
    number: "01",
    title: "Prove it",
    body: "Get the first product built, live, and actually used. Nothing else matters until this is true.",
    detail:
      "Right now, all energy goes into shipping something focused and durable — judged by whether people genuinely rely on it, not by launch-day noise.",
    status: "In progress",
    active: true,
  },
  {
    number: "02",
    title: "Build the base",
    body: "Konton Labs becomes the parent company — the roof, not the product.",
    detail:
      "Shared infrastructure, calm operations, and a repeatable standard of design and engineering so every future tool starts from solid ground.",
    status: "Next",
    active: false,
  },
  {
    number: "03",
    title: "Grow the family",
    body: "New products and ventures join underneath, each held to the same bar as the first.",
    detail:
      "A deliberate collection of independent software — built slowly, maintained properly, and never bloated for the sake of looking big.",
    status: "Later",
    active: false,
  },
];

export default function StudioTimeline() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <ol className="relative mt-10 space-y-5 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-px before:bg-gradient-to-b before:from-teal-luminous/60 before:via-gold/40 before:to-white/10">
      {STAGES.map((stage, index) => {
        const isOpen = openIndex === index;

        return (
          <li key={stage.number} className="relative pl-12">
            {/* Circuit via node along spine */}
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Inspect stage ${stage.number}: ${stage.title}`}
              className={`absolute left-0 top-6 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                stage.active
                  ? "border-gold-bright bg-ink shadow-[0_0_16px_rgba(237,212,147,0.4)]"
                  : isOpen
                  ? "border-teal-luminous bg-ink shadow-[0_0_14px_rgba(79,184,177,0.3)]"
                  : "border-white/15 bg-ink hover:border-gold/50"
              }`}
            >
              {stage.active ? (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-beacon-ring rounded-full bg-teal-luminous opacity-80" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-bright" />
                </span>
              ) : (
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${
                    isOpen ? "bg-teal-luminous" : "bg-gold-dim"
                  }`}
                />
              )}
            </button>

            <SpotlightCard
              as="button"
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-expanded={isOpen}
              className={`w-full p-6 text-left transition-all duration-300 ${
                isOpen
                  ? "border-gold/35 bg-ink2/80"
                  : "hover:border-white/15"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-sm text-gold-dim">
                    {stage.number}
                  </span>
                  <h3 className="font-display text-xl font-medium text-parchment">
                    {stage.title}
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-body text-[11px] uppercase tracking-[0.16em] ${
                      stage.active
                        ? "border-teal-luminous/40 bg-teal/15 text-teal-luminous"
                        : "border-white/10 bg-ink/50 text-mist"
                    }`}
                  >
                    {stage.status}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={`font-body text-xs text-gold-bright/80 transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </div>

              <p className="mt-3 font-body text-base leading-relaxed text-mist">
                {stage.body}
              </p>

              <div
                className={`grid transition-all duration-300 ${
                  isOpen
                    ? "mt-4 grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-white/[0.07] pt-3.5 font-body text-sm leading-relaxed text-parchment/80">
                    {stage.detail}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </li>
        );
      })}
    </ol>
  );
}
