"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import { StaticImageData } from "next/image";

interface CategoryItem {
  image: string | StaticImageData;
  title: string;
  subtitle: string;
}

interface TrustedSupplierContent {
  badge: string;
  title: string;
  description?: string;
  items: CategoryItem[];
}

interface ProductCategoryCarouselProps {
  data: TrustedSupplierContent;
}

const COVERFLOW_CONFIG = {
  perspective: 1100,
  transitionDuration: 0.75,
  autoplayDelay: 3500,
};

const coverflowTransition = {
  duration: COVERFLOW_CONFIG.transitionDuration,
  ease: [0.22, 1, 0.36, 1] as const,
};

function getScaleForDistance(distance: number): number {
  if (distance === 0) return 1.0;
  if (distance === 1) return 0.94;
  if (distance === 2) return 0.87;
  return 0.79;
}

function getDepthForDistance(distance: number): number {
  if (distance === 0) return 0;
  if (distance === 1) return -40;
  if (distance === 2) return -75;
  return -115;
}

function getRotateYForOffset(offset: number, prefersReducedMotion: boolean): number {
  if (prefersReducedMotion || offset === 0) return 0;
  const distance = Math.abs(offset);
  const sign = offset < 0 ? 1 : -1; // Left cards (+), Right cards (-)
  if (distance === 1) return sign * 20;
  if (distance === 2) return sign * 30;
  return sign * 40;
}

function getProjectedWidth(
  offset: number,
  cardWidth: number,
  prefersReducedMotion: boolean
): number {
  const distance = Math.abs(offset);
  const scale = getScaleForDistance(distance);
  const rotRad = (getRotateYForOffset(offset, prefersReducedMotion) * Math.PI) / 180;
  return cardWidth * scale * Math.cos(rotRad);
}

function getCardTransform(
  offset: number,
  cardWidth: number,
  cardGap: number,
  prefersReducedMotion: boolean
) {
  const distance = Math.abs(offset);
  const sign = offset >= 0 ? 1 : -1;

  let cumulativeX = 0;
  for (let step = 1; step <= distance; step++) {
    const prevW = getProjectedWidth(step - 1, cardWidth, prefersReducedMotion);
    const currW = getProjectedWidth(step, cardWidth, prefersReducedMotion);
    cumulativeX += prevW / 2 + cardGap + currW / 2;
  }

  return {
    x: sign * cumulativeX,
    y: prefersReducedMotion ? 0 : distance * 6,
    z: prefersReducedMotion ? 0 : getDepthForDistance(distance),
    rotateY: getRotateYForOffset(offset, prefersReducedMotion),
    scale: getScaleForDistance(distance),
    zIndex: 100 - Math.round(distance),
  };
}

