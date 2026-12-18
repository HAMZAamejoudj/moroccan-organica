"use client";

import { useState, ReactNode } from "react";
import { motion, MotionProps, AnimatePresence } from "framer-motion";
import { Handshake, Heart, ArrowRight, ChevronDown } from "lucide-react";
import { StampCheckIcon } from "@/components/common/StampCheckIcon";
import Image from "next/image";
import Link from "next/link";
import CertificationSlider from "@/components/common/CertificationSlider";
import JourneyStickyGrid from "@/components/sections/JourneyStickyGrid";
import { OrganicSectionTransition } from "@/components/common/OrganicSectionTransition";
import {
    HERO_BOTANICAL_BG_STYLE,
    HERO_IMAGE_CARD_CLASS,
    SplitHeroBackdrop,
} from "@/components/common/SplitHeroBackdrop";

interface Principle {
    title: string;
    description: string;
}

interface TimelineItem {
    year: string;
    title: string;
    description: string;
}

interface Reason {
    title: string;
    description: string;
}

interface AboutPageData {
    hero: {
        title: string;
        subtitle: string;
        description: string;
        bgImage: string;
    };
    whoWeAre: {
        label: string;
        title: string;
        description: string;
        image: string;
    };
    values: {
        label: string;
        title: string;
        description: string;
        principles: Principle[];
    };
    journey: {
        label: string;
        title: string;
        timeline: TimelineItem[];
    };
    origins: {
        label: string;
        title: string;
        description: string;
    };
    cooperatives: {
        title: string;
        description: string;
        fairTitle: string;
        fairPrinciples: string[];
        paragraphs: string[];
    };
    promise: {
        label: string;
        title: string;
        reasons: Reason[];
    };
    offer: {
        label: string;
        title: string;
        description: string;
    };
    partnership: {
        label: string;
        title: string;
        description: string;
        cta: string;
        bgImage: string;
    };
    wholesale: {
        title: string;
        description: string;
    };
    globalReach?: {
        title: string;
        subtitle: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaButton: string;
        originLabel?: string;
    };
}

interface AboutClientProps {
    data: AboutPageData;
    dict: Partial<AboutPageData>;
    lang: string;
}

const QualitySealIcon = ({ className = "w-7 h-7" }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
    >
        <path
            d="M12 2l1.8 1.2 2.15-.26 1.06 1.9 2.06.7.12 2.16 1.5 1.56-.84 2.01.64 2.08-1.61 1.45-.26 2.15-2.09.57-1.2 1.81L12 18.9l-2.33.43-1.2-1.81-2.09-.57-.26-2.15-1.61-1.45.64-2.08-.84-2.01 1.5-1.56.12-2.16 2.06-.7 1.06-1.9L10.2 3.2 12 2z"
            fill="currentColor"
        />
        <path
            d="M8.5 17.5L7 22l3-1.5L11.5 22l.5-3.5M15.5 17.5L17 22l-3-1.5L12.5 22l-.5-3.5"
            fill="currentColor"
        />
        <circle cx="12" cy="10.6" r="4.3" fill="#ffffff" />
        <path
            d="M10.1 10.7l1.3 1.3 2.8-2.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const principleIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    "Quality": QualitySealIcon,
    "Ethics": Handshake,
    "Authenticity": Heart,
};

const defaultIcons = [QualitySealIcon, Handshake, Heart];

