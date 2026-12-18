"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Leaf } from "lucide-react";
import { getLocalizedHref } from "@/lib/utils";
import { ScrollBotanicalDecoration } from "@/components/common/ScrollBotanicalDecoration";
import { OrganicSectionTransition } from "@/components/common/OrganicSectionTransition";

interface ScrubItem {
    name: string;
    desc: string;
    color: string;
}

interface ScrubsShowcaseData {
    badge?: string;
    title: string;
    highlight: string;
    description1: string;
    description2?: string;
    items: ScrubItem[];
    imageBadge?: string;
    cta: string;
}

interface PrivateLabelData {
    badge: string;
    discoverTitle: string;
    discoverHighlight: string;
    discoverSuffix?: string;
    discoverText1: string;
    discoverText2: string;
    discoverText3: string;
    brandTitle: string;
    brandHighlight: string;
    brandText1: string;
    brandText2: string;
    brandText3: string;
    countriesServed: string;
    globalExport: string;
    scrubsShowcase?: ScrubsShowcaseData;
}

interface PrivateLabelSectionProps {
    data?: PrivateLabelData;
    lang?: string;
}

function BotanicalDivider({ className = "" }: { className?: string }) {
    return (
        <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
            <span className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#739653]/65" />
            <Leaf className="h-4 w-4 text-[#398B16]" />
            <span className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#739653]/65" />
        </div>
    );
}

