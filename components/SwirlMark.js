"use client";

import { useEffect, useRef } from "react";

const PARTICLE_COUNT = 88;
const LINK_DISTANCE = 108;

function createParticles(width, height) {
  const palette = [
    { r: 237, g: 212, b: 147 }, // gold-bright
    { r: 191, g: 164, b: 111 }, // gold
    { r: 79, g: 184, b: 177 },  // teal-luminous
    { r: 71, g: 138, b: 158 },  // teal-bright
    { r: 243, g: 239, b: 228 }, // parchment
  ];

  const particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    const color = palette[i % palette.length];
    const x = Math.random() * width;
    const y = Math.random() * height;
    particles.push({
      x,
      y,
      px: x,
      py: y,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: 0.9 + Math.random() * 1.65,
      alpha: 0.28 + Math.random() * 0.52,
      seed: Math.random() * Math.PI * 2,
      color,
    });
  }
  return particles;
}

export default function SwirlMark({ variant = "hero" }) {
  const fieldRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const field = fieldRef.current;
    const canvas = canvasRef.current;
    if (!field) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const hasFinePointer = window.matchMedia("(pointer: fine)");

    if (prefersReducedMotion.matches) {
      return undefined;
    }

    let isVisible = true;
    let parallaxFrame = null;
    let canvasFrame = null;

    // Spring-damped parallax state
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetCursorX = 50;
    let targetCursorY = 44;
    let currentCursorX = 50;
    let currentCursorY = 44;

    // Live pointer in canvas coordinates + click shockwaves
    const pointer = {
      x: 0,
      y: 0,
      active: false,
      vx: 0,
      vy: 0,
    };
    const ripples = [];

    const renderParallax = () => {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;
      currentCursorX += (targetCursorX - currentCursorX) * 0.12;
      currentCursorY += (targetCursorY - currentCursorY) * 0.12;

      field.style.setProperty("--motif-x", currentX.toFixed(4));
      field.style.setProperty("--motif-y", currentY.toFixed(4));
      field.style.setProperty("--cursor-x", `${currentCursorX.toFixed(2)}%`);
      field.style.setProperty("--cursor-y", `${currentCursorY.toFixed(2)}%`);

      const isMoving =
        Math.abs(targetX - currentX) > 0.001 ||
        Math.abs(targetY - currentY) > 0.001 ||
        Math.abs(targetCursorX - currentCursorX) > 0.05 ||
        Math.abs(targetCursorY - currentCursorY) > 0.05;

      parallaxFrame = isMoving ? window.requestAnimationFrame(renderParallax) : null;
    };

    const scheduleParallax = () => {
      if (parallaxFrame === null) {
        parallaxFrame = window.requestAnimationFrame(renderParallax);
      }
    };

    const resetParallax = () => {
      targetX = 0;
      targetY = 0;
      targetCursorX = 50;
      targetCursorY = 44;
      pointer.active = false;
      scheduleParallax();
    };

    const handlePointerMove = (event) => {
      const rect = field.getBoundingClientRect();
      const isInside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!isInside) {
        if (pointer.active) resetParallax();
        return;
      }

      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;

      const nextPx = event.clientX - rect.left;
      const nextPy = event.clientY - rect.top;
      pointer.vx = nextPx - pointer.x;
      pointer.vy = nextPy - pointer.y;
      pointer.x = nextPx;
      pointer.y = nextPy;
      pointer.active = true;

      if (hasFinePointer.matches) {
        targetX = relX * 2 - 1;
        targetY = relY * 2 - 1;
        targetCursorX = relX * 100;
        targetCursorY = relY * 100;
        scheduleParallax();
      }
    };

    const handlePointerDown = (event) => {
      // Trigger a serene harmonic ripple on background/hero taps (skip form inputs)
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      const rect = field.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        return;
      }

      ripples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        radius: 10,
        maxRadius: Math.min(rect.width, rect.height) * 0.56,
        alpha: 0.65,
      });

      if (ripples.length > 5) {
        ripples.shift();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("blur", resetParallax);
    document.documentElement.addEventListener("mouseleave", resetParallax);

    // Living Canvas Chaos-to-Orbit Field (hero variant only for optimal calm on About)
    let ctx = null;
    let width = 0;
    let height = 0;
    let particles = [];
    let resizeObserver = null;
    let intersectionObserver = null;

    if (canvas && variant === "hero") {
      ctx = canvas.getContext("2d");

      const resize = () => {
        const rect = field.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (particles.length === 0) {
          particles = createParticles(width, height);
        }
      };

      resize();
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(field);

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      intersectionObserver.observe(field);

      let t = 0;
      const tick = () => {
        canvasFrame = window.requestAnimationFrame(tick);
        if (!isVisible || document.hidden || !ctx) return;

        t += 0.0045;
        ctx.clearRect(0, 0, width, height);

        const cx = width * 0.5;
        const cy = height * 0.42;

        // Update & draw expanding resonance ripples
        for (let i = ripples.length - 1; i >= 0; i -= 1) {
          const rp = ripples[i];
          rp.radius += 3.6;
          rp.alpha *= 0.968;

          if (rp.alpha < 0.015 || rp.radius > rp.maxRadius) {
            ripples.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(237, 212, 147, ${(rp.alpha * 0.42).toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius * 0.78, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(79, 184, 177, ${(rp.alpha * 0.28).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }

        // Update particles with curl-like chaos eddies + gentle harmonic vortex around emblem
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.px = p.x;
          p.py = p.y;

          const dxCenter = p.x - cx;
          const dyCenter = p.y - cy;
          const distCenter = Math.hypot(dxCenter, dyCenter) || 1;

          // Organic turbulent angle (chaos)
          const flowAngle =
            Math.sin(p.x * 0.0042 + t + p.seed) * 1.45 +
            Math.cos(p.y * 0.0042 - t * 0.85) * 1.45;

          // Gentle clockwise swirl around center (konton vortex)
          const tangentX = -dyCenter / distCenter;
          const tangentY = dxCenter / distCenter;
          const swirlStrength = distCenter < Math.min(width, height) * 0.48 ? 0.085 : 0.032;

          p.vx += Math.cos(flowAngle) * 0.022 + tangentX * swirlStrength;
          p.vy += Math.sin(flowAngle) * 0.022 + tangentY * swirlStrength;

          // Pointer alchemical swirl: particles orbit & brighten near the pointer
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 6 && dist < 195) {
              const force = (1 - dist / 195) * 0.24;
              // Tangential swirl + slight attraction so order condenses around cursor
              const nx = dx / dist;
              const ny = dy / dist;
              p.vx += (-ny * 0.85 + nx * 0.22) * force;
              p.vy += (nx * 0.85 + ny * 0.22) * force;
            }
          }

          // Click shockwave impulse
          for (let r = 0; r < ripples.length; r += 1) {
            const rp = ripples[r];
            const rx = p.x - rp.x;
            const ry = p.y - rp.y;
            const rDist = Math.hypot(rx, ry) || 1;
            const band = Math.abs(rDist - rp.radius);
            if (band < 36) {
              const push = (1 - band / 36) * 0.55 * rp.alpha;
              p.vx += (rx / rDist) * push - (ry / rDist) * push * 0.45;
              p.vy += (ry / rDist) * push + (rx / rDist) * push * 0.45;
            }
          }

          // Smooth damping
          p.vx *= 0.962;
          p.vy *= 0.962;

          // Speed cap
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > 2.4) {
            p.vx = (p.vx / speed) * 2.4;
            p.vy = (p.vy / speed) * 2.4;
          }

          p.x += p.vx;
          p.y += p.vy;

          // Wrap softly at edges
          const pad = 28;
          if (p.x < -pad) {
            p.x = width + pad;
            p.px = p.x;
          } else if (p.x > width + pad) {
            p.x = -pad;
            p.px = p.x;
          }
          if (p.y < -pad) {
            p.y = height + pad;
            p.py = p.y;
          } else if (p.y > height + pad) {
            p.y = -pad;
            p.py = p.y;
          }

          // Calligraphic micro-trail
          const { r, g, b } = p.color;
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(p.alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = p.size * 0.9;
          ctx.lineCap = "round";
          ctx.stroke();

          // Luminous mote core
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha.toFixed(3)})`;
          ctx.fill();
        }

        // Order emerging near cursor: gossamer constellation threads between nearby particles
        if (pointer.active) {
          for (let i = 0; i < particles.length; i += 1) {
            const a = particles[i];
            const distCursorA = Math.hypot(a.x - pointer.x, a.y - pointer.y);
            if (distCursorA > 210) continue;

            for (let j = i + 1; j < particles.length; j += 1) {
              const b = particles[j];
              const d = Math.hypot(a.x - b.x, a.y - b.y);
              if (d < LINK_DISTANCE) {
                const proximity = 1 - d / LINK_DISTANCE;
                const cursorBoost = 1 - distCursorA / 210;
                const lineAlpha = proximity * cursorBoost * 0.28;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = `rgba(237, 212, 147, ${lineAlpha.toFixed(3)})`;
                ctx.lineWidth = 0.75;
                ctx.stroke();
              }
            }
          }
        }
      };

      canvasFrame = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("blur", resetParallax);
      document.documentElement.removeEventListener("mouseleave", resetParallax);
      if (parallaxFrame !== null) window.cancelAnimationFrame(parallaxFrame);
      if (canvasFrame !== null) window.cancelAnimationFrame(canvasFrame);
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
    };
  }, [variant]);

  const isAmbient = variant === "ambient";

  return (
    <div
      ref={fieldRef}
      aria-hidden="true"
      className="motif-field pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="motif-aurora" style={isAmbient ? { opacity: 0.16 } : undefined} />
      <div className="motif-dot-grid" style={isAmbient ? { opacity: 0.12 } : undefined} />

      {!isAmbient && (
        <>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full opacity-90"
          />
          <div className="motif-ripple motif-ripple-one" />
          <div className="motif-ripple motif-ripple-two" />
          <div className="motif-ripple motif-ripple-three" />
        </>
      )}

      <svg
        className="motif-canvas"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={isAmbient ? { opacity: 0.52 } : undefined}
      >
        <defs>
          <linearGradient id="motif-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4FB8B1" />
            <stop offset="0.52" stopColor="#2B687A" />
            <stop offset="1" stopColor="#EDD493" />
          </linearGradient>
          <linearGradient id="motif-gold-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#BFA46F" stopOpacity="0.18" />
            <stop offset="0.5" stopColor="#EDD493" stopOpacity="0.72" />
            <stop offset="1" stopColor="#755E35" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="motif-pulse-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4FB8B1" stopOpacity="0" />
            <stop offset="0.5" stopColor="#EDD493" stopOpacity="1" />
            <stop offset="1" stopColor="#4FB8B1" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="motif-node" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#F3EFE4" />
            <stop offset="0.42" stopColor="#EDD493" />
            <stop offset="1" stopColor="#BFA46F" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* FAR LAYER: Orbits, calligraphic brush sweeps, auspicious kumo clouds & mountain ridges */}
        <g className="motif-layer motif-layer-far">
          <circle className="motif-orbit motif-orbit-faint" cx="154" cy="206" r="186" />
          <circle className="motif-orbit motif-orbit-dashed" cx="154" cy="206" r="132" />
          <path className="motif-stroke motif-stroke-wide" d="M-40 302C80 76 220 28 388 72" />
          <path className="motif-stroke" d="M-8 354C112 168 246 104 405 120" />

          <circle className="motif-orbit motif-orbit-faint" cx="1322" cy="720" r="215" />
          <path className="motif-stroke motif-stroke-wide" d="M1090 885C1200 610 1382 548 1516 626" />
          <path className="motif-stroke" d="M1134 916C1222 680 1370 626 1505 676" />

          {/* Auspicious kumo cloud flourish (upper right, echoing logo.png) */}
          <g className="motif-kumo" transform="translate(1150 56) scale(1.12)">
            <path d="M10 44C26 44 35 32 52 32C62 32 68 38 74 38C80 38 82 32 78 28C73 24 65 26 64 31" />
            <path d="M50 32C55 15 74 6 95 10C108 13 116 21 126 21C136 21 143 14 152 14C166 14 174 26 170 37C166 47 151 50 140 47" />
            <path d="M58 50H126C136 50 142 54 142 59C142 64 136 67 128 67H94" />
          </g>

          {/* Auspicious kumo cloud flourish (lower left, echoing logo.png) */}
          <g className="motif-kumo motif-kumo-slow" transform="translate(46 544) scale(1.05)">
            <path d="M14 48C30 48 40 36 58 36C72 36 80 43 89 43C98 43 102 35 96 30C90 25 80 28 79 34" />
            <path d="M54 36C60 19 80 12 98 17C111 20 118 28 132 28C144 28 153 36 150 47C147 56 136 59 124 57H38" />
            <path d="M22 66H98C108 66 114 70 114 75C114 80 107 82 98 82H62" />
          </g>

          {/* Topographic mountain contour ridges along lower corners (echoing logo.png) */}
          <path
            className="motif-ridge"
            d="M-20 886C65 812 118 762 178 814C236 864 286 782 368 836C420 870 460 888 515 900"
          />
          <path
            className="motif-ridge"
            d="M-20 906C72 838 122 794 178 842C232 886 284 814 358 860C404 888 438 902 480 912"
          />
          <path
            className="motif-ridge"
            d="M1010 904C1082 848 1134 794 1186 826C1244 862 1304 742 1372 786C1414 813 1446 842 1470 864"
          />
          <path
            className="motif-ridge"
            d="M1046 914C1108 866 1148 824 1192 850C1244 882 1302 778 1366 818C1408 844 1438 870 1468 890"
          />
        </g>

        {/* MID LAYER: PCB circuit traces with traveling luminous signal pulses */}
        <g className="motif-layer motif-layer-mid">
          <path className="motif-circuit" d="M1005 148h112l34 34h124l36 36h129" />
          <path className="motif-circuit-pulse" d="M1005 148h112l34 34h124l36 36h129" />

          <path className="motif-circuit" d="M1052 190h74l34 34h160l30 30h90" />
          <path className="motif-circuit-pulse motif-circuit-pulse-delay" d="M1052 190h74l34 34h160l30 30h90" />

          <path className="motif-circuit" d="M1110 233h76l30 30h93l28 28h103" />
          <circle className="motif-circuit-node" cx="1005" cy="148" r="6.5" />
          <circle className="motif-circuit-node" cx="1052" cy="190" r="5" />
          <circle className="motif-circuit-node" cx="1110" cy="233" r="4" />
          <circle className="motif-circuit-node motif-node-warm" cx="1275" cy="182" r="5.5" />
          <circle className="motif-circuit-node motif-node-warm" cx="1320" cy="224" r="4" />

          <path className="motif-circuit" d="M0 684h134l42-42h110l34-34h82" />
          <path className="motif-circuit-pulse motif-circuit-pulse-delay" d="M0 684h134l42-42h110l34-34h82" />

          <path className="motif-circuit" d="M0 732h166l30-30h132l40-40h94" />
          <path className="motif-circuit-pulse" d="M0 732h166l30-30h132l40-40h94" />

          <circle className="motif-circuit-node" cx="286" cy="642" r="5" />
          <circle className="motif-circuit-node motif-node-warm" cx="402" cy="608" r="6" />
          <circle className="motif-circuit-node" cx="462" cy="662" r="4" />
        </g>

        {/* NEAR LAYER: Celestial four-pointed sparks (logo.png), dotted comets & light nodes */}
        <g className="motif-layer motif-layer-near">
          {/* Four-pointed celestial sparks */}
          <path
            className="motif-spark"
            d="M1186 648C1188 662 1196 670 1210 672C1196 674 1188 682 1186 696C1184 682 1176 674 1162 672C1176 670 1184 662 1186 648Z"
          />
          <path
            className="motif-spark motif-spark-teal"
            d="M312 246C313.5 255 318.5 260 327.5 261.5C318.5 263 313.5 268 312 277C310.5 268 305.5 263 296.5 261.5C305.5 260 310.5 255 312 246Z"
          />
          <path
            className="motif-spark"
            d="M1284 742C1285 748 1288.5 751.5 1294.5 752.5C1288.5 753.5 1285 757 1284 763C1283 757 1279.5 753.5 1273.5 752.5C1279.5 751.5 1283 748 1284 742Z"
          />

          <path className="motif-comet" d="M1048 762C1112 704 1190 695 1260 730" />
          <path className="motif-comet motif-comet-short" d="M210 424C265 380 328 370 380 394" />
          <circle className="motif-glow-node" cx="1048" cy="762" r="18" />
          <circle className="motif-glow-node motif-glow-node-small" cx="380" cy="394" r="12" />
        </g>
      </svg>
    </div>
  );
}
