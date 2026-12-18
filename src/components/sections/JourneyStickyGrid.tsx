"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
}

interface JourneyStickyGridProps {
  label: string;
  title: string;
  timeline: JourneyMilestone[];
  lang: string;
}

// 12 real Organica Group images arranged in Codrops' 3-column x 4-row grid
const GRID_IMAGES = [
  {
    src: "/images/slider/moroccan-organica-cooperative (1).webp",
    alt: "Moroccan Organica women cooperative sourcing",
  },
  {
    src: "/images/about/argan-oil.webp",
    alt: "Pure organic Moroccan argan oil production",
  },
  {
    src: "/images/about/about-organic-manufacturing-facility.webp",
    alt: "Organica Group certified manufacturing facility",
  },
  {
    src: "/images/about/moroccanorganica-dhl-global-export-marrakech.webp",
    alt: "MoroccanOrganica wholesale orders loaded for DHL international export from Marrakech, Morocco",
  },
  {
    src: "/images/service/bulk-processing-facility.webp",
    alt: "Bulk organic oil processing and quality control",
  },
  {
    src: "/images/about/argan-kernels-harvest.webp",
    alt: "Authentic cold-pressed Moroccan argan kernels",
  },
  {
    src: "/images/slider/hero-premium-organic-products.webp",
    alt: "Private label organic Moroccan skincare range",
  },
  {
    src: "/images/about/warehouse.webp",
    alt: "Organica Group industrial warehouse Marrakech",
  },
  {
    src: "/images/service/warehouse-logistics-storage.webp",
    alt: "Export-ready bulk drums and storage",
  },
  {
    src: "/images/slider/hero-moroccan-saffron-threads.webp",
    alt: "Moroccan botanical raw ingredients",
  },
  {
    src: "/images/slider/wholesale-hero.webp",
    alt: "Wholesale Moroccan cosmetics supply",
  },
  {
    src: "/images/slider/slider.webp",
    alt: "Organica Group laboratory and formulation standards",
  },
  {
    src: "/images/benefits/ghassoul-clay.webp",
    alt: "Atlas Ghassoul mineral clay sourcing",
  },
  {
    src: "/images/benefits/moroccan-black-soap.webp",
    alt: "Traditional Moroccan black soap beldi production",
  },
  {
    src: "/images/benefits/prickly-pear.webp",
    alt: "Organic Moroccan prickly pear seed oil extraction",
  },
  {
    src: "/images/benefits/rose-water.webp",
    alt: "Moroccan Damask rose water distillation",
  },
  {
    src: "/images/benefits/nila-powder.webp",
    alt: "Authentic Sahara blue Nila botanical powder",
  },
  {
    src: "/images/benefits/aker-fassi.webp",
    alt: "Pure Aker Fassi poppy and pomegranate pigment",
  },
];