const PrivateLabelSection = ({ data, lang = "en" }: PrivateLabelSectionProps) => {
    const discoverRef = useRef<HTMLDivElement>(null);
    const scrubsRef = useRef<HTMLDivElement>(null);

    if (!data) return null;
    const isRTL = lang === "ar";

    return (
        <section
            dir={isRTL ? "rtl" : "ltr"}
            className="organic-home-section relative isolate overflow-x-clip pt-16 pb-12 md:pt-20 md:pb-16 bg-transparent"
        >
            {/* Reversible Scroll-Driven Botanical Decorations */}
            <ScrollBotanicalDecoration
                sectionRef={discoverRef}
                src="/images/shop-botanical-top-right.webp"
                side="left"
                positionClass="top-8 md:top-12"
                widthClamp="clamp(95px, 14vw, 230px)"
                flipX={true}
                offset={["start 95%", "start 30%"]}
            />
            <ScrollBotanicalDecoration
                sectionRef={scrubsRef}
                src="/images/shop-botanical-bottom-right.webp"
                side="right"
                positionClass="bottom-6 md:bottom-10"
                widthClamp="clamp(90px, 14vw, 220px)"
                offset={["end 98%", "end 48%"]}
            />

            <div className="organic-section-content container-main relative z-[2] max-w-[1340px]">
                {/* Section 1: Discover Our Private Labelling Service */}
                <div ref={discoverRef} className="relative py-4 mb-6 md:mb-8">

                    <div className="relative z-10 text-center max-w-[920px] mx-auto">
                        <h2 className="heading-section text-[#153B24] text-3xl sm:text-4xl md:text-5xl lg:text-[52px] mb-4 leading-tight">
                            {data.discoverTitle}{" "}
                            <span className="text-[#398B16]">{data.discoverHighlight}</span>{" "}
                            {data.discoverSuffix}
                        </h2>
                        <BotanicalDivider className="mb-7" />

                        <div className="mx-auto space-y-4 text-base sm:text-lg leading-relaxed text-[#2A4C35]">
                            <p dangerouslySetInnerHTML={{ __html: data.discoverText1 }} />
                            {data.discoverText2 && (
                                <p dangerouslySetInnerHTML={{ __html: data.discoverText2 }} />
                            )}
                            {data.discoverText3 && (
                                <p dangerouslySetInnerHTML={{ __html: data.discoverText3 }} />
                            )}
                        </div>
                    </div>
                </div>

                {/* Transition A — Private Labelling to Custom Branding */}
                <OrganicSectionTransition variant="A" />

                {/* Section 2: Add Your Own Brand To Your Product */}
                <div className="mb-16 md:mb-24">
                    <div className="text-center mb-10 md:mb-12">
                        <h2 className="heading-section uppercase text-[#153B24] text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight mb-4">
                            {data.brandTitle}{" "}
                            <span className="text-[#398B16]">{data.brandHighlight}</span>
                        </h2>
                        <BotanicalDivider />
                    </div>

                    <div className="grid md:grid-cols-12 gap-10 lg:gap-14 items-start">
                        {/* Left Column: Framed Product Photograph + Export Info Card */}
                        <div className="md:col-span-5 relative w-full max-w-md mx-auto md:mx-0 flex flex-col gap-4">
                            <div className="relative">
                                <div
                                    aria-hidden="true"
                                    className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl bg-[#C5D9A3]/55 -z-10"
                                />
                                <div className="relative w-full rounded-2xl overflow-hidden border-2 border-[#FAFBF0] shadow-[0_14px_32px_-10px_rgba(21,59,36,0.18)] aspect-square bg-[#FAFBF0]">
                                    <Image
                                        src="/images/private-label-argan.webp"
                                        alt={data.discoverHighlight}
                                        title={data.brandTitle}
                                        width={720}
                                        height={720}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Export Information Panel */}
                            <div className="p-4 bg-[#FAFBF0] rounded-2xl shadow-[0_6px_20px_-8px_rgba(21,59,36,0.1)] border border-[#D5DFC1] flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-xs"
                                        style={{
                                            background: "linear-gradient(135deg, #F2D78B 0%, #DDB64D 100%)",
                                        }}
                                    >
                                        <span className="text-xl font-serif font-bold text-[#153B24]">50+</span>
                                    </div>
                                    <div className="text-start min-w-0">
                                        <p className="text-xs sm:text-sm text-[#425B47] font-medium">
                                            {data.countriesServed}
                                        </p>
                                        <p className="font-semibold text-sm sm:text-base text-[#153B24]">
                                            {data.globalExport}
                                        </p>
                                    </div>
                                </div>
                                <Globe className="w-6 h-6 text-[#398B16]/80 shrink-0" aria-hidden="true" />
                            </div>
                        </div>

                        {/* Right Column: Complete Private Label Content */}
                        <div className="md:col-span-7 flex flex-col justify-start text-start">
                            <div className="space-y-4 text-sm sm:text-base text-[#2A4C35] leading-relaxed">
                                <p dangerouslySetInnerHTML={{ __html: data.brandText1 }} />
                                {data.brandText2 && (
                                    <p dangerouslySetInnerHTML={{ __html: data.brandText2 }} />
                                )}
                                {data.brandText3 && (
                                    <p dangerouslySetInnerHTML={{ __html: data.brandText3 }} />
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Transition B — Custom Branding to Exfoliating Scrubs */}
                {data.scrubsShowcase && <OrganicSectionTransition variant="B" />}

                {/* Section 3: Artisanal Moroccan Exfoliating Scrubs */}
                {data.scrubsShowcase && (
                    <div ref={scrubsRef} className="relative py-4">
                        <div className="relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                            {/* Left Column: Heading, Paragraphs, 4 Benefit Cards, CTA */}
                            <div className="lg:col-span-7 order-2 lg:order-1 space-y-5 text-start">
                                <div>
                                    <h3 className="heading-section text-[#153B24] text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight mb-3">
                                        {data.scrubsShowcase.title}{" "}
                                        <span className="text-[#398B16]">{data.scrubsShowcase.highlight}</span>
                                    </h3>
                                    <div className="flex items-center gap-3" aria-hidden="true">
                                        <span className="h-px w-12 bg-[#739653]/65" />
                                        <Leaf className="h-4 w-4 text-[#398B16]" />
                                        <span className="h-px w-12 bg-[#739653]/65" />
                                    </div>
                                </div>

                                <div className="space-y-3.5 text-[#2A4C35] leading-relaxed text-sm sm:text-base">
                                    <p>{data.scrubsShowcase.description1}</p>
                                    {data.scrubsShowcase.description2 && (
                                        <p>{data.scrubsShowcase.description2}</p>
                                    )}
                                </div>

                                {/* 4 Signature Scrub Benefit Cards (2x2 Grid) */}
                                <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
                                    {data.scrubsShowcase.items.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="group p-4 rounded-xl bg-[#FAFBF0] border border-[#D5DFC1] shadow-[0_4px_14px_-6px_rgba(21,59,36,0.08)] hover:-translate-y-0.5 hover:border-[#91B66D] hover:shadow-md transition-all duration-300"
                                        >
                                            <div className="flex items-center gap-2.5 mb-1.5">
                                                <span
                                                    className="w-3 h-3 rounded-full shrink-0 ring-2 ring-black/5"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                                <h4 className="font-serif font-bold text-[#153B24] text-sm sm:text-base group-hover:text-[#398B16] transition-colors">
                                                    {item.name}
                                                </h4>
                                            </div>
                                            <p className="text-xs sm:text-sm text-[#425B47] leading-relaxed ps-5.5">
                                                {item.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-2">
                                    <Link prefetch={false}
                                        href={getLocalizedHref("/shop", lang)}
                                        className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#398B16] hover:bg-[#2F7512] text-white font-semibold text-sm sm:text-base shadow-sm transition-all"
                                    >
                                        <span>{data.scrubsShowcase.cta}</span>
                                        <ArrowRight
                                            className={`w-4 h-4 transition-transform duration-300 ${
                                                isRTL
                                                    ? "rotate-180 group-hover:-translate-x-1"
                                                    : "group-hover:translate-x-1"
                                            }`}
                                        />
                                    </Link>
                                </div>
                            </div>

                            {/* Right Column: Original Exfoliating Scrubs Composition */}
                            <div className="lg:col-span-5 order-1 lg:order-2 relative w-full max-w-md mx-auto">
                                <Image
                                    src="/images/moroccan-botanical-scrubs.webp"
                                    alt={`${data.scrubsShowcase.title} ${data.scrubsShowcase.highlight} - Nila, Ghassoul, Prickly Pear, Aker Fassi`}
                                    width={680}
                                    height={816}
                                    sizes="(max-width: 768px) 100vw, 440px"
                                    className="w-full h-auto object-contain"
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default PrivateLabelSection;