const TrustedSupplierSection = ({ data }: ProductCategoryCarouselProps) => {
  const categories: CategoryItem[] = data?.items || [];
  const total = categories.length;
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [virtualIndex, setVirtualIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [cardWidth, setCardWidth] = useState(202);
  const [cardGap, setCardGap] = useState(12);
  const [visibleRadius, setVisibleRadius] = useState(3);

  const sectionRef = useRef<HTMLElement>(null);
  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);

  const activeIndex = total > 0 ? ((virtualIndex % total) + total) % total : 0;

  useEffect(() => {
    const updateSizing = () => {
      const w = window.innerWidth;
      if (w >= 1440) {
        setCardWidth(202);
        setCardGap(12);
        setVisibleRadius(3);
      } else if (w >= 1280) {
        setCardWidth(186);
        setCardGap(10);
        setVisibleRadius(3);
      } else if (w >= 1024) {
        setCardWidth(188);
        setCardGap(12);
        setVisibleRadius(2);
      } else if (w >= 640) {
        setCardWidth(182);
        setCardGap(12);
        setVisibleRadius(2);
      } else {
        setCardWidth(212);
        setCardGap(12);
        setVisibleRadius(1);
      }
    };
    updateSizing();
    window.addEventListener("resize", updateSizing);
    return () => window.removeEventListener("resize", updateSizing);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsTabVisible(document.visibilityState === "visible");
    const onGlobalPointerUp = () => {
      dragStartX.current = null;
      setIsDragging(false);
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointerup", onGlobalPointerUp);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointerup", onGlobalPointerUp);
    };
  }, []);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setVirtualIndex((prev) => prev + 1);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setVirtualIndex((prev) => prev - 1);
  }, [total]);

  const goToItem = useCallback(
    (targetIndex: number) => {
      if (total <= 1) return;
      let delta = targetIndex - activeIndex;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      if (delta !== 0) {
        setVirtualIndex((prev) => prev + delta);
      }
    },
    [activeIndex, total]
  );

  const shouldAutoplay =
    total > 1 &&
    !prefersReducedMotion &&
    !isPaused &&
    !isHovered &&
    !isFocused &&
    !isDragging &&
    isInView &&
    isTabVisible;

  useEffect(() => {
    if (!shouldAutoplay) return;
    const timer = window.setInterval(goNext, COVERFLOW_CONFIG.autoplayDelay);
    return () => window.clearInterval(timer);
  }, [shouldAutoplay, goNext]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    didDrag.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    if (Math.abs(e.clientX - dragStartX.current) > 10) {
      didDrag.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (delta <= -40) {
      goNext();
    } else if (delta >= 40) {
      goPrev();
    }
    dragStartX.current = null;
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const visibleSlots = useMemo(() => {
    if (total === 0) return [];
    const buffer = visibleRadius + 1;
    const slots: number[] = [];
    for (let v = virtualIndex - buffer; v <= virtualIndex + buffer; v++) {
      slots.push(v);
    }
    return slots;
  }, [virtualIndex, visibleRadius, total]);

  const visiblePaginationIndices = useMemo(() => {
    const maxDots = 7;
    if (total <= maxDots) {
      return Array.from({ length: total }, (_, i) => i);
    }
    const half = Math.floor(maxDots / 2);
    let start = activeIndex - half;
    if (start < 0) start = 0;
    if (start + maxDots > total) start = total - maxDots;
    return Array.from({ length: maxDots }, (_, i) => start + i);
  }, [activeIndex, total]);

  if (!data || total === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="wholesale-showcase relative isolate overflow-x-clip py-12 md:py-16 bg-transparent"
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 relative z-[2]">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-8 md:mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-8 sm:w-12 bg-[#DDB64D]/70" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#35533F]">
              {data.badge}
            </span>
            <span className="h-px w-8 sm:w-12 bg-[#DDB64D]/70" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bold text-[#153B24] tracking-tight leading-tight mb-4">
            {data.title}
          </h2>

          {data.description && (
            <p
              className="text-[#2A4C35] text-sm sm:text-base md:text-lg leading-relaxed mx-auto mb-4"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          )}

          <div className="flex items-center justify-center gap-2.5" aria-hidden="true">
            <span className="h-px w-10 bg-[#C5D9A3]" />
            <Leaf className="h-4 w-4 text-[#398B16]" />
            <span className="h-px w-10 bg-[#C5D9A3]" />
          </div>
        </motion.div>

        {/* 3D Coverflow Carousel Region with Outer Gutters for Arrows */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={data.title}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setIsDragging(false);
          }}
          onFocus={(e) => {
            if (e.target.matches(":focus-visible")) setIsFocused(true);
          }}
          onBlur={() => setIsFocused(false)}
          className="relative px-12 sm:px-16 focus:outline-none"
        >
          {/* Left / Right Circular Navigation Arrows in Outer Gutters */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous product"
            className="group absolute left-0 top-1/2 -translate-y-1/2 z-[120] w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FAFBF0] border border-[#D5DFC1] hover:border-[#DDB64D] text-[#153B24] shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next product"
            className="group absolute right-0 top-1/2 -translate-y-1/2 z-[120] w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FAFBF0] border border-[#D5DFC1] hover:border-[#DDB64D] text-[#153B24] shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          {/* Dedicated Coverflow Viewport + Perspective Stage + 3D Track */}
          <div className="coverflow-viewport relative">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="coverflow-perspective relative mx-auto h-[355px] sm:h-[375px] md:h-[395px] flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
              style={{
                perspective: `${COVERFLOW_CONFIG.perspective}px`,
                perspectiveOrigin: "50% 45%",
              }}
            >
              <div
                className="coverflow-track relative w-full h-full flex items-center justify-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                {visibleSlots.map((slot) => {
                  const itemIdx = ((slot % total) + total) % total;
                  const category = categories[itemIdx];
                  const offset = slot - virtualIndex;
                  const distance = Math.abs(offset);
                  const isVisible = distance <= visibleRadius;
                  const isActive = offset === 0;
                  const transform = getCardTransform(
                    offset,
                    cardWidth,
                    cardGap,
                    prefersReducedMotion
                  );
                  const imageSrc =
                    typeof category.image === "string"
                      ? category.image
                      : category.image.src;

                  return (
                    <motion.article
                      key={`slot-${slot}`}
                      data-active={isActive ? "true" : "false"}
                      aria-hidden={!isVisible}
                      onClick={() => {
                        if (!didDrag.current && !isActive) {
                          setVirtualIndex(slot);
                        }
                      }}
                      initial={false}
                      animate={{
                        x: transform.x,
                        y: transform.y,
                        z: transform.z,
                        rotateY: transform.rotateY,
                        scale: transform.scale,
                        opacity: isVisible ? 1 : 0,
                      }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.2 }
                          : coverflowTransition
                      }
                      style={{
                        width: `${cardWidth}px`,
                        zIndex: transform.zIndex,
                        backfaceVisibility: "hidden",
                        transformOrigin: "center bottom",
                        transformStyle: "preserve-3d",
                        pointerEvents: isVisible ? "auto" : "none",
                      }}
                      className={`coverflow-card absolute rounded-[22px] bg-[#FAFBF0] transition-shadow duration-300 ${
                        isActive
                          ? "border-2 border-[#DDB64D] shadow-[0_0_0_2px_rgba(245,230,183,0.4),0_12px_28px_rgba(45,65,30,0.14)]"
                          : "border border-[rgba(191,160,82,0.42)] shadow-[0_5px_12px_rgba(31,58,25,0.07),0_12px_24px_rgba(31,58,25,0.05)] hover:shadow-[0_10px_24px_rgba(31,58,25,0.12)] cursor-pointer"
                      }`}
                    >
                      <div className="coverflow-card-inner rounded-[20px] overflow-hidden">
                        {/* Taller Product Image Area (~74% of card height) */}
                        <div className="relative aspect-[4/4.85] w-full overflow-hidden bg-[#F3F6E5]">
                          <img
                            src={imageSrc}
                            alt={category.title}
                            draggable={false}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Compact Product Info Area (~26%) */}
                        <div className="px-3 py-2.5 text-center bg-[#FAFBF0] border-t border-[rgba(191,160,82,0.22)]">
                          <span className="block text-[10px] uppercase tracking-[0.2em] text-[#5A745E] font-medium mb-0.5 line-clamp-1">
                            {category.subtitle}
                          </span>
                          <p className="font-serif text-sm sm:text-[15px] font-bold text-[#153B24] leading-snug line-clamp-1">
                            {category.title}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Compact Pill Pagination Indicators + Accessible Keyboard-Only Pause/Resume */}
          <div className="flex items-center justify-center gap-2 mt-5">
            <div className="flex items-center justify-center gap-1.5">
              {visiblePaginationIndices.map((index) => {
                const cat = categories[index];
                const isCurrent = index === activeIndex;
                return (
                  <button
                    key={`dot-${cat.title}-${index}`}
                    type="button"
                    onClick={() => goToItem(index)}
                    aria-label={`Go to ${cat.title}`}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? "w-7 bg-[#153B24]"
                        : "w-2.5 bg-[#C5D9A3] hover:bg-[#A5C47E]"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="sr-only focus:not-sr-only focus:px-2.5 focus:py-1 focus:rounded-full focus:bg-[#FAFBF0] focus:border focus:border-[#DDB64D] focus:text-xs focus:text-[#153B24]"
            >
              {isPaused ? "Resume autoplay" : "Pause autoplay"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedSupplierSection;
