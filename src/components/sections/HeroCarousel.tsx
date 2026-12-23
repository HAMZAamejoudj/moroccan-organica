"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Globe, Truck, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { getLocalizedHref } from "@/lib/utils";

// Helper to get icon component or default
const getIcon = (index: number) => {
  const OrganicLeavesIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 19C7.5 19 3.5 15.5 3.5 9.5C7.5 9.5 11.2 12.2 12 19Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 19C16.5 19 20.5 15.5 20.5 9.5C16.5 9.5 12.8 12.2 12 19Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 13.2C8.8 14.2 10.5 16 12 19M17 13.2C15.2 14.2 13.5 16 12 19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );

  const GlobalExportIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="13" r="6.5" stroke="currentColor" strokeWidth="1.6" />
      <ellipse cx="11" cy="13" rx="3" ry="6.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M4.8 13h12.4M6 9.8h10" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M3 5.5l3.2 1.2L9.5 3.5l1.2.8-1.6 3.2 2.4 1-.8 1.1-2.5-.8-1.8 1.5-.9-.6 1-2L3 6.5V5.5z"
        fill="currentColor"
      />
      <rect x="12.5" y="14.5" width="6" height="4.5" rx="0.8" fill="currentColor" />
      <path d="M18.5 16h2.2l1.3 1.5V19h-3.5v-3z" fill="currentColor" />
      <circle cx="14.5" cy="20" r="1.2" fill="currentColor" />
      <circle cx="20.2" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );

  const FastShippingIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1.5 10h3.5M2 12.5h3M2.5 15h2.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M6.5 7.5h8.5v8.5H6.5V7.5z" fill="currentColor" />
      <path d="M15 10h3.6l2.4 2.8V16h-6v-6z" fill="currentColor" />
      <path d="M16.2 11h2l1.4 1.7h-3.4V11z" fill="#ffffff" />
      <circle cx="9.5" cy="17.5" r="2" fill="currentColor" stroke="#ffffff" strokeWidth="0.9" />
      <circle cx="18" cy="17.5" r="2" fill="currentColor" stroke="#ffffff" strokeWidth="0.9" />
    </svg>
  );

  const PremiumQualityIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.8l2.2 1.4 2.6-.3 1.3 2.3 2.5.8.15 2.6 1.8 1.9-1 2.4.75 2.5-1.95 1.75-.3 2.6-2.5.7-1.45 2.15-2.55-.5L12 22.2l-2.4.95-1.45-2.15-2.5-.7-.3-2.6-1.95-1.75.75-2.5-1-2.4 1.8-1.9.15-2.6 2.5-.8 1.3-2.3 2.6.3L12 1.8z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="5.6" stroke="#ffffff" strokeWidth="1.4" />
      <path
        d="M9.6 12.1l1.6 1.6 3.4-3.4"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const icons = [Globe, OrganicLeavesIcon, GlobalExportIcon, FastShippingIcon, PremiumQualityIcon];
  return icons[index % icons.length];
};

interface Slide {
  badge: string;
  heading: string;
  highlight: string;
  description: string;
  image: string;
}

interface HeroCarouselProps {
  slides: Slide[];
  trust: {
    logistics: string;
    certified: string;
    moq: string;
  };
  cta: {
    quote: string;
    view: string;
  };
  lang: string;
}

function renderHeading(slide: Slide, index: number) {
  const headingText = (slide.heading ?? "").trim();
  const highlightText = (slide.highlight ?? "").trim();
  const headingUpper = headingText.toUpperCase();
  const highlightUpper = highlightText.toUpperCase();
  const hasHighlight = highlightUpper.length > 0;
  const HeadingTag = (index === 0 ? "h1" : "p") as "h1" | "p";
  const headingClasses =
    "font-sans text-3xl sm:text-4xl lg:text-[42px] xl:text-[50px] font-bold text-[#153B24] leading-[1.12] tracking-tight";

  if (!hasHighlight) {
    return <HeadingTag className={headingClasses}>{headingUpper}</HeadingTag>;
  }

  const matchIndex = headingUpper.indexOf(highlightUpper);
  if (matchIndex !== -1) {
    const before = headingUpper.slice(0, matchIndex);
    const match = headingUpper.slice(matchIndex, matchIndex + highlightUpper.length);
    const after = headingUpper.slice(matchIndex + highlightUpper.length);
    return (
      <HeadingTag className={headingClasses}>
        {before}
        <span className="text-[#C59A19]">{match}</span>
        {after}
      </HeadingTag>
    );
  }

  return (
    <HeadingTag className={headingClasses}>
      {headingUpper}{" "}
      <span className="text-[#C59A19] block sm:inline">{highlightUpper}</span>
    </HeadingTag>
  );
}

