"use client";

import { useEffect, useRef, useState } from "react";
import {
  CelestialSpark,
  CircuitCorner,
  PrincipleIcon,
} from "./KontonMotifs";
import SpotlightCard from "./SpotlightCard";

const STAGES = [
  {
    id: "chaos",
    num: "01",
    kanji: "混沌",
    label: "Chaos",
    coherence: 8,
    kind: "chaos",
    title: "Raw curiosity first",
    summary:
      "Every worthwhile product starts messy — half-formed sketches, late-night questions, and ideas colliding before anyone names them.",
    note: "We don't sanitize the beginning. Konton begins in unscripted exploration where unexpected connections actually happen.",
  },
  {
    id: "signal",
    num: "02",
    kanji: "回路",
    label: "Distillation",
    coherence: 52,
    kind: "circuit",
    title: "Structure from noise",
    summary:
      "Cut what's clever-for-nothing. Wire what remains into clean architecture, crisp edges, and pathways that feel effortless.",
    note: "Like the circuit traces inside the swirl — discipline doesn't kill creativity, it gives it a current to travel along.",
  },
  {
    id: "form",
    num: "03",
    kanji: "造形",
    label: "Form",
    coherence: 100,
    kind: "form",
    title: "Focused, finished craft",
    summary:
      "One coherent tool built to be opened every day — calm on the surface, deliberate underneath, zero bloat.",
    note: "Shipped when it earns its place. Held to a bar high enough to build a whole studio on top of.",
  },
];

const PARTICLE_TOTAL = 230;

function computeTargets(count, width, height) {
  const cx = width * 0.5;
  const cy = height * 0.5;
  const minDim = Math.min(width, height);
  const maxR = minDim * 0.37;

  // Circuit (Distillation) anchor nodes along 45-degree PCB corridors
  const circuitPaths = [
    [
      [-0.78, -0.45],
      [-0.42, -0.45],
      [-0.22, -0.25],
      [0.24, -0.25],
      [0.44, -0.45],
      [0.78, -0.45],
    ],
    [
      [-0.82, 0.0],
      [-0.48, 0.0],
      [-0.32, -0.16],
      [-0.12, -0.16],
      [0.12, 0.16],
      [0.32, 0.16],
      [0.48, 0.0],
      [0.82, 0.0],
    ],
    [
      [-0.78, 0.45],
      [-0.42, 0.45],
      [-0.22, 0.25],
      [0.24, 0.25],
      [0.44, 0.45],
      [0.78, 0.45],
    ],
    [
      [-0.46, -0.68],
      [-0.46, -0.32],
      [-0.18, -0.04],
      [0.18, -0.04],
      [0.46, 0.24],
      [0.46, 0.68],
    ],
  ];

  // Sample points uniformly along circuit paths
  const circuitTargets = [];
  for (let i = 0; i < count; i += 1) {
    const path = circuitPaths[i % circuitPaths.length];
    const segCount = path.length - 1;
    const progress = ((i * 0.6180339887) % 1) * segCount;
    const segIndex = Math.min(segCount - 1, Math.floor(progress));
    const localT = progress - segIndex;
    const [x1, y1] = path[segIndex];
    const [x2, y2] = path[segIndex + 1];
    circuitTargets.push({
      x: cx + (x1 + (x2 - x1) * localT) * (width * 0.42),
      y: cy + (y1 + (y2 - y1) * localT) * (height * 0.4),
      isVia: localT < 0.08 || localT > 0.92,
    });
  }

  // Form (Konton 3-armed sacred spiral vortex + outer celestial ring)
  const formTargets = [];
  const arms = 3;
  const ringCount = Math.floor(count * 0.22);
  for (let i = 0; i < count; i += 1) {
    if (i < ringCount) {
      const a = (i / ringCount) * Math.PI * 2;
      formTargets.push({
        x: cx + Math.cos(a) * maxR * 1.06,
        y: cy + Math.sin(a) * maxR * 1.06,
        arm: -1,
        t: i / ringCount,
      });
    } else {
      const idx = i - ringCount;
      const arm = idx % arms;
      const t = Math.floor(idx / arms) / Math.ceil((count - ringCount) / arms);
      // Logarithmic-like sweeping brush spiral
      const baseAngle = (arm * Math.PI * 2) / arms;
      const theta = baseAngle + t * Math.PI * 1.72;
      const radius = maxR * (0.14 + Math.pow(t, 0.86) * 0.82);
      // Slight brush-width spread that tapers toward the outer tip
      const widthSpread = (1 - t * 0.72) * (minDim * 0.032) * Math.sin(idx * 2.1);
      const nx = -Math.sin(theta);
      const ny = Math.cos(theta);
      formTargets.push({
        x: cx + Math.cos(theta) * radius + nx * widthSpread,
        y: cy + Math.sin(theta) * radius + ny * widthSpread,
        arm,
        t,
      });
    }
  }

  return { circuitTargets, formTargets, circuitPaths, cx, cy, maxR };
}