export default function JourneyStickyGrid({
  label,
  title,
  timeline,
  lang,
}: JourneyStickyGridProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLUListElement | null>(null);
  const introHeaderRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef<HTMLSpanElement | null>(null);
  const isRTL = lang === "ar";

  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    const grid = gridRef.current;
    if (!section || !wrapper || !grid || timeline.length === 0) return;

    const mm = gsap.matchMedia();

    // Desktop & Tablet (>= 768px): Full Codrops StickyGridScroll engine
    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>(".js-codrops-grid-item", grid);
        const milestoneSlides = gsap.utils.toArray<HTMLElement>(
          ".js-codrops-milestone",
          wrapper
        );
        const progressWrap = wrapper.querySelector<HTMLElement>(".js-codrops-progress");

        // Group 12 items into 3 columns (index % 3) matching Codrops StickyGridScroll
        const columns: HTMLElement[][] = [[], [], []];
        items.forEach((item, index) => {
          columns[index % 3].push(item);
        });

        const wh = window.innerHeight;
        const dy = wh - (wh - grid.offsetHeight) / 2;

        // Initial states: hide all milestones completely until grid opens
        gsap.set(milestoneSlides, { autoAlpha: 0, y: 28 });
        if (progressWrap) gsap.set(progressWrap, { autoAlpha: 0 });
        if (introHeaderRef.current) {
          gsap.set(introHeaderRef.current, { autoAlpha: 1, y: 0 });
        }

        // Single Master ScrollTrigger Timeline (scrub: true for direct 1:1 scroll control)
        const master = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              if (activeIndexRef.current && timeline.length > 0) {
                const norm = Math.max(0, Math.min(1, (self.progress - 0.16) / 0.72));
                const idx = Math.min(
                  timeline.length - 1,
                  Math.floor(norm * timeline.length)
                );
                activeIndexRef.current.textContent = String(idx + 1).padStart(2, "0");
              }
            },
          },
        });

        // Phase A — Entrance: columns stagger in from alternating top/bottom
        columns.forEach((column, colIndex) => {
          const fromTop = colIndex % 2 === 0;
          master.from(
            column,
            {
              y: dy * (fromTop ? -1 : 1),
              opacity: 0.25,
              duration: 1.0,
              stagger: {
                each: 0.06,
                from: fromTop ? "end" : "start",
              },
              ease: "power1.inOut",
            },
            "entrance"
          );
        });

        // Phase B — Grid Opening: spread outer columns into the side margins & clear the center
        master.add("open", "-=0.4");
        master.to(
          grid,
          { scale: 1.28, duration: 1.1, ease: "power3.inOut" },
          "open"
        );
        master.to(
          columns[0],
          { xPercent: -95, yPercent: -115, opacity: 0.92, duration: 1.1, ease: "power3.inOut" },
          "open"
        );
        master.to(
          columns[2],
          { xPercent: 95, yPercent: 115, opacity: 0.92, duration: 1.1, ease: "power3.inOut" },
          "open"
        );
        master.to(
          columns[1],
          {
            yPercent: (index: number) =>
              (index < Math.floor(columns[1].length / 2) ? -1 : 1) * 120,
            opacity: 0,
            duration: 0.55,
            ease: "power2.inOut",
          },
          "open"
        );

        if (progressWrap) {
          master.to(
            progressWrap,
            { autoAlpha: 1, duration: 0.4, ease: "power2.out" },
            "open+=0.6"
          );
        }

        // Phase C & D — Chronological Progression (Strictly ONE milestone visible at a time)
        let cursor = master.duration();

        milestoneSlides.forEach((slide, idx) => {
          const isLast = idx === milestoneSlides.length - 1;
          const progress =
            milestoneSlides.length > 1 ? idx / (milestoneSlides.length - 1) : 1;
          // Left column moves continuously DOWNWARD, right column moves continuously UPWARD
          const leftY = -115 + progress * 230;
          const rightY = 115 - progress * 230;

          // 1. Current milestone IN
          master.fromTo(
            slide,
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" },
            cursor
          );

          // Continuous opposite vertical scroll of left (down) & right (up) columns
          master.to(
            columns[0],
            { yPercent: leftY, duration: 0.95, ease: "none" },
            cursor
          );
          master.to(
            columns[2],
            { yPercent: rightY, duration: 0.95, ease: "none" },
            cursor
          );

          // Hold for reading
          cursor += 0.95;

          if (!isLast) {
            // 2. Outgoing milestone COMPLETELY OUT before next enters
            master.to(
              slide,
              { autoAlpha: 0, y: -22, duration: 0.3, ease: "power2.in" },
              cursor
            );
            cursor += 0.35;
          } else {
            // Hold final 2025 milestone, then fade out for Phase E
            cursor += 0.3;
            master.to(
              slide,
              { autoAlpha: 0, y: -20, duration: 0.3, ease: "power2.in" },
              cursor
            );
            cursor += 0.35;
          }
        });

        // Phase E — Final Composition & Exit: recompose grid before unsticking
        if (progressWrap) {
          master.to(progressWrap, { autoAlpha: 0, duration: 0.3 }, cursor);
        }
        master.to(
          grid,
          { scale: 1, duration: 0.9, ease: "power2.inOut" },
          cursor
        );
        master.to(
          columns[0],
          { xPercent: 0, yPercent: 0, opacity: 0.9, duration: 0.9, ease: "power2.inOut" },
          cursor
        );
        master.to(
          columns[2],
          { xPercent: 0, yPercent: 0, opacity: 0.9, duration: 0.9, ease: "power2.inOut" },
          cursor
        );
        master.to(
          columns[1],
          { yPercent: 0, opacity: 0.9, duration: 0.9, ease: "power2.inOut" },
          cursor
        );
      }, section);

      return () => ctx.revert();
    });

    // Mobile (< 768px): Responsive scroll-scrubbed card & image reveals
    mm.add("(max-width: 767px)", () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>(".js-mobile-milestone", section);
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0.3, y: 30, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 55%",
                scrub: true,
              },
            }
          );
        });
      }, section);

      return () => ctx.revert();
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      mm.revert();
    };
  }, [timeline.length]);

  return (
    <section
      ref={sectionRef}
      dir={isRTL ? "rtl" : "ltr"}
      aria-labelledby="journey-section-heading"
      className="relative bg-muted/30 overflow-x-clip md:h-[680vh]"
    >
      {/* Desktop & Tablet Sticky Scene (>= 768px) */}
      <div
        ref={wrapperRef}
        className="hidden md:flex sticky top-0 h-screen w-full flex-col justify-between pt-20 pb-6 px-6 overflow-hidden"
      >
        {/* Top Section Heading (Anchored firmly at the top below navbar) */}
        <div
          ref={introHeaderRef}
          className="relative z-20 container-main text-center pb-3 shrink-0"
        >
          <span className="inline-block text-primary font-semibold text-xs uppercase tracking-[0.25em] mb-1.5">
            {label}
          </span>
          <h2
            id="journey-section-heading"
            className="font-serif text-3xl lg:text-4xl font-bold text-foreground"
          >
            {title}
          </h2>
        </div>

        {/* Interactive Stage Area Below Heading */}
        <div className="relative flex-1 flex items-center justify-center min-h-0">
          {/* Layer 1 — Codrops 3-Column x 4-Row Image Grid (bounded below heading) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <ul
              ref={gridRef}
              className="grid grid-cols-3 gap-x-5 lg:gap-x-6 gap-y-4 lg:gap-y-5 w-[500px] lg:w-[600px] max-w-[80vw] will-change-transform"
            >
              {GRID_IMAGES.map((img, i) => (
                <li
                  key={`${img.src}-${i}`}
                  className="js-codrops-grid-item relative aspect-square w-full overflow-hidden rounded-md bg-muted will-change-transform"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={90}
                    sizes="(min-width: 768px) 320px, 50vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Layer 2 — Central Milestone Content (Strictly ONE active milestone at a time, clear of surrounding images) */}
          <div className="relative z-10 w-full max-w-lg min-h-[240px] mx-auto">
            {timeline.map((item) => (
              <article
                key={item.year}
                className="js-codrops-milestone absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-4"
              >
                <span className="font-serif text-6xl lg:text-7xl font-bold text-primary tracking-tight leading-none mb-4">
                  {item.year}
                </span>
                <h3 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-md">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Minimal Scroll Progress Indicator */}
        <div className="js-codrops-progress relative z-10 container-main pb-1">
          <div className="max-w-sm mx-auto flex items-center gap-4 text-xs font-medium text-foreground bg-background/85 backdrop-blur-md border border-border/60 rounded-full px-5 py-2">
            <span
              ref={activeIndexRef}
              className="font-serif text-sm font-bold text-primary tabular-nums"
            >
              01
            </span>
            <div className="relative h-0.5 flex-1 bg-border overflow-hidden rounded-full">
              <div
                ref={progressBarRef}
                className="absolute inset-0 bg-primary origin-left"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span className="font-serif text-sm font-semibold text-foreground/80 tabular-nums">
              {String(timeline.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Sequential Flow (< 768px) */}
      <div className="md:hidden py-12">
        <div className="container-main">
          <div className="text-center mb-10">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-[0.22em] mb-2">
              {label}
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              {title}
            </h2>
          </div>

          <div className="space-y-8 max-w-xl mx-auto">
            {timeline.map((item, idx) => {
              const media = GRID_IMAGES[idx % GRID_IMAGES.length];
              return (
                <article
                  key={`mobile-${item.year}`}
                  className="js-mobile-milestone bg-card border border-border rounded-xl overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full bg-muted">
                    <Image
                      src={media.src}
                      alt={`${item.year} – ${item.title}`}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <span className="font-serif text-4xl font-bold text-primary block mb-2">
                      {item.year}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