type TransitionPhase = "IDLE" | "TRANSITIONING";

const HeroCarousel = ({ slides, trust, cta, lang }: HeroCarouselProps) => {
  const isRtl = lang === "ar";
  // Pagination indicator & autoplay target
  const [activeIndex, setActiveIndex] = useState(0);
  // Single dedicated text slide index (NEVER two text layers mounted simultaneously)
  const [textIndex, setTextIndex] = useState(0);
  // Layered image state inside stationary golden frame
  const [imgState, setImgState] = useState<{ base: number; incoming: number | null }>({
    base: 0,
    incoming: null,
  });
  const [isPaused, setIsPaused] = useState(false);

  const phaseRef = useRef<TransitionPhase>("IDLE");
  const currentStableIndexRef = useRef(0);
  const queuedTargetRef = useRef<{ index: number; dir: 1 | -1 } | null>(null);
  const masterTlRef = useRef<gsap.core.Timeline | null>(null);
  const autoplayTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const textContainerRef = useRef<HTMLDivElement | null>(null);
  const incomingImgRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const runTransition = useCallback(
    (targetIdx: number, dir: 1 | -1) => {
      if (slides.length <= 1) return;
      const fromIdx = currentStableIndexRef.current;
      if (targetIdx === fromIdx) {
        phaseRef.current = "IDLE";
        return;
      }

      phaseRef.current = "TRANSITIONING";
      setActiveIndex(targetIdx);

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const textEl = textContainerRef.current;

      if (prefersReducedMotion) {
        if (textEl) {
          gsap.to(textEl, {
            opacity: 0,
            duration: 0.14,
            onComplete: () => {
              setTextIndex(targetIdx);
              setImgState({ base: targetIdx, incoming: null });
              currentStableIndexRef.current = targetIdx;
              requestAnimationFrame(() => {
                if (textContainerRef.current) {
                  gsap.fromTo(
                    textContainerRef.current,
                    { opacity: 0 },
                    {
                      opacity: 1,
                      duration: 0.18,
                      onComplete: () => {
                        phaseRef.current = "IDLE";
                        const queued = queuedTargetRef.current;
                        queuedTargetRef.current = null;
                        if (queued && queued.index !== currentStableIndexRef.current) {
                          runTransition(queued.index, queued.dir);
                        }
                      },
                    }
                  );
                } else {
                  phaseRef.current = "IDLE";
                }
              });
            },
          });
        }
        return;
      }

      masterTlRef.current?.kill();

      const badge = textEl?.querySelector(".js-hero-badge");
      const heading = textEl?.querySelector(".js-hero-heading");
      const desc = textEl?.querySelector(".js-hero-desc");
      const textTargets = [badge, heading, desc].filter(Boolean);

      const tl = gsap.timeline();
      masterTlRef.current = tl;

      // Phase 1 (0 - 220ms): Outgoing text exits upward & becomes 100% invisible BEFORE swap
      if (textTargets.length > 0) {
        tl.to(
          textTargets,
          {
            opacity: 0,
            y: dir === 1 ? -16 : 16,
            duration: 0.22,
            stagger: 0.025,
            ease: "power2.in",
          },
          0
        );
      }

      // Phase 2 (230ms): Atomic swap — outgoing text is completely invisible, mount incoming image layer
      tl.call(
        () => {
          setTextIndex(targetIdx);
          setImgState({ base: fromIdx, incoming: targetIdx });

          // Wait one animation frame so incoming image & new text DOM nodes are mounted
          requestAnimationFrame(() => {
            const incomingImg = incomingImgRef.current;
            const nextTextEl = textContainerRef.current;

            // Layered diagonal-curved Mask Reveal inside stationary golden frame (230ms -> 1030ms)
            if (incomingImg) {
              const startClip =
                dir === 1
                  ? "polygon(115% 0%, 115% 0%, 100% 100%, 100% 100%)"
                  : "polygon(-15% 0%, -15% 0%, 0% 100%, 0% 100%)";
              const endClip =
                dir === 1
                  ? "polygon(-15% 0%, 100% 0%, 100% 100%, 0% 100%)"
                  : "polygon(0% 0%, 115% 0%, 100% 100%, 0% 100%)";

              gsap.fromTo(
                incomingImg,
                { clipPath: startClip, opacity: 1 },
                {
                  clipPath: endClip,
                  duration: 0.82,
                  ease: "power3.inOut",
                }
              );
            }

            // Staggered Editorial Text Reveal (badge -> headline -> description)
            if (nextTextEl) {
              const inBadge = nextTextEl.querySelector(".js-hero-badge");
              const inHeading = nextTextEl.querySelector(".js-hero-heading");
              const inDesc = nextTextEl.querySelector(".js-hero-desc");

              if (inBadge) {
                gsap.fromTo(
                  inBadge,
                  { opacity: 0, y: dir === 1 ? 14 : -14 },
                  { opacity: 1, y: 0, duration: 0.4, ease: "power4.out", delay: 0.04 }
                );
              }
              if (inHeading) {
                gsap.fromTo(
                  inHeading,
                  { opacity: 0, y: dir === 1 ? 18 : -18, clipPath: "inset(0 0 100% 0)" },
                  {
                    opacity: 1,
                    y: 0,
                    clipPath: "inset(0 0 0% 0)",
                    duration: 0.5,
                    ease: "power4.out",
                    delay: 0.12,
                  }
                );
              }
              if (inDesc) {
                gsap.fromTo(
                  inDesc,
                  { opacity: 0, y: dir === 1 ? 14 : -14 },
                  { opacity: 1, y: 0, duration: 0.45, ease: "power4.out", delay: 0.21 }
                );
              }
            }
          });
        },
        undefined,
        0.23
      );

      // Phase 3 (~1080ms): Settle into IDLE and drain any queued rapid navigation
      tl.call(
        () => {
          setImgState({ base: targetIdx, incoming: null });
          currentStableIndexRef.current = targetIdx;
          phaseRef.current = "IDLE";

          const queued = queuedTargetRef.current;
          queuedTargetRef.current = null;
          if (queued && queued.index !== currentStableIndexRef.current) {
            runTransition(queued.index, queued.dir);
          }
        },
        undefined,
        1.08
      );
    },
    [slides.length]
  );

  const requestSlide = useCallback(
    (nextIdx: number, dir?: 1 | -1) => {
      if (slides.length <= 1) return;
      const wrapped = (nextIdx + slides.length) % slides.length;
      const computedDir: 1 | -1 =
        dir ??
        (wrapped > activeIndex || (activeIndex === slides.length - 1 && wrapped === 0)
          ? 1
          : -1);

      // Reset autoplay timer on manual interaction
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
        autoplayTimerRef.current = null;
      }

      if (phaseRef.current === "TRANSITIONING") {
        queuedTargetRef.current = { index: wrapped, dir: computedDir };
        setActiveIndex(wrapped);
        return;
      }

      if (wrapped === currentStableIndexRef.current) return;
      runTransition(wrapped, computedDir);
    },
    [activeIndex, slides.length, runTransition]
  );

  const handleNext = useCallback(() => {
    requestSlide(activeIndex + 1, 1);
  }, [activeIndex, requestSlide]);

  const handlePrev = useCallback(() => {
    requestSlide(activeIndex - 1, -1);
  }, [activeIndex, requestSlide]);

  // Autoplay (5000ms, skips if a transition is currently running, pauses on hover)
  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    autoplayTimerRef.current = setInterval(() => {
      if (phaseRef.current === "IDLE") {
        const nextIdx = (currentStableIndexRef.current + 1) % slides.length;
        runTransition(nextIdx, 1);
      }
    }, 5000);
    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
        autoplayTimerRef.current = null;
      }
    };
  }, [isPaused, slides.length, runTransition, activeIndex]);

  // Cleanup GSAP on unmount
  useEffect(() => {
    return () => {
      masterTlRef.current?.kill();
    };
  }, []);

  const displayedSlide = slides[textIndex] ?? slides[0];
  const DisplayedIcon = getIcon(textIndex);
  const baseImgSlide = slides[imgState.base] ?? slides[0];
  const incomingImgSlide = imgState.incoming !== null ? slides[imgState.incoming] : null;

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const diff = endX - touchStartX.current;
        if (Math.abs(diff) > 45) {
          if (diff < 0) {
            isRtl ? handlePrev() : handleNext();
          } else {
            isRtl ? handleNext() : handlePrev();
          }
        }
        touchStartX.current = null;
      }}
      className="relative w-full min-h-[calc(100vh-1rem)] lg:min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-14 lg:pt-28 lg:pb-16"
      style={{
        background:
          "radial-gradient(ellipse at 35% 45%, #F3F6DF 0%, transparent 55%), radial-gradient(ellipse at 90% 10%, #A7C982 0%, transparent 45%), radial-gradient(ellipse at 10% 100%, #91B66D 0%, transparent 45%), linear-gradient(135deg, #D4E5B5 0%, #EAF2D0 45%, #A9C98A 100%)",
      }}
    >
      {/* Layer 1 — Stationary Botanical Corner Decorations */}
      <img
        src="/images/hero-botanical-top-left.webp"
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchPriority="low"
        className="hero-botanical-float pointer-events-none select-none absolute top-14 sm:top-16 lg:top-20 left-0 z-[1] w-[150px] sm:w-[200px] lg:w-[clamp(200px,22vw,340px)] h-auto object-contain"
      />
      <img
        src="/images/hero-botanical-bottom-right.webp"
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchPriority="low"
        className="hero-botanical-float-alt pointer-events-none select-none absolute bottom-6 sm:bottom-4 lg:bottom-3 right-0 z-[1] w-[125px] sm:w-[250px] lg:w-[clamp(240px,27vw,440px)] h-auto object-contain"
      />

      {/* Semantic SEO container preserving all slide texts for crawlers */}
      <div className="sr-only">
        {slides.map((s, idx) => (
          <div key={`seo-${idx}`}>
            <span>{s.badge}</span>
            <p>{`${s.heading} ${s.highlight}`.trim()}</p>
            <p>{s.description}</p>
          </div>
        ))}
      </div>

      {/* Main Split-Layout Stage */}
      <div className="relative z-10 w-full">
        <div className="container-main px-4 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column — Single Dedicated Animated Content Container + Static Controls */}
            <div
              className={`lg:col-span-6 flex flex-col ${
                isRtl
                  ? "items-center lg:items-end text-center lg:text-right"
                  : "items-center lg:items-start text-center lg:text-left"
              }`}
            >
              {/* Single Text Container (Zero Overlap Guaranteed) */}
              <div
                ref={textContainerRef}
                className={`w-full flex flex-col ${
                  isRtl
                    ? "items-center lg:items-end text-center lg:text-right"
                    : "items-center lg:items-start text-center lg:text-left"
                }`}
              >
                {/* Slide-specific Badge */}
                <div className="js-hero-badge inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#E8F0D2]/90 border border-[#153B24]/15 shadow-xs mb-6">
                  <DisplayedIcon className="w-5 h-5 text-[#153B24] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#153B24] tracking-wide">
                    {displayedSlide.badge}
                  </span>
                </div>

                {/* Original Headline + Gold Highlight */}
                <div className="js-hero-heading w-full">
                  {renderHeading(displayedSlide, textIndex)}
                </div>

                {/* Small Elegant Golden Divider (Static) */}
                <div className="w-16 h-[2px] bg-[#C59A19] rounded-full my-5" />

                {/* Original Description */}
                <p className="js-hero-desc text-sm sm:text-base lg:text-lg text-[#2A4C35] mb-7 max-w-xl leading-relaxed">
                  {displayedSlide.description}
                </p>
              </div>

              {/* Static CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8">
                <Button
                  asChild
                  className="rounded-xl px-7 py-6 text-sm sm:text-base font-bold text-[#153B24] shadow-[0_6px_18px_rgba(197,154,25,0.22)] hover:brightness-105 transition-all group border-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #f0cf65 0%, #DDB64D 55%, #C59A19 100%)",
                  }}
                >
                  <Link prefetch={false} href={getLocalizedHref("/organica/essential-oils-wholesale-suppliers", lang)}>
                    {cta.quote}
                    {isRtl ? (
                      <ArrowLeft className="ms-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    ) : (
                      <ArrowRight className="ms-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    )}
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-xl px-7 py-6 text-sm sm:text-base font-semibold border border-[#153B24]/25 text-[#153B24] bg-[#F1F5D9]/70 hover:bg-[#E3EDC1] hover:border-[#153B24]/45 hover:text-[#153B24] transition-all"
                >
                  <Link prefetch={false} href={getLocalizedHref("/shop", lang)}>{cta.view}</Link>
                </Button>
              </div>

              {/* Static Compact Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#E8F0D2]/85 border border-[#153B24]/15">
                  <Truck className="w-4 h-4 text-[#153B24] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#153B24] font-medium whitespace-nowrap">
                    {trust.logistics}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#E8F0D2]/85 border border-[#153B24]/15">
                  <Shield className="w-4 h-4 text-[#153B24] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#153B24] font-medium whitespace-nowrap">
                    {trust.certified}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#E8F0D2]/85 border border-[#153B24]/15">
                  <Globe className="w-4 h-4 text-[#153B24] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#153B24] font-medium whitespace-nowrap">
                    {trust.moq}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column — Stationary Golden Frame with Layered Diagonal Mask Reveal */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[540px] lg:max-w-none aspect-[4/3] lg:aspect-[1.12/1] overflow-hidden border-[1.5px] border-[#DDB64D]/85 bg-[#142519] rounded-tl-[80px] rounded-br-[80px] sm:rounded-tl-[110px] sm:rounded-br-[110px] lg:rounded-tl-[130px] lg:rounded-br-[130px] rounded-tr-[24px] rounded-bl-[24px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),0_0_28px_rgba(221,182,77,0.14)]">
                {/* Base / Outgoing image layer underneath */}
                <div className="absolute inset-0 z-10">
                  <Image
                    src={baseImgSlide.image}
                    alt={baseImgSlide.heading}
                    title={baseImgSlide.heading}
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                    priority={imgState.base === 0}
                    loading={imgState.base === 0 ? "eager" : "lazy"}
                    fetchPriority={imgState.base === 0 ? "high" : "auto"}
                  />
                </div>

                {/* Incoming image layer revealed via diagonal polygon clip-path */}
                {incomingImgSlide && (
                  <div
                    key={`img-in-${imgState.incoming}`}
                    ref={incomingImgRef}
                    className="absolute inset-0 z-20 will-change-[clip-path]"
                  >
                    <Image
                      src={incomingImgSlide.image}
                      alt={incomingImgSlide.heading}
                      title={incomingImgSlide.heading}
                      fill
                      quality={90}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-center"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={isRtl ? handleNext : handlePrev}
          aria-label="Previous slide"
          className={`hidden md:flex items-center justify-center absolute top-1/2 -translate-y-1/2 ${
            isRtl ? "right-3 xl:right-6" : "left-3 xl:left-6"
          } z-30 h-10 w-10 rounded-full bg-[#F1F5D9]/85 border border-[#153B24]/20 text-[#153B24] hover:bg-[#E3EDC1] shadow-sm transition-colors cursor-pointer`}
        >
          {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
        <button
          type="button"
          onClick={isRtl ? handlePrev : handleNext}
          aria-label="Next slide"
          className={`hidden md:flex items-center justify-center absolute top-1/2 -translate-y-1/2 ${
            isRtl ? "left-3 xl:left-6" : "right-3 xl:right-6"
          } z-30 h-10 w-10 rounded-full bg-[#F1F5D9]/85 border border-[#153B24]/20 text-[#153B24] hover:bg-[#E3EDC1] shadow-sm transition-colors cursor-pointer`}
        >
          {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </div>

      {/* Pagination Dots Indicator */}
      <div className="relative z-20 flex items-center justify-center gap-2.5 mt-8">
        {slides.map((slide, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => requestSlide(idx)}
              aria-label={`Go to slide ${idx + 1}: ${slide.badge}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "w-7 bg-[#C59A19] shadow-xs"
                  : "w-2.5 bg-[#153B24]/25 hover:bg-[#153B24]/45"
              }`}
            />
          );
        })}
      </div>

      {/* Subtle botanical breeze motion (disabled on prefers-reduced-motion) */}
      <style jsx>{`
        @keyframes botanicalFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(2px, -3px, 0) rotate(0.4deg);
          }
        }
        @keyframes botanicalFloatAlt {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(-2px, -3px, 0) rotate(-0.4deg);
          }
        }
        .hero-botanical-float {
          animation: botanicalFloat 15s ease-in-out infinite;
        }
        .hero-botanical-float-alt {
          animation: botanicalFloatAlt 17s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-botanical-float,
          .hero-botanical-float-alt {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroCarousel;
