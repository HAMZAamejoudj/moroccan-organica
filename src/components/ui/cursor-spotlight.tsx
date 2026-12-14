"use client";

import React, { useRef, useState } from "react";

interface CursorSpotlightProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  borderColor?: string;
  radiusClass?: string;
}

/**
 * Cursor Spotlight card wrapper: a luminous halo follows the cursor
 * and illuminates both the surface and the contours of the card.
 */
export function CursorSpotlight({
  children,
  className = "",
  spotlightColor = "rgba(51, 157, 53, 0.14)",
  borderColor = "rgba(51, 157, 53, 0.55)",
  radiusClass = "rounded-2xl",
}: CursorSpotlightProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative ${radiusClass} ${className}`}
    >
      {children}

      {/* Luminous surface halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${radiusClass} transition-opacity duration-300`}
        style={{
          opacity,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />

      {/* Illuminated border/contour halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${radiusClass} transition-opacity duration-300`}
        style={{
          opacity,
          padding: "1.5px",
          background: `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, ${borderColor}, transparent 70%)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
    </div>
  );
}
