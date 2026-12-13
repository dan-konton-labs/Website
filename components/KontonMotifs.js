/**
 * Konton Labs matching SVG motif set.
 * Drawn directly from the visual language of emblem.png and logo.png:
 * - Brushed 3-armed spiral vortex (konton)
 * - 45-degree PCB circuit traces with hollow via terminals
 * - Traditional auspicious clouds (kumo) in muted antique gold
 * - Concentric topographic mountain contours
 * - Four-pointed celestial diamond sparks
 */

export function CelestialSpark({ className = "h-4 w-4", title }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={title ? undefined : "true"}
      role={title ? "img" : undefined}
      className={className}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M12 1.5C12.9 7.6 16.4 11.1 22.5 12C16.4 12.9 12.9 16.4 12 22.5C11.1 16.4 7.6 12.9 1.5 12C7.6 11.1 11.1 7.6 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function KontonVortexGlyph({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="kv-gold-teal" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EDD493" />
          <stop offset="52%" stopColor="#BFA46F" />
          <stop offset="100%" stopColor="#4FB8B1" />
        </linearGradient>
      </defs>
      <circle
        cx="20"
        cy="20"
        r="16.5"
        stroke="url(#kv-gold-teal)"
        strokeWidth="0.9"
        strokeDasharray="18 6 4 6"
        opacity="0.55"
      />
      <path
        d="M20 5.5C25.6 9.8 25.8 16.6 20.6 19.6C16.7 21.8 13.4 19.2 13.8 15.8"
        stroke="url(#kv-gold-teal)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M32.4 27.2C25.8 29.8 19.8 26.6 19.8 20.6C19.8 16.1 23.8 14.5 26.6 16.6"
        stroke="url(#kv-gold-teal)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M7.6 27.2C8.6 20.2 14.3 16.7 19.5 19.7C23.4 21.9 22.8 26.2 19.5 27.6"
        stroke="url(#kv-gold-teal)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="20" cy="20" r="2.2" fill="#0B0F17" stroke="#EDD493" strokeWidth="1.3" />
    </svg>
  );
}

export function KumoCloud({ className = "w-36 h-auto", flip = false }) {
  return (
    <svg
      viewBox="0 0 220 90"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M14 54C30 54 38 42 54 42C63 42 70 47 76 47C82 47 84 41 80 37C75 33 67 35 66 40C65 44 70 46 73 44"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M52 42C56 26 74 16 94 20C106 22 114 31 124 31C133 31 140 24 149 24C162 24 170 35 166 46C162 56 148 59 138 56C131 54 128 47 133 43C137 40 143 42 143 47"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M158 51C168 48 181 51 196 51C202 51 208 49 212 47"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M62 60H126C136 60 142 64 142 69C142 74 136 77 128 77H92C85 77 82 73 85 69C88 66 94 67 96 70"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M32 66H72"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

export function CircuitCorner({ className = "h-16 w-28", position = "top-right" }) {
  const transforms = {
    "top-right": undefined,
    "top-left": "scaleX(-1)",
    "bottom-right": "scaleY(-1)",
    "bottom-left": "scale(-1, -1)",
  };

  return (
    <svg
      viewBox="0 0 140 76"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: transforms[position] }}
    >
      <path
        d="M140 12H96L82 26H44L32 38H16"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M140 28H106L94 40H62"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.68"
      />
      <path
        d="M140 46H118L104 60H86"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.45"
      />
      <circle cx="13" cy="38" r="3" fill="#0B0F17" stroke="#EDD493" strokeWidth="1.35" />
      <circle cx="59" cy="40" r="2.6" fill="#0B0F17" stroke="#4FB8B1" strokeWidth="1.35" />
      <circle cx="83" cy="60" r="2.2" fill="#0B0F17" stroke="#BFA46F" strokeWidth="1.2" />
    </svg>
  );
}

export function TopographicDivider({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto flex w-full max-w-5xl items-center justify-center py-6 ${className}`}
    >
      <svg
        viewBox="0 0 960 64"
        fill="none"
        className="h-12 w-full opacity-70"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="topo-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#BFA46F" stopOpacity="0" />
            <stop offset="22%" stopColor="#2B687A" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#EDD493" stopOpacity="0.62" />
            <stop offset="78%" stopColor="#2B687A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#BFA46F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 36C110 36 168 18 272 24C364 29 412 42 480 32C548 22 596 29 688 24C792 18 850 36 960 36"
          stroke="url(#topo-fade)"
          strokeWidth="1.1"
        />
        <path
          d="M40 44C144 44 196 28 286 33C368 37 424 47 480 39C536 31 592 37 674 33C764 28 816 44 920 44"
          stroke="url(#topo-fade)"
          strokeWidth="0.85"
          opacity="0.65"
        />
        <path
          d="M110 51C200 51 246 39 322 42C390 45 438 52 480 46C522 40 570 45 638 42C714 39 760 51 850 51"
          stroke="url(#topo-fade)"
          strokeWidth="0.7"
          opacity="0.4"
        />
      </svg>
      <div className="pointer-events-none absolute flex items-center justify-center rounded-full bg-ink px-2.5 py-1 text-gold-bright/90">
        <CelestialSpark className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}

export function PrincipleIcon({ kind = "chaos", className = "h-5 w-5" }) {
  if (kind === "chaos") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
        <path
          d="M4 15.5C5.5 9.5 10.5 6 15.5 7.5C19 8.5 20.5 12 18.5 15C16.8 17.5 13 17.8 11.2 15.8C9.8 14.2 10.4 11.7 12.2 11.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="19.5" cy="5.5" r="1.4" fill="#EDD493" />
        <circle cx="5" cy="7" r="1.1" fill="#4FB8B1" />
      </svg>
    );
  }

  if (kind === "circuit") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
        <path
          d="M4 7H9L12 10H18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 17H11L14 14H20"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="4" cy="7" r="1.8" fill="#0B0F17" stroke="#4FB8B1" strokeWidth="1.4" />
        <circle cx="19.5" cy="10" r="1.8" fill="#0B0F17" stroke="#EDD493" strokeWidth="1.4" />
        <circle cx="4.5" cy="17" r="1.8" fill="#0B0F17" stroke="#EDD493" strokeWidth="1.4" />
        <circle cx="20" cy="14" r="1.8" fill="#0B0F17" stroke="#4FB8B1" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle
        cx="12"
        cy="12"
        r="8.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="16 5 3 5"
      />
      <path
        d="M12 6.2C12.5 9.5 14.5 11.5 17.8 12C14.5 12.5 12.5 14.5 12 17.8C11.5 14.5 9.5 12.5 6.2 12C9.5 11.5 11.5 9.5 12 6.2Z"
        fill="#EDD493"
      />
    </svg>
  );
}
