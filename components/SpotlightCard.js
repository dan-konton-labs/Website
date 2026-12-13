"use client";

import { useRef } from "react";

export default function SpotlightCard({
  children,
  className = "",
  as: Component = "div",
  onClick,
  ...rest
}) {
  const ref = useRef(null);

  const handlePointerMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    el.style.setProperty("--spot-opacity", "1");
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
  };

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      className={`spotlight-surface rounded-2xl border border-white/[0.08] bg-ink2/55 backdrop-blur-md transition-colors duration-300 ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
