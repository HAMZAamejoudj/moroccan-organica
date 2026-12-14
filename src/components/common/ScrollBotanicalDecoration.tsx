"use client";

import type { RefObject } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

interface ScrollBotanicalDecorationProps {
  sectionRef: RefObject<HTMLElement | null>;
  src: string;
  side: "left" | "right";
  positionClass?: string;
  widthClamp?: string;
  flipX?: boolean;
  offset?: [string, string];
}

export function ScrollBotanicalDecoration({
  sectionRef,
  src,
  side,
  positionClass = "top-4",
  widthClamp = "clamp(100px, 15vw, 240px)",
  flipX = false,
  offset = ["start 95%", "start 30%"],
}: ScrollBotanicalDecorationProps) {
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: offset as NonNullable<Parameters<typeof useScroll>[0]>["offset"],
  });

  const progress = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 0, 1, 1]);

  const x = useTransform(
    progress,
    [0, 1],
    side === "left" ? ["-105%", "0%"] : ["105%", "0%"]
  );

  const opacity = useTransform(progress, [0, 0.2, 1], [0, 0.5, 1]);

  return (
    <div
      aria-hidden="true"
      className="botanical-decoration-layer pointer-events-none absolute inset-0 overflow-clip z-[1]"
    >
      <motion.img
        src={src}
        alt=""
        draggable={false}
        style={{
          width: widthClamp,
          x: reducedMotion ? "0%" : x,
          opacity: reducedMotion ? 0.85 : opacity,
          scaleX: flipX ? -1 : 1,
        }}
        className={`botanical-decoration absolute ${side === "left" ? "left-0" : "right-0"} ${positionClass} h-auto object-contain pointer-events-none select-none`}
      />
    </div>
  );
}
