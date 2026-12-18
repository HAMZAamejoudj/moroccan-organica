"use client";

import { motion, MotionProps } from "framer-motion";
import {
    Download,
    Sun,
    Droplets,
    Shield,
    ClipboardList,
    Palette,
    Cog,
    AlertTriangle,
    ArrowRight,
    Users,
    Award,
    DollarSign
} from "lucide-react";
import Image from "next/image";
import { VerifiedBadgeIcon } from "@/components/common/VerifiedBadgeIcon";
import { OrganicSectionTransition } from "@/components/common/OrganicSectionTransition";
import {
    HERO_BOTANICAL_BG_STYLE,
    HERO_IMAGE_CARD_CLASS,
    SplitHeroBackdrop,
} from "@/components/common/SplitHeroBackdrop";
import Link from "next/link";
import { getLocalizedHref } from "@/lib/utils";

interface Stat {
    value: string;
    label: string;
}

interface Feature {
    title: string;
    description: string;
}

interface ProcessStep {
    step: string;
    title: string;
    description: string;
}

interface Condition {
    category: string;
    moq: string;
    unit: string;
    note: string;
}

interface PerformanceBar {
    label: string;
    value: number;
    color: string;
}

interface PrivateLabelData {
    hero: {
        label: string;
        title: string;
        description: string;
        cta: string;
        bgImage: string;
    };
    performanceSnapshot?: {
        label: string;
        title: string;
        bars: PerformanceBar[];
    };
    stats: Stat[];
    intro: {
        label: string;
        title: string;
        description1: string;
        description2: string;
        images: string[];
    };
    expertise: {
        label: string;
        title: string;
        features: Feature[];
        sideImages: string[];
    };
    advantages: {
        title: string;
        list: string[];
        mainImage: string;
    };
    process: {
        label: string;
        title: string;
        steps: ProcessStep[];
    };
    terms: {
        label: string;
        title: string;
        conditions: Condition[];
        sideImages: string[];
    };
    compliance: {
        title: string;
        description: string;
    };
    labelDesign?: {
        label: string;
        title: string;
        description: string;
        highlights: string[];
    };
    cta: {
        title: string;
        description: string;
        buttonText: string;
    };
}

interface PrivateLabelClientProps {
    data: PrivateLabelData;
    dict: Partial<PrivateLabelData>;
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

const statIcons = [Users, Award, DollarSign];
const featureIcons = [QualitySealIcon, Sun, Droplets, Shield];
const processIcons = [ClipboardList, Palette, Cog];

export default function PrivateLabelClient({ data, dict, lang }: PrivateLabelClientProps) {
    const fadeInUp: MotionProps = {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.6, ease: "easeOut" }
    };

    // Merge mock data with dictionary
    const performanceBars = (data.performanceSnapshot?.bars ?? []).map((bar, i) => ({
        ...bar,
        ...(dict.performanceSnapshot?.bars?.[i] || {})
    }));
    const content = {
        hero: { ...data.hero, ...dict.hero },
        performanceSnapshot: {
            label: dict.performanceSnapshot?.label ?? data.performanceSnapshot?.label ?? "Performance Snapshot",
            title: dict.performanceSnapshot?.title ?? data.performanceSnapshot?.title ?? "What Our Partners Value",
            bars: performanceBars
        },
        stats: data.stats.map((s, i) => ({ ...s, ...(dict.stats?.[i] || {}) })),
        intro: { ...data.intro, ...dict.intro },
        expertise: {
            ...data.expertise,
            ...dict.expertise,
            features: data.expertise.features.map((f, i) => ({ ...f, ...(dict.expertise?.features?.[i] || {}) }))
        },
        advantages: {
            ...data.advantages,
            ...dict.advantages,
            list: dict.advantages?.list || data.advantages.list
        },
        process: {
            ...data.process,
            ...dict.process,
            steps: data.process.steps.map((s, i) => ({ ...s, ...(dict.process?.steps?.[i] || {}) }))
        },
        terms: {
            ...data.terms,
            ...dict.terms,
            conditions: data.terms.conditions.map((c, i) => ({ ...c, ...(dict.terms?.conditions?.[i] || {}) }))
        },
        compliance: { ...data.compliance, ...dict.compliance },
        labelDesign: {
            label: dict.labelDesign?.label ?? data.labelDesign?.label ?? "Label Design & Compliance",
            title: dict.labelDesign?.title ?? data.labelDesign?.title ?? "Custom Commercial Labels Meeting EU & US Standards",
            description: dict.labelDesign?.description ?? data.labelDesign?.description ?? "",
            highlights: dict.labelDesign?.highlights ?? data.labelDesign?.highlights ?? []
        },
        cta: { ...data.cta, ...dict.cta },
    };

