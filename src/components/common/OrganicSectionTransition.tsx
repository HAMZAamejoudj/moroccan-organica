"use client";

import { useId, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export type TransitionVariant = "A" | "B" | "C" | "D";

interface OrganicSectionTransitionProps {
  variant: TransitionVariant;
  className?: string;
}

export function OrganicSectionTransition({
  variant,
  className = "",
}: OrganicSectionTransitionProps) {
  const uid = useId().replace(/:/g, "");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  const yLayerOne = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const yLayerTwo = useTransform(scrollYProgress, [0, 1], [8, -8]);

  const grad1Id = `organic-g1-${variant}-${uid}`;
  const grad2Id = `organic-g2-${variant}-${uid}`;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none select-none relative left-1/2 -translate-x-1/2 w-screen h-[180px] sm:h-[220px] lg:h-[260px] -my-12 sm:-my-16 lg:-my-20 overflow-visible z-0 ${className}`}
    >
      {variant === "A" && (
        <svg viewBox="0 0 1440 280" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id={grad1Id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C5D9A3" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#E4EDC7" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={grad2Id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A5C47E" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#F2F6E2" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            style={{ y: reducedMotion ? 0 : yLayerOne }}
            d="M0 28 C300 -18 520 205 840 142 S1220 22 1440 72 V280 H0Z"
            fill={`url(#${grad1Id})`}
          />
          <motion.path
            style={{ y: reducedMotion ? 0 : yLayerTwo }}
            d="M0 95 C340 28 600 235 920 150 S1250 55 1440 118 V280 H0Z"
            fill={`url(#${grad2Id})`}
          />
        </svg>
      )}

      {variant === "B" && (
        <svg viewBox="0 0 1440 280" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id={grad1Id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C5D9A3" stopOpacity="0.56" />
              <stop offset="100%" stopColor="#FAFBF0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={grad2Id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E4EDC7" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#F2F6E2" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            style={{ y: reducedMotion ? 0 : yLayerOne }}
            d="M0 90 C320 210 660 25 1020 115 C1240 165 1360 75 1440 25 V280 H0Z"
            fill={`url(#${grad1Id})`}
          />
          <motion.path
            style={{ y: reducedMotion ? 0 : yLayerTwo }}
            d="M0 140 C380 55 720 230 1100 135 C1270 95 1370 110 1440 75 V280 H0Z"
            fill={`url(#${grad2Id})`}
          />
        </svg>
      )}

      {variant === "C" && (
        <svg viewBox="0 0 1440 280" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id={grad1Id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C5D9A3" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FAFBF0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={grad2Id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A5C47E" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#E4EDC7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            style={{ y: reducedMotion ? 0 : yLayerOne }}
            d="M0 50 C360 155 720 15 1080 110 C1260 155 1370 120 1440 65 V280 H0Z"
            fill={`url(#${grad1Id})`}
          />
          <motion.path
            style={{ y: reducedMotion ? 0 : yLayerTwo }}
            d="M0 115 C400 25 780 215 1140 120 C1290 80 1380 105 1440 130 V280 H0Z"
            fill={`url(#${grad2Id})`}
          />
        </svg>
      )}

      {variant === "D" && (
        <svg viewBox="0 0 1440 280" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id={grad1Id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C5D9A3" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F2F6E2" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={grad2Id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E4EDC7" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FAFBF0" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            style={{ y: reducedMotion ? 0 : yLayerOne }}
            d="M0 35 C280 135 640 -10 1020 95 C1240 155 1365 110 1440 55 V280 H0Z"
            fill={`url(#${grad1Id})`}
          />
          <motion.path
            style={{ y: reducedMotion ? 0 : yLayerTwo }}
            d="M0 110 C340 30 700 205 1080 120 C1260 80 1370 100 1440 125 V280 H0Z"
            fill={`url(#${grad2Id})`}
          />
        </svg>
      )}
    </div>
  );
}
