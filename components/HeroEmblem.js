"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

export default function HeroEmblem() {
  const wrapRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [pulses, setPulses] = useState([]);

  const handlePointerMove = useCallback((event) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0 });
  }, []);

  const triggerPulse = useCallback(() => {
    const id = Date.now() + Math.random();
    setPulses((prev) => [...prev.slice(-3), id]);
    window.setTimeout(() => {
      setPulses((prev) => prev.filter((item) => item !== id));
    }, 1450);
  }, []);

  return (
    <div className="relative mx-auto mb-3 flex items-center justify-center">
      {/* Ambient layered teal & gold halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(43,104,122,0.34)_0%,rgba(191,164,111,0.16)_42%,transparent_72%)] blur-2xl sm:h-[340px] sm:w-[340px]"
      />

      {/* Rotating celestial filigree orbital rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        className="pointer-events-none absolute h-[290px] w-[290px] animate-slow-spin opacity-60 sm:h-[360px] sm:w-[360px]"
      >
        <defs>
          <linearGradient id="emblem-ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EDD493" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#2B687A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4FB8B1" stopOpacity="0.58" />
          </linearGradient>
        </defs>
        <circle
          cx="180"
          cy="180"
          r="156"
          fill="none"
          stroke="url(#emblem-ring-grad)"
          strokeWidth="1"
          strokeDasharray="64 16 8 16"
        />
        {/* Cardinal compass sparks */}
        <path
          d="M180 18C180.7 21.8 182.2 23.3 186 24C182.2 24.7 180.7 26.2 180 30C179.3 26.2 177.8 24.7 174 24C177.8 23.3 179.3 21.8 180 18Z"
          fill="#EDD493"
        />
        <circle cx="180" cy="336" r="2.2" fill="#0B0F17" stroke="#4FB8B1" strokeWidth="1.2" />
        <circle cx="24" cy="180" r="2" fill="#EDD493" opacity="0.65" />
        <circle cx="336" cy="180" r="2" fill="#4FB8B1" opacity="0.65" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        className="pointer-events-none absolute h-[250px] w-[250px] animate-slow-spin-reverse opacity-40 sm:h-[312px] sm:w-[312px]"
      >
        <circle
          cx="180"
          cy="180"
          r="142"
          fill="none"
          stroke="#BFA46F"
          strokeWidth="0.75"
          strokeDasharray="2 10"
        />
      </svg>

      {/* Click resonance ripples */}
      {pulses.map((id) => (
        <span
          key={id}
          aria-hidden="true"
          className="emblem-pulse-ring pointer-events-none absolute h-56 w-56 rounded-full border border-gold-bright/55 shadow-[0_0_24px_rgba(79,184,177,0.3)] sm:h-64 sm:w-64"
        />
      ))}

      {/* Interactive 3D emblem button */}
      <button
        ref={wrapRef}
        type="button"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={triggerPulse}
        aria-label="Konton Labs emblem — click for resonance pulse"
        className="group relative z-10 cursor-pointer rounded-full focus-visible:outline-gold-bright"
        style={{ perspective: "900px" }}
      >
        <div
          className="transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          }}
        >
          <Image
            src="/emblem.png"
            alt="Konton Labs"
            width={980}
            height={1333}
            className="mx-auto h-auto w-[210px] drop-shadow-[0_14px_34px_rgba(11,15,23,0.85)] transition-[filter,transform] duration-500 group-hover:scale-[1.02] group-hover:drop-shadow-[0_18px_42px_rgba(237,212,147,0.18)] sm:w-[244px]"
            priority
          />
        </div>
      </button>
    </div>
  );
}