    return (
        <div
            className="min-h-screen overflow-x-clip"
            style={{
                background: `
                    radial-gradient(ellipse at 10% 8%, rgba(165, 196, 126, 0.25), transparent 40%),
                    radial-gradient(ellipse at 90% 25%, rgba(190, 215, 150, 0.20), transparent 40%),
                    linear-gradient(180deg, #F7F8EC 0%, #FAFBF0 50%, #EEF3DF 100%)
                `,
            }}
        >
            {/* Section A: Hero */}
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
                            <span className="inline-block px-4 py-1.5 rounded-full bg-[#E4EDC7]/90 border border-[#C5D9A3] text-[#153B24] font-semibold text-xs uppercase tracking-wider shadow-xs">
                                {content.hero.label}
                            </span>
                            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold text-[#153B24] leading-tight">
                                {content.hero.title}
                            </h1>
                            <div className="w-16 h-[2px] bg-[#C59A19] rounded-full" />
                            <p className="text-base sm:text-lg text-[#2A4C35] max-w-xl leading-relaxed font-medium">
                                {content.hero.description}
                            </p>
                            <div className="pt-1">
                                <button
                                    className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#E6B84C] to-[#D4A032] hover:brightness-105 text-[#153B24] font-bold text-base sm:text-lg rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                                >
                                    <Download className="mr-2 w-5 h-5" />
                                    {content.hero.cta}
                                </button>
                            </div>
                        </motion.div>

                        <motion.div
                            className="lg:col-span-6"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                        >
                            <div className={HERO_IMAGE_CARD_CLASS}>
                                <Image
                                    src={content.hero.bgImage}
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

            {/* Section B: Stats Bar */}
            <section className="py-12 bg-[#153B24] border-y border-[#2E6A41]/40">
                <div className="container-main">
                    <div className="grid md:grid-cols-3 gap-8">
                        {content.stats.map((stat, index) => {
                            const Icon = statIcons[index % statIcons.length];
                            return (
                                <motion.div
                                    key={stat.label}
                                    className="text-center"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                >
                                    <div className="flex items-center justify-center gap-3 mb-2">
                                        <Icon className="w-6 h-6 text-[#E6B84C]" />
                                        <span className="text-4xl md:text-5xl font-serif font-bold text-white">{stat.value}</span>
                                    </div>
                                    <p className="text-[#DCE8C5] font-medium">{stat.label}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Product Intro with Images */}
            <section className="relative py-12 md:py-16 bg-[#F7F8EC] overflow-x-clip">
                <img
                    src="/images/shop-botanical-top-left.webp"
                    alt=""
                    aria-hidden="true"
                    style={{ width: 'clamp(80px, 12vw, 180px)' }}
                    className="pointer-events-none select-none absolute top-2 -left-2 z-0 h-auto object-contain opacity-65"
                />
                <div className="container-main relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Text Content */}
                        <motion.div className="text-center max-w-3xl mx-auto" {...fadeInUp}>
                            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4EDC7] border border-[#C5D9A3] text-[#2E6A41] font-semibold text-xs uppercase tracking-wider mb-3">
                                {content.intro.label}
                            </span>
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#153B24] mb-6">
                                {content.intro.title}
                            </h2>
                            <p className="text-[#425B47] leading-relaxed mb-6 text-lg">
                                {content.intro.description1}
                            </p>
                            <p className="text-[#425B47] leading-relaxed text-lg">
                                {content.intro.description2}
                            </p>
                        </motion.div>

                        {/* Product Image */}
                        <motion.div
                            className="relative h-[360px] rounded-2xl overflow-hidden shadow-xl border border-[#D5DFC1]"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <Image src={content.intro.images[0]} alt="Private Label Products" fill className="object-cover" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section C2: Product Gallery */}
            <section className="py-12 md:py-16 bg-[#F7F8EC]">
                <div className="container-main">
                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                        {content.expertise.sideImages.map((image, idx) => (
                            <motion.div
                                key={image + idx}
                                className="relative rounded-2xl overflow-hidden shadow-[0_8px_24px_-10px_rgba(21,59,36,0.12)] border border-[#D5DFC1] bg-[#FAFAEF] break-inside-avoid"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05, duration: 0.45 }}
                            >
                                <div className="relative w-full" style={{ height: idx % 2 === 0 ? "280px" : "360px" }}>
                                    <Image src={image} alt="Private label gallery" fill className="object-cover" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <OrganicSectionTransition variant="A" />

            {/* Section C2.5: Performance Bars */}
            <section className="py-10 md:py-14 bg-[#EEF3DF]/70">
                <div className="container-main max-w-5xl">
                    <motion.div className="text-center mb-6 md:mb-8" {...fadeInUp}>
                        <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4EDC7] border border-[#C5D9A3] text-[#2E6A41] font-semibold text-xs uppercase tracking-wider mb-2">
                            {content.performanceSnapshot.label}
                        </span>
                        <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#153B24]">
                            {content.performanceSnapshot.title}
                        </h3>
                    </motion.div>
                    <div className="space-y-4">
                        {(content.performanceSnapshot.bars ?? []).map((bar) => (
                            <div key={bar.label} className="bg-[#FAFAEF] rounded-xl border border-[#D5DFC1] shadow-xs p-3 md:p-4">
                                <div className="flex items-center justify-between text-xs md:text-sm font-semibold text-[#425B47] mb-2 uppercase tracking-wide">
                                    <span>{bar.label}</span>
                                    <span className="text-[#153B24]">{bar.value}%</span>
                                </div>
                                <div className="h-4 md:h-5 w-full rounded-full bg-[#E4EDC7] overflow-hidden">
                                    <div
                                        className={`${bar.color} h-full rounded-full transition-all duration-700`}
                                        style={{ width: `${bar.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section C: Why Choose Us */}
            <section className="py-12 md:py-16 bg-[#EEF3DF]/50">
                <div className="container-main">
                    <motion.div className="mb-10 text-center" {...fadeInUp}>
                        <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4EDC7] border border-[#C5D9A3] text-[#2E6A41] font-semibold text-xs uppercase tracking-wider mb-3">
                            {content.expertise.label}
                        </span>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#153B24] mb-4">
                            {content.expertise.title}
                        </h2>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 gap-8">
                        {content.expertise.features.map((feature, index) => {
                            const Icon = featureIcons[index % featureIcons.length];
                            return (
                                <motion.div
                                    key={feature.title}
                                    className="bg-[#FAFAEF]/95 rounded-2xl p-8 shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)] hover:border-[#91B66D] hover:shadow-lg transition-all duration-300 border border-[#D5DFC1]"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                >
                                    <div className="w-14 h-14 rounded-full bg-[#E4EDC7] border border-[#C5D9A3] flex items-center justify-center mb-5">
                                        <Icon className="w-7 h-7 text-[#2E6A41]" />
                                    </div>
                                    <h3 className="font-serif text-xl font-bold text-[#153B24] mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-[#425B47] text-base leading-relaxed">
                                        {feature.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Advantages Checklist with Image */}
            <section className="py-12 md:py-16 bg-[#F7F8EC]">
                <div className="container-main">
                    <motion.div className="text-center mb-10" {...fadeInUp}>
                        <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#153B24]">
                            {content.advantages.title}
                        </h3>
                    </motion.div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Image Side */}
                        <motion.div
                            className="relative lg:order-1"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl border border-[#D5DFC1]">
                                <Image
                                    src={content.advantages.mainImage}
                                    alt="Private Label Products"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Floating badge */}
                            <div className="absolute -bottom-6 -right-6 bg-[#153B24] border border-[#5D8A3E]/50 text-white rounded-2xl p-6 shadow-xl">
                                <p className="text-3xl font-serif font-bold text-[#E6B84C]">100%</p>
                                <p className="text-sm font-medium text-[#DCE8C5]">Organic</p>
                            </div>
                        </motion.div>

                        {/* Checklist Side */}
                        <motion.div className="lg:order-2" {...fadeInUp}>
                            <div className="grid sm:grid-cols-2 gap-5 md:gap-6">
                                {content.advantages.list.map((advantage, index) => (
                                    <motion.div
                                        key={advantage}
                                        className="flex items-center gap-4 bg-[#FAFAEF] rounded-xl p-5 md:p-6 border border-[#D5DFC1] h-full shadow-xs hover:border-[#91B66D] transition-colors"
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05, duration: 0.4 }}
                                    >
                                        <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 bg-[#E4EDC7] text-[#2E6A41]">
                                            <VerifiedBadgeIcon className="w-6 h-6" />
                                        </div>
                                        <span className="text-[#153B24] text-base md:text-lg font-medium leading-snug">{advantage}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <OrganicSectionTransition variant="B" />

            {/* Section D: How It Works */}
            <section className="py-12 md:py-16 bg-[#EEF3DF]/70">
                <div className="container-main">
                    <motion.div className="text-center mb-16" {...fadeInUp}>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#153B24]">
                            {content.process.title}
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Connection Line */}
                        <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-linear-to-r from-transparent via-[#5D8A3E]/30 to-transparent" />

                        {content.process.steps.map((step, index) => {
                            const Icon = processIcons[index % processIcons.length];
                            return (
                                <motion.div
                                    key={step.title}
                                    className="relative text-center bg-[#FAFAEF]/90 rounded-2xl p-8 border border-[#D5DFC1] shadow-xs"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15, duration: 0.5 }}
                                >
                                    <div className="relative z-10 w-20 h-20 rounded-full bg-[#2E6A41] flex items-center justify-center mx-auto mb-6 shadow-lg">
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="font-serif text-2xl font-bold text-[#153B24] mt-2 mb-3">
                                        {step.title}
                                    </h3>
                                    <p className="text-[#425B47] leading-relaxed">
                                        {step.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Section E: Conditions & MOQs */}
            <section className="py-12 md:py-16 bg-[#F7F8EC]">
                <div className="container-main">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div className="text-center" {...fadeInUp}>
                            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4EDC7] border border-[#C5D9A3] text-[#2E6A41] font-semibold text-xs uppercase tracking-wider mb-3">
                                {content.terms.label}
                            </span>
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#153B24] mb-6">
                                {content.terms.title}
                            </h2>

                            <div className="bg-[#FAFAEF] rounded-2xl border border-[#D5DFC1] overflow-hidden shadow-sm mx-auto">
                                <div className="grid grid-cols-3 bg-[#153B24] text-white p-4 font-semibold text-sm">
                                    <span>Category</span>
                                    <span className="text-center">MOQ</span>
                                    <span className="text-right">Details</span>
                                </div>
                                {content.terms.conditions.map((condition, index) => (
                                    <div
                                        key={condition.category}
                                        className={`grid grid-cols-3 p-4 items-center ${index % 2 === 0 ? 'bg-[#EEF3DF]/60' : 'bg-[#FAFAEF]'}`}
                                    >
                                        <span className="font-medium text-[#153B24] text-sm text-left">{condition.category}</span>
                                        <span className="text-center">
                                            <span className="text-xl font-serif font-bold text-[#2E6A41]">{condition.moq}</span>
                                            {condition.unit && <span className="text-[#425B47] text-xs ml-1">{condition.unit}</span>}
                                        </span>
                                        <span className="text-right text-xs text-[#425B47]">{condition.note}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Side Images */}
                        <motion.div
                            className="grid grid-cols-2 gap-5"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="relative h-56 col-span-2 rounded-2xl overflow-hidden shadow-lg border border-[#D5DFC1]">
                                <Image src={content.terms.sideImages[0]} alt="Terms" fill className="object-cover" />
                            </div>
                            <div className="relative h-40 rounded-2xl overflow-hidden shadow-lg border border-[#D5DFC1]">
                                <Image src={content.terms.sideImages[1]} alt="Terms" fill className="object-cover" />
                            </div>
                            <div className="relative h-40 rounded-2xl overflow-hidden shadow-lg border border-[#D5DFC1]">
                                <Image src={content.terms.sideImages[2]} alt="Terms" fill className="object-cover" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section E2: Label Design & EU/US Compliance */}
            {content.labelDesign.description && (
                <section className="py-12 md:py-16 bg-[#EEF3DF]/60">
                    <div className="container-main">
                        <motion.div
                            className="max-w-4xl mx-auto bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-8 md:p-10 shadow-sm"
                            {...fadeInUp}
                        >
                            <div className="flex flex-col md:flex-row gap-6 items-start">
                                <div className="shrink-0 w-14 h-14 rounded-2xl bg-[#E4EDC7] text-[#2E6A41] flex items-center justify-center">
                                    <Palette className="w-7 h-7" />
                                </div>
                                <div className="flex-1">
                                    <span className="inline-block text-[#2E6A41] font-semibold text-xs uppercase tracking-wider mb-2">
                                        {content.labelDesign.label}
                                    </span>
                                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#153B24] mb-4">
                                        {content.labelDesign.title}
                                    </h2>
                                    <p className="text-[#425B47] leading-relaxed text-base md:text-lg mb-6">
                                        {content.labelDesign.description}
                                    </p>
                                    {content.labelDesign.highlights.length > 0 && (
                                        <div className="grid sm:grid-cols-3 gap-3">
                                            {content.labelDesign.highlights.map((item) => (
                                                <div
                                                    key={item}
                                                    className="flex items-center gap-2.5 bg-[#F7F8EC] border border-[#D5DFC1] rounded-xl px-4 py-3"
                                                >
                                                    <VerifiedBadgeIcon className="w-4 h-4 shrink-0" />
                                                    <span className="text-sm font-medium text-[#153B24]">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Section F: Compliance Alert */}
            <section className="py-12 bg-[#F7F8EC]">
                <div className="container-main">
                    <motion.div
                        className="max-w-3xl mx-auto bg-amber-50/90 border border-amber-200 rounded-2xl p-6 md:p-8"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex gap-4">
                            <div className="shrink-0">
                                <AlertTriangle className="w-8 h-8 text-amber-600" />
                            </div>
                            <div>
                                <h3 className="font-serif text-xl font-bold text-amber-800 mb-2">
                                    {content.compliance.title}
                                </h3>
                                <p className="text-amber-700 leading-relaxed">
                                    {content.compliance.description}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Section G: Final CTA */}
            <section className="bg-[#F7F8EC] pt-6 pb-20 md:pt-8 md:pb-24">
                <div className="container-main">
                    <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-[#DDB64D]/60 shadow-[0_20px_50px_-15px_rgba(21,59,36,0.35)]">
                        <div className="absolute inset-0">
                            <Image
                                src={content.hero.bgImage}
                                alt="Manufacturing"
                                fill
                                className="object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-[#153B24]/92 via-[#153B24]/82 to-[#1D4E31]/75" />
                        </div>

                        <div className="relative z-10 px-6 py-14 sm:px-10 md:px-14 md:py-16">
                            <motion.div className="text-center max-w-3xl mx-auto" {...fadeInUp}>
                                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5">
                                    {content.cta.title}
                                </h2>
                                <div className="w-16 h-[2px] bg-[#E6B84C] rounded-full mx-auto mb-6" />
                                <p className="text-lg md:text-xl text-white/90 mb-9 leading-relaxed">
                                    {content.cta.description}
                                </p>
                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Link prefetch={false}
                                        href={getLocalizedHref('/contact', lang)}
                                        className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#E6B84C] to-[#D4A032] text-[#153B24] font-bold text-lg shadow-lg hover:shadow-xl hover:brightness-105 transition-all duration-300"
                                    >
                                        {content.cta.buttonText}
                                        <ArrowRight className="w-5 h-5" />
                                    </Link>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