export default function AboutClient({ data, dict, lang }: AboutClientProps) {
    const [openPromise, setOpenPromise] = useState<string | null>(null);

    const fadeInUp: MotionProps = {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.6, ease: "easeOut" }
    };

    // Safely merge mock data with dictionary
    const content = {
        hero: { ...data.hero, ...dict.hero },
        whoWeAre: { ...data.whoWeAre, ...dict.whoWeAre },
        values: { ...data.values, ...dict.values },
        journey: { ...data.journey, ...dict.journey },
        origins: { ...data.origins, ...dict.origins },
        cooperatives: { ...data.cooperatives, ...dict.cooperatives },
        promise: { ...data.promise, ...dict.promise },
        offer: { ...data.offer, ...dict.offer },
        partnership: { ...data.partnership, ...dict.partnership },
        wholesale: { ...data.wholesale, ...dict.wholesale },
        globalReach: {
            title: dict.globalReach?.title ?? "From Marrakech, Morocco to the World",
            subtitle: dict.globalReach?.subtitle ?? "Direct export from our Marrakech facility with fast lead times and hassle-free customs clearance.",
            ctaTitle: dict.globalReach?.ctaTitle ?? "Partner With Marrakech's Leading Exporter",
            ctaDescription: dict.globalReach?.ctaDescription ?? "We ship certified organic Moroccan oils, clays, and skincare directly from Marrakech, Morocco to brands, spas, and distributors across Europe, the UK, the USA, and worldwide.",
            ctaButton: dict.globalReach?.ctaButton ?? "Contact Our Marrakech Team",
            originLabel: dict.globalReach?.originLabel ?? "Marrakech, Morocco",
        },
    };

    const renderWithHighlights = (text: string) => {
        const highlights = [
            "MoroccanOrganica",
            "premium Moroccan organic beauty products",
            "100% natural",
            "wholesale company",
            "Moroccan organic beauty industry",
            "Argan Oil",
            "Black Soap",
            "Rhassoul Clay",
            "Nila Powder",
            "authentic Moroccan beauty",
        ];

        const regex = new RegExp(`(${highlights.join("|")})`, "gi");
        return text.split(regex).map((part, idx) => {
            const isHighlight = highlights.some(h => h.toLowerCase() === part.toLowerCase());
            return isHighlight ? (
                <strong key={`hl-${idx}`} className="font-semibold text-foreground">
                    {part}
                </strong>
            ) : (
                <span key={`txt-${idx}`}>{part}</span>
            );
        });
    };

    const highlightPrivateLabel = (text: string) => {
        const keyword = "private label";
        return text.split(new RegExp(`(${keyword})`, "gi")).map((part, idx) => (
            part.toLowerCase() === keyword ? (
                <strong key={`pl-${idx}`} className="font-semibold text-foreground">{part}</strong>
            ) : (
                <span key={`pl-${idx}`}>{part}</span>
            )
        ));
    };

    const highlightKeywords = (text: string, keywords: string[]) => {
        let parts: Array<string | ReactNode> = [text];

        keywords.forEach((keyword, keywordIndex) => {
            const regex = new RegExp(`(${keyword})`, "gi");
            const totalOccurrences = (text.match(regex) || []).length;
            let seen = 0;

            parts = parts.flatMap((part) => {
                if (typeof part !== "string") return part;
                const segments = part.split(regex);

                return segments.map((segment, segmentIndex) => {
                    if (segment.toLowerCase() === keyword.toLowerCase()) {
                        seen += 1;
                        const isLast = seen === totalOccurrences;
                        if (isLast) {
                            return (
                                <strong
                                    key={`kw-${keywordIndex}-${segmentIndex}`}
                                    className="font-semibold text-foreground"
                                >
                                    {segment}
                                </strong>
                            );
                        }
                    }
                    return segment;
                });
            });
        });

        return parts;
    };

    return (
        <div
            className="min-h-screen overflow-x-clip"
            style={{
                background: `
                    radial-gradient(ellipse at 10% 10%, rgba(165, 196, 126, 0.28), transparent 40%),
                    radial-gradient(ellipse at 90% 30%, rgba(190, 215, 150, 0.22), transparent 40%),
                    linear-gradient(180deg, #F7F8EC 0%, #FAFBF0 50%, #EEF3DF 100%)
                `,
            }}
        >
            {/* Section A: Hero & Intro */}
            <section
                className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden"
                style={HERO_BOTANICAL_BG_STYLE}
            >
                <SplitHeroBackdrop />

                <div className="container-main relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        <motion.div
                            className="lg:col-span-6 space-y-5 text-start"
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            {content.hero.subtitle && (
                                <span className="inline-block px-4 py-1.5 rounded-full bg-[#E4EDC7]/90 border border-[#C5D9A3] text-[#153B24] font-semibold text-xs uppercase tracking-wider shadow-xs">
                                    {content.hero.subtitle}
                                </span>
                            )}
                            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold text-[#153B24] leading-tight">
                                {content.hero.title}
                            </h1>
                            <div className="w-16 h-[2px] bg-[#C59A19] rounded-full" />
                            {content.hero.description && (
                                <p className="text-base sm:text-lg text-[#2A4C35] max-w-xl leading-relaxed font-medium">
                                    {content.hero.description}
                                </p>
                            )}
                        </motion.div>

                        <motion.div
                            className="lg:col-span-6"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                        >
                            <div className={HERO_IMAGE_CARD_CLASS}>
                                <Image
                                    src={content.hero.bgImage || "/images/about/moroccanorganica-dhl-global-export-marrakech.webp"}
                                    alt={content.hero.title}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover object-center"
                                    priority
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section A2: Wholesale Statement */}
            <section className="relative bg-[#FAFBF0]/95 border-b border-[#D5DFC1]/70">
                <div className="container-main py-6 md:py-8 text-center">
                    <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-[#153B24] uppercase tracking-wide mb-3">
                        {content.wholesale.title}
                    </h2>
                    <p className="max-w-5xl mx-auto text-base md:text-xl text-[#425B47] leading-relaxed">
                        {highlightPrivateLabel(content.wholesale.description)}
                    </p>
                </div>
            </section>

            {/* Section B: Who We Are */}
            <section className="relative py-12 md:py-16 lg:py-20 bg-[#F7F8EC] overflow-x-clip">
                <img
                    src="/images/shop-botanical-top-left.webp"
                    alt=""
                    aria-hidden="true"
                    style={{ width: 'clamp(80px, 12vw, 180px)' }}
                    className="pointer-events-none select-none absolute top-2 -left-2 z-0 h-auto object-contain opacity-65"
                />
                <div className="container-main relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <motion.div {...fadeInUp}>
                            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4EDC7] border border-[#C5D9A3] text-[#2E6A41] font-semibold text-xs uppercase tracking-wider mb-3">
                                {content.whoWeAre.label}
                            </span>
                            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#153B24] mb-6">
                                {content.whoWeAre.title}
                            </h2>
                            <p className="text-body text-[#425B47] leading-relaxed text-lg">
                                {highlightKeywords(content.whoWeAre.description, ["organic cosmetics products"])}
                            </p>
                        </motion.div>

                        <motion.div
                            className="relative"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="relative overflow-hidden rounded-t-[100px] rounded-b-2xl shadow-xl border border-[#D5DFC1]">
                                <Image
                                    src={content.whoWeAre.image || "/images/about/argan-oil.webp"}
                                    alt="Moroccan organic products"
                                    width={600}
                                    height={500}
                                    className="w-full h-[400px] md:h-[500px] object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#91B66D]/30 rounded-full blur-2xl" />
                            <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#E6B84C]/20 rounded-full blur-2xl" />
                        </motion.div>
                    </div>
                </div>
            </section>

            <OrganicSectionTransition variant="A" />

            {/* Section C: Our Principles */}
            <section className="relative py-12 md:py-16 lg:py-20 bg-[#EEF3DF]/70">
                <div className="container-main relative z-10">
                    <motion.div className="text-center mb-12" {...fadeInUp}>
                        <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4EDC7] border border-[#C5D9A3] text-[#2E6A41] font-semibold text-xs uppercase tracking-wider mb-3">
                            {content.values.label}
                        </span>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#153B24] mb-4">
                            {content.values.title}
                        </h2>
                        <p className="text-body text-[#425B47] max-w-2xl mx-auto text-lg">
                            {content.values.description}
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {content.values.principles.map((principle: Principle, index: number) => {
                            const Icon = principleIcons[principle.title] || defaultIcons[index % defaultIcons.length];
                            return (
                                <motion.div
                                    key={principle.title}
                                    className="bg-[#FAFAEF]/95 rounded-2xl p-8 text-center shadow-[0_8px_24px_-10px_rgba(21,59,36,0.10)] hover:shadow-[0_14px_30px_-10px_rgba(21,59,36,0.16)] hover:-translate-y-1 hover:border-[#91B66D] transition-all duration-300 border border-[#D5DFC1]"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15, duration: 0.5 }}
                                >
                                    <div className="w-16 h-16 rounded-full bg-[#E4EDC7] border border-[#C5D9A3] flex items-center justify-center mx-auto mb-6">
                                        <Icon className="w-8 h-8 text-[#2E6A41]" />
                                    </div>
                                    <h3 className="font-serif text-2xl font-bold text-[#153B24] mb-3">
                                        {principle.title}
                                    </h3>
                                    <p className="text-[#425B47] leading-relaxed">
                                        {principle.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Section D: Our Journey — Sticky Grid Scroll Storytelling */}
            <JourneyStickyGrid
                label={content.journey.label}
                title={content.journey.title}
                timeline={content.journey.timeline}
                lang={lang}
            />



            {/* Section E2: Cooperatives & Fair Trade */}
            <section className="section-padding bg-[#F7F8EC] relative overflow-x-clip">
                <img
                    src="/images/shop-botanical-top-right.webp"
                    alt=""
                    aria-hidden="true"
                    style={{ width: 'clamp(80px, 12vw, 180px)' }}
                    className="pointer-events-none select-none absolute top-4 -right-2 z-0 h-auto object-contain opacity-65"
                />
                <div className="container-main relative z-10">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                        <motion.div className="space-y-6" {...fadeInUp}>
                            <div>
                                <h3 className="font-serif text-3xl md:text-4xl font-bold text-[#153B24] mb-4">
                                    {content.cooperatives.title}
                                </h3>
                                <p className="text-lg text-[#425B47] leading-relaxed">
                                    {content.cooperatives.description}
                                </p>
                            </div>

                            <div className="bg-[#FAFAEF]/95 border border-[#D5DFC1] rounded-2xl p-6 shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)]">
                                <h4 className="font-serif text-2xl font-semibold text-[#153B24] mb-3">
                                    {content.cooperatives.fairTitle}
                                </h4>
                                <ul className="space-y-2 text-[#425B47]">
                                    {content.cooperatives.fairPrinciples.map((item) => (
                                        <li key={item} className="flex items-start gap-3">
                                            <div className="mt-2 w-2 h-2 rounded-full bg-[#5D8A3E] shrink-0" />
                                            <span className="text-base leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>

                        <motion.div
                            className="space-y-4"
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            {content.cooperatives.paragraphs.map((paragraph, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[#FAFAEF]/95 border border-[#D5DFC1] rounded-2xl p-6 shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)] hover:border-[#91B66D] hover:shadow-md transition-all duration-300"
                                >
                                    <p className="text-base md:text-lg text-[#2A4C35] leading-relaxed space-x-0">
                                        {renderWithHighlights(paragraph)}
                                    </p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            <OrganicSectionTransition variant="B" />

            {/* Section F: Why Choose Us */}
            <section className="py-12 md:py-16 lg:py-20 bg-[#EEF3DF]/70">
                <div className="container-main">
                    <motion.div className="text-center mb-12" {...fadeInUp}>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#153B24]">
                            {content.promise.title}
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto items-start">
                        {content.promise.reasons.map((item: Reason, index: number) => {
                            const isOpen = openPromise === item.title;
                            return (
                                <motion.div
                                    key={item.title}
                                    layout
                                    className={`group rounded-2xl bg-[#FAFAEF] border transition-all duration-300 overflow-hidden cursor-pointer ${isOpen
                                        ? "border-[#5D8A3E] shadow-lg ring-1 ring-[#91B66D]/30"
                                        : "border-[#D5DFC1] hover:border-[#91B66D] hover:shadow-md"
                                        }`}
                                    onMouseEnter={() => setOpenPromise(item.title)}
                                    onMouseLeave={() => setOpenPromise(null)}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.4 }}
                                >
                                    <div className="p-6 flex items-start gap-4">
                                        <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${isOpen ? "bg-[#2E6A41] text-white" : "bg-[#E4EDC7] text-[#2E6A41] group-hover:bg-[#D5DFC1]"
                                            }`}>
                                            <StampCheckIcon className="w-6 h-6" />
                                        </div>

                                        <div className="flex-1 pt-1">
                                            <div className="flex items-center justify-between gap-4 mb-2">
                                                <h3 className={`font-serif text-lg font-bold transition-colors duration-300 ${isOpen ? "text-[#2E6A41]" : "text-[#153B24] group-hover:text-[#2E6A41]"
                                                    }`}>
                                                    {item.title}
                                                </h3>
                                                <ChevronDown
                                                    className={`w-5 h-5 text-[#5D8A3E] transition-transform duration-300 ${isOpen ? "rotate-180 text-[#2E6A41]" : ""
                                                        }`}
                                                />
                                            </div>

                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    >
                                                        <p className="text-[#425B47] leading-relaxed pt-2 pb-1 border-t border-[#E6EDD9] mt-3">
                                                            {item.description}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Section G: Our Products */}
            <section className="py-12 md:py-16 bg-[#F7F8EC]">
                <div className="container-main">
                    <motion.div className="max-w-4xl mx-auto text-center" {...fadeInUp}>
                        <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4EDC7] border border-[#C5D9A3] text-[#2E6A41] font-semibold text-xs uppercase tracking-wider mb-3">
                            {content.offer.label}
                        </span>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#153B24] mb-6">
                            {content.offer.title}
                        </h2>
                        <p className="text-body text-[#425B47] leading-relaxed text-lg">
                            {highlightKeywords(content.offer.description, [
                                "MoroccanOrganica",
                                "Argan oil",
                                "Moroccan Black soap",
                                "free from chemicals"
                            ])}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Section G2: A Global Reach */}
            <section
                className="py-16 md:py-24 text-white overflow-hidden"
                style={{ backgroundColor: "#339D35" }}
            >
                <div className="container-main">
                    <motion.div className="mb-10" {...fadeInUp}>
                        <span className="inline-block text-[#fef08a] font-semibold text-xs uppercase tracking-widest mb-2">
                            {content.globalReach.originLabel}
                        </span>
                        <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-3">
                            {content.globalReach.title}
                        </h2>
                        <p className="text-white/90 text-base md:text-lg max-w-2xl">
                            {content.globalReach.subtitle}
                        </p>
                    </motion.div>

                    <div className="grid lg:grid-cols-12 gap-6 items-end">
                        <motion.div
                            className="lg:col-span-3 space-y-4 order-2 lg:order-1"
                            {...fadeInUp}
                        >
                            <h3 className="font-serif text-2xl font-bold text-[#fef08a]">
                                {content.globalReach.ctaTitle}
                            </h3>
                            <p className="text-white/90 text-sm md:text-base leading-relaxed">
                                {content.globalReach.ctaDescription}
                            </p>
                            <div className="pt-2">
                                <Link prefetch={false}
                                    href={`/${lang}/contact`}
                                    className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#14332a] hover:bg-[#0e241d] text-white font-semibold text-sm md:text-base transition-colors shadow-lg"
                                >
                                    {content.globalReach.ctaButton}
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            className="lg:col-span-9 order-1 lg:order-2 relative lg:scale-105 lg:origin-right"
                            initial={{ opacity: 0, scale: 0.96 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <img
                                src="/images/about/global-reach-map.svg"
                                alt={content.globalReach.title}
                                className="w-full h-auto object-contain"
                                loading="lazy"
                            />

                            {/* Animated Export Routes & Red Morocco Highlight Overlay */}
                            <svg
                                viewBox="0 0 1542.98 890.93"
                                className="absolute inset-0 w-full h-full pointer-events-none"
                                aria-hidden="true"
                            >
                                {/* Full Morocco Map Image */}
                                <image
                                    href="/images/about/morocco-map.png"
                                    x="648"
                                    y="338"
                                    width="102"
                                    height="102"
                                    preserveAspectRatio="xMidYMid meet"
                                />

                                {/* Animated Export Routes & Pulsing Destination Hubs */}
                                {[
                                    { id: "route-usa", d: "M 718 366 Q 555 235 394 302", cx: 394, cy: 302, dur: 1.6 },
                                    { id: "route-caribbean", d: "M 718 366 Q 565 375 435 445", cx: 435, cy: 445, dur: 1.75 },
                                    { id: "route-south-america", d: "M 718 366 Q 585 450 515 620", cx: 515, cy: 620, dur: 1.9 },
                                    { id: "route-eu", d: "M 718 366 Q 748 295 812 271", cx: 812, cy: 271, dur: 1.4 },
                                    { id: "route-north-asia", d: "M 718 366 Q 860 220 1020 210", cx: 1020, cy: 210, dur: 1.7 },
                                    { id: "route-gulf", d: "M 718 366 Q 845 365 955 415", cx: 955, cy: 415, dur: 1.5 },
                                    { id: "route-africa", d: "M 718 366 Q 815 495 835 645", cx: 835, cy: 645, dur: 1.85 },
                                    { id: "route-asia", d: "M 718 366 Q 945 275 1170 375", cx: 1170, cy: 375, dur: 1.8 },
                                    { id: "route-australia", d: "M 718 366 Q 1085 445 1310 665", cx: 1310, cy: 665, dur: 2.1 },
                                ].map((route, idx) => (
                                    <g key={route.id}>
                                        <motion.path
                                            id={route.id}
                                            d={route.d}
                                            fill="none"
                                            stroke="#f59e0b"
                                            strokeWidth="3.5"
                                            strokeDasharray="10 10"
                                            strokeLinecap="round"
                                            animate={{ strokeDashoffset: [0, -40] }}
                                            transition={{ duration: route.dur, repeat: Infinity, ease: "linear" }}
                                        />
                                        <motion.circle
                                            cx={route.cx}
                                            cy={route.cy}
                                            r="14"
                                            fill="#f59e0b"
                                            animate={{ scale: [0.85, 1.5, 0.85], opacity: [0.45, 0.12, 0.45] }}
                                            transition={{ duration: 2.2, delay: idx * 0.18, repeat: Infinity, ease: "easeInOut" }}
                                            style={{ transformOrigin: `${route.cx}px ${route.cy}px` }}
                                        />
                                        <circle
                                            cx={route.cx}
                                            cy={route.cy}
                                            r="8.5"
                                            fill="#14332a"
                                            stroke="#FFFFFF"
                                            strokeWidth="2.5"
                                        />
                                    </g>
                                ))}

                                {/* Small Marrakech Location Pin (keeps Morocco flag & star visible) */}
                                <g transform="translate(710, 349) scale(0.7)">
                                    <path
                                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                                        fill="#14332a"
                                        stroke="#FFFFFF"
                                        strokeWidth="2"
                                    />
                                    <circle cx="12" cy="9" r="2.5" fill="#f59e0b" />
                                </g>
                            </svg>

                            {/* Marrakech, Morocco Label (positioned in ocean to keep Morocco fully visible) */}
                            <div
                                className="absolute -translate-x-full -translate-y-1/2 flex items-center gap-1.5 pointer-events-none z-10 pr-3"
                                style={{ left: "44.5%", top: "41.5%" }}
                            >
                                <span className="bg-[#C1272D] border border-white text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-lg whitespace-nowrap">
                                    {content.globalReach.originLabel}
                                </span>
                            </div>

                            {/* Asia Label */}
                            <div
                                className="absolute -translate-x-1/2 -translate-y-7 pointer-events-none"
                                style={{ left: "75.8%", top: "42%" }}
                            >
                                <span className="bg-[#14332a] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow whitespace-nowrap">
                                    ASIA
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section H: Wholesale CTA */}
            <section className="relative py-14 md:py-18 overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src={content.partnership.bgImage || "/images/about/warehouse.webp"}
                        alt="Wholesale warehouse"
                        fill
                        className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-linear-to-r from-secondary/95 via-secondary/90 to-secondary/80" />
                </div>

                <div className="container-main relative z-10">
                    <motion.div className="text-center max-w-3xl mx-auto" {...fadeInUp}>
                        <span className="inline-block text-bronze font-semibold text-sm uppercase tracking-wider mb-4">
                            {content.partnership.label}
                        </span>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                            {content.partnership.title}
                        </h2>
                        <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
                            {highlightKeywords(content.partnership.description, [
                                "wholesale prices",
                                "organic Moroccan products",
                                "authentic Moroccan beauty"
                            ])}
                        </p>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Link prefetch={false}
                                href={`/${lang}/contact`}
                                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-bronze text-white font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-bronze-dark transition-all duration-300"
                            >
                                {content.partnership.cta}
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            <CertificationSlider />
        </div>
    );
}