export default function ChaosToFormLab() {
  const [coherence, setCoherence] = useState(52);
  const [activeStageId, setActiveStageId] = useState("signal");

  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const coherenceRef = useRef(coherence);
  const scatterFnRef = useRef(null);

  useEffect(() => {
    coherenceRef.current = coherence;
  }, [coherence]);

  const selectStage = (stage) => {
    setActiveStageId(stage.id);
    setCoherence(stage.coherence);
  };

  const handleSliderChange = (value) => {
    const num = Number(value);
    setCoherence(num);
    if (num < 30) setActiveStageId("chaos");
    else if (num < 76) setActiveStageId("signal");
    else setActiveStageId("form");
  };

  const handleScatter = () => {
    if (scatterFnRef.current) {
      scatterFnRef.current();
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 1;
    let height = 1;
    let frameId = null;
    let isVisible = true;
    let targets = computeTargets(PARTICLE_TOTAL, 500, 380);

    const palette = [
      [237, 212, 147], // gold-bright
      [191, 164, 111], // gold
      [79, 184, 177],  // teal-luminous
      [71, 138, 158],  // teal-bright
      [243, 239, 228], // parchment
    ];

    const particles = Array.from({ length: PARTICLE_TOTAL }, (_, i) => {
      const color = palette[i % palette.length];
      return {
        x: Math.random() * 500,
        y: Math.random() * 380,
        vx: (Math.random() - 0.5) * 1.8,
        vy: (Math.random() - 0.5) * 1.8,
        size: 1.15 + (i % 5) * 0.34,
        seed: i * 0.47,
        color,
      };
    });

    const pointer = { x: 0, y: 0, active: false };
    const pulses = [];

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      targets = computeTargets(PARTICLE_TOTAL, width, height);

      // Initialize particle positions cleanly inside current dimensions if first layout
      if (particles[0].x > width || particles[0].y > height) {
        for (let i = 0; i < particles.length; i += 1) {
          particles[i].x = Math.random() * width;
          particles[i].y = Math.random() * height;
        }
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(wrap);

    scatterFnRef.current = () => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      pulses.push({ x: cx, y: cy, r: 8, maxR: Math.max(width, height) * 0.6, alpha: 0.85 });
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const angle = Math.atan2(p.y - cy, p.x - cx) + (Math.random() - 0.5) * 1.2;
        const speed = 3.5 + Math.random() * 5.2;
        p.vx += Math.cos(angle) * speed;
        p.vy += Math.sin(angle) * speed;
      }
    };

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (event) => {
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      pulses.push({ x: px, y: py, r: 6, maxR: Math.min(width, height) * 0.52, alpha: 0.78 });
      if (pulses.length > 5) pulses.shift();

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const dx = p.x - px;
        const dy = p.y - py;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 140) {
          const impulse = (1 - dist / 140) * 3.8;
          p.vx += (dx / dist) * impulse - (dy / dist) * impulse * 0.55;
          p.vy += (dy / dist) * impulse + (dx / dist) * impulse * 0.55;
        }
      }
    };

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown, { passive: true });

    let time = 0;

    const draw = () => {
      if (!reducedMotion) {
        frameId = window.requestAnimationFrame(draw);
      }
      if (!isVisible || document.hidden) return;

      time += 0.011;
      const c = coherenceRef.current / 100; // 0 -> 1

      // Slight motion trail in chaotic states, crisper clear in formed states
      ctx.fillStyle = c < 0.35 ? "rgba(11, 15, 23, 0.24)" : "rgba(11, 15, 23, 0.34)";
      ctx.fillRect(0, 0, width, height);

      const { circuitTargets, formTargets, circuitPaths, cx, cy, maxR } = targets;

      // Subtle architectural guide lines fade in according to coherence
      // 1) Circuit traces peak around coherence ~0.5
      const circuitVis = Math.max(0, 1 - Math.abs(c - 0.5) * 2.35);
      if (circuitVis > 0.02) {
        ctx.save();
        ctx.strokeStyle = `rgba(71, 138, 158, ${(circuitVis * 0.26).toFixed(3)})`;
        ctx.lineWidth = 1;
        for (let pIdx = 0; pIdx < circuitPaths.length; pIdx += 1) {
          const path = circuitPaths[pIdx];
          ctx.beginPath();
          for (let k = 0; k < path.length; k += 1) {
            const gx = cx + path[k][0] * (width * 0.42);
            const gy = cy + path[k][1] * (height * 0.4);
            if (k === 0) ctx.moveTo(gx, gy);
            else ctx.lineTo(gx, gy);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2) Form halo & subtle center void glow peak near coherence ~1.0
      const formVis = Math.max(0, (c - 0.55) / 0.45);
      if (formVis > 0.02) {
        ctx.save();
        const grad = ctx.createRadialGradient(cx, cy, maxR * 0.08, cx, cy, maxR * 1.15);
        grad.addColorStop(0, `rgba(43, 104, 122, ${(formVis * 0.28).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(191, 164, 111, ${(formVis * 0.09).toFixed(3)})`);
        grad.addColorStop(1, "rgba(11, 15, 23, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 1.15, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(237, 212, 147, ${(formVis * 0.2).toFixed(3)})`;
        ctx.setLineDash([12, 8, 2, 8]);
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 1.06, time * 0.2, time * 0.2 + Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Expanding click/scatter pulses
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const rp = pulses[i];
        rp.r += 4.2;
        rp.alpha *= 0.945;
        if (rp.alpha < 0.02 || rp.r > rp.maxR) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(237, 212, 147, ${(rp.alpha * 0.48).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Compute rotational offset for the formed Konton spiral so it breathes alive
      const formRot = time * 0.28;
      const cosR = Math.cos(formRot);
      const sinR = Math.sin(formRot);

      // Update & draw particles
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const ct = circuitTargets[i];
        const ft = formTargets[i];

        // Rotated form target
        const fdx = ft.x - cx;
        const fdy = ft.y - cy;
        const fx = cx + fdx * cosR - fdy * sinR;
        const fy = cy + fdx * sinR + fdy * cosR;

        // Blend target position between circuit (c=0.5) and form (c=1.0)
        const formBlend = Math.max(0, Math.min(1, (c - 0.42) / 0.52));
        const tx = ct.x + (fx - ct.x) * formBlend;
        const ty = ct.y + (fy - ct.y) * formBlend;

        // Chaos turbulence vector (strong at low coherence, subtle breathing at high coherence)
        const chaosWeight = Math.pow(1 - c, 1.35);
        const angle =
          Math.sin(p.x * 0.011 + time * 1.15 + p.seed) * 2.1 +
          Math.cos(p.y * 0.011 - time * 0.95) * 2.1;

        p.vx += Math.cos(angle) * (0.24 * chaosWeight + 0.015);
        p.vy += Math.sin(angle) * (0.24 * chaosWeight + 0.015);

        // Spring attraction toward ordered geometry increases with coherence
        const orderPull = Math.pow(c, 1.15) * 0.058;
        if (orderPull > 0.002) {
          p.vx += (tx - p.x) * orderPull;
          p.vy += (ty - p.y) * orderPull;
        }

        // Gentle boundary containment when in Chaos mode
        const pad = 22;
        if (p.x < pad) p.vx += 0.18;
        if (p.x > width - pad) p.vx -= 0.18;
        if (p.y < pad) p.vy += 0.18;
        if (p.y > height - pad) p.vy -= 0.18;

        // Cursor alchemical interaction
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 4 && dist < 125) {
            const strength = (1 - dist / 125) * 0.62;
            const nx = dx / dist;
            const ny = dy / dist;
            // Swirl smoothly around cursor
            p.vx += (-ny * 0.92 + nx * 0.18) * strength;
            p.vy += (nx * 0.92 + ny * 0.18) * strength;
          }
        }

        // Damping scales gently with coherence so formed geometry settles crisply
        const damp = 0.935 - c * 0.075;
        p.vx *= damp;
        p.vy *= damp;

        if (reducedMotion) {
          p.x = tx;
          p.y = ty;
        } else {
          p.x += p.vx;
          p.y += p.vy;
        }

        const [r, g, b] = p.color;
        const speed = Math.hypot(p.vx, p.vy);
        const alpha = Math.min(0.95, 0.42 + c * 0.36 + speed * 0.08);

        // Draw hollow PCB via ring on select circuit nodes when near Distillation
        if (circuitVis > 0.35 && ct.isVia && i % 4 === 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size + 2.2, 0, Math.PI * 2);
          ctx.fillStyle = "#0B0F17";
          ctx.fill();
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * circuitVis).toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.92 + c * 0.2), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // Connect close particles with subtle filaments in Distillation & near cursor
      const maxConnect = circuitVis > 0.25 ? 46 : pointer.active ? 54 : 0;
      if (maxConnect > 0) {
        const step = 2;
        for (let i = 0; i < particles.length; i += step) {
          const a = particles[i];
          const nearPointer =
            pointer.active && Math.hypot(a.x - pointer.x, a.y - pointer.y) < 130;
          if (!nearPointer && circuitVis <= 0.25) continue;

          for (let j = i + step; j < particles.length; j += step) {
            const b = particles[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < maxConnect) {
              const lineAlpha =
                (1 - d / maxConnect) * (nearPointer ? 0.32 : circuitVis * 0.2);
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = nearPointer
                ? `rgba(237, 212, 147, ${lineAlpha.toFixed(3)})`
                : `rgba(79, 184, 177, ${lineAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        }
      }
    };

    if (reducedMotion) {
      draw();
    } else {
      frameId = window.requestAnimationFrame(draw);
    }

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const currentStage =
    STAGES.find((s) => s.id === activeStageId) || STAGES[1];

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28"
    >
      {/* Section Header */}
      <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-gold-bright">
            <CelestialSpark className="h-3 w-3 text-gold-bright" />
            <span>混沌 · Konton</span>
          </div>
          <h2
            id="craft-heading"
            className="font-display text-3xl font-semibold tracking-tight text-parchment sm:text-4xl"
          >
            Creativity distilled{" "}
            <span className="italic text-gold-bright">from chaos.</span>
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-mist sm:text-lg">
            <em>Konton</em> means primordial chaos &mdash; the restless state
            before form exists. Dial coherence below, stir the field, or step
            through how raw ideas become sharp software.
          </p>
        </div>

        {/* Mode quick pills */}
        <div
          role="tablist"
          aria-label="Coherence state"
          className="inline-flex rounded-full border border-white/10 bg-ink2/70 p-1 backdrop-blur-md"
        >
          {STAGES.map((stage) => {
            const selected = activeStageId === stage.id;
            return (
              <button
                key={stage.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => selectStage(stage)}
                className={`rounded-full px-3.5 py-1.5 font-body text-xs font-medium tracking-wide transition-all duration-200 ${
                  selected
                    ? "bg-gold/20 text-gold-bright shadow-[inset_0_0_0_1px_rgba(237,212,147,0.4)]"
                    : "text-mist hover:text-parchment"
                }`}
              >
                <span className="mr-1.5 text-[10px] opacity-70">{stage.num}</span>
                {stage.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Main Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Konton Field Instrument */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-ink2/50 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)] backdrop-blur-md lg:col-span-7">
          {/* Top telemetry bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/[0.06] bg-ink/40 px-5 py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-beacon-ring rounded-full bg-teal-luminous opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-luminous" />
              </span>
              <span className="font-display text-sm text-gold-bright">
                {currentStage.kanji}
              </span>
              <span className="text-mist/40">/</span>
              <span className="uppercase tracking-[0.18em] text-parchment/85">
                {currentStage.label}
              </span>
            </div>

            <div className="hidden items-center gap-3 text-[11px] text-mist/75 sm:flex">
              <span>Move to stir</span>
              <span className="text-gold/40">&middot;</span>
              <span>Click to pulse</span>
            </div>
          </div>

          {/* Interactive Canvas Stage */}
          <div
            ref={wrapRef}
            className="relative h-[320px] w-full cursor-crosshair select-none sm:h-[380px]"
          >
            {/* Corner PCB motifs framing the canvas stage */}
            <CircuitCorner
              position="top-right"
              className="pointer-events-none absolute right-0 top-0 z-10 h-16 w-28 text-teal-bright/45"
            />
            <CircuitCorner
              position="bottom-left"
              className="pointer-events-none absolute bottom-0 left-0 z-10 h-14 w-24 text-gold/30"
            />
            <canvas
              ref={canvasRef}
              aria-label="Interactive Konton chaos-to-form particle canvas. Move pointer to stir particles, click to pulse, or adjust coherence slider below."
              className="block h-full w-full"
            />
          </div>

          {/* Bottom Coherence Control Bar */}
          <div className="relative z-10 flex flex-col gap-3 border-t border-white/[0.07] bg-ink/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <div className="flex flex-1 items-center gap-4">
              <label
                htmlFor="konton-coherence"
                className="whitespace-nowrap font-body text-[11px] uppercase tracking-[0.18em] text-mist"
              >
                Coherence
              </label>
              <input
                id="konton-coherence"
                type="range"
                min={0}
                max={100}
                value={coherence}
                onChange={(e) => handleSliderChange(e.target.value)}
                className="konton-slider flex-1"
              />
              <span className="w-10 text-right font-body text-xs tabular-nums text-gold-bright">
                {coherence}%
              </span>
            </div>

            <button
              type="button"
              onClick={handleScatter}
              className="inline-flex items-center justify-center gap-2 self-end rounded-lg border border-gold/25 bg-ink2/80 px-3.5 py-1.5 font-body text-xs font-medium text-parchment/90 transition-all hover:border-gold-bright/55 hover:text-gold-bright sm:self-auto"
            >
              <CelestialSpark className="h-3 w-3 text-teal-luminous" />
              Scatter
            </button>
          </div>
        </div>

        {/* Right: Synced Interactive Studio Principle Cards */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          {STAGES.map((stage) => {
            const active = activeStageId === stage.id;
            return (
              <SpotlightCard
                key={stage.id}
                as="button"
                type="button"
                onClick={() => selectStage(stage)}
                className={`group w-full p-5 text-left transition-all duration-300 ${
                  active
                    ? "border-gold/40 bg-ink2/80 shadow-[0_12px_36px_-18px_rgba(237,212,147,0.28)]"
                    : "hover:border-white/15"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        active
                          ? "border-gold/40 bg-gold/10 text-gold-bright"
                          : "border-white/10 bg-ink/70 text-teal-bright group-hover:border-gold/25 group-hover:text-gold-bright"
                      }`}
                    >
                      <PrincipleIcon kind={stage.kind} className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em]">
                        <span className="text-gold-dim">{stage.num}</span>
                        <span className="text-teal-luminous/85">
                          {stage.kanji}
                        </span>
                        <span className="text-mist/70">{stage.label}</span>
                      </div>
                      <h3 className="mt-0.5 font-display text-lg font-medium text-parchment">
                        {stage.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full transition-all ${
                      active
                        ? "bg-gold-bright shadow-[0_0_10px_rgba(237,212,147,0.85)]"
                        : "bg-white/15 group-hover:bg-teal-luminous/60"
                    }`}
                  />
                </div>

                <p className="mt-3 font-body text-sm leading-relaxed text-mist">
                  {stage.summary}
                </p>

                <div
                  className={`grid transition-all duration-300 ${
                    active
                      ? "mt-3 grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-white/[0.07] pt-3 font-body text-xs leading-relaxed text-parchment/80">
                      {stage.note}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
