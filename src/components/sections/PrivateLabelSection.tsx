import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocalizedHref } from "@/lib/utils";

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

const PrivateLabelSection = ({ data, lang = "en" }: PrivateLabelSectionProps) => {
    if (!data) return null;
    const isRTL = lang === "ar";

    return (
        <section className="bg-muted/20 pt-0 md:pt-4 lg:pt-6 pb-10 md:pb-14 lg:pb-16 overflow-x-clip">
            <div className="container-main">
                {/* Top Section: Discover Services */}
                <div className="text-center max-w-5xl mx-auto mb-14 animate-fade-in-up">
                    <h2 className="heading-section text-foreground text-4xl md:text-5xl lg:text-6xl mb-8">
                        {data.discoverTitle} <span className="text-primary">{data.discoverHighlight}</span> {data.discoverSuffix}
                    </h2>
                    <div className="mx-auto space-y-4 text-lg md:text-xl leading-8 text-muted-foreground/90">
                        <p dangerouslySetInnerHTML={{ __html: data.discoverText1 }} />
                        {data.discoverText2 && (
                            <p dangerouslySetInnerHTML={{ __html: data.discoverText2 }} />
                        )}
                        {data.discoverText3 && (
                            <p dangerouslySetInnerHTML={{ __html: data.discoverText3 }} />
                        )}
                    </div>
                </div>

                {/* Middle Section: Add Your Own Brand */}
                <div className="text-center mb-10">
                    <h2 className="heading-section uppercase text-foreground text-3xl md:text-4xl lg:text-[40px] leading-tight">
                        {data.brandTitle} <span className="text-primary">{data.brandHighlight}</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-start">
                    {/* Image Side */}
                    <div className="relative animate-fade-in-left lg:order-1 w-full max-w-xl mx-auto md:mx-0 md:justify-self-start flex flex-col gap-4">
                        <div className="relative w-full rounded-2xl overflow-hidden shadow-card aspect-square">
                            <Image
                                src="/images/private-label-argan.webp"
                                alt={data.discoverHighlight}
                                title={data.brandTitle}
                                width={720}
                                height={720}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="p-4 bg-card/95 backdrop-blur-sm rounded-xl shadow-lg border border-muted flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                                <span className="text-2xl font-serif font-bold text-accent-foreground">50+</span>
                            </div>
                            <div className="text-start">
                                <p className="text-sm text-muted-foreground">{data.countriesServed}</p>
                                <p className="font-semibold text-foreground">{data.globalExport}</p>
                            </div>
                        </div>
                        {/* Decorative Background */}
                        <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full rounded-2xl bg-primary/10" />
                    </div>

                    {/* Content Side */}
                    <div className="animate-fade-in-right lg:order-2 flex flex-col justify-start gap-4 lg:ps-6 xl:ps-10 max-w-2xl mx-auto md:mx-0 text-start">
                        <div className="space-y-4 text-muted-foreground/90 leading-7 md:leading-8 max-w-3xl">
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

                {/* Bottom Showcase: Artisanal Moroccan Botanical Scrubs */}
                {data.scrubsShowcase && (
                    <div className="mt-16 md:mt-24">
                        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                            {/* Description & Botanical Breakdown */}
                            <div className="lg:col-span-7 order-2 lg:order-1 space-y-6 text-start">
                                <h3 className="heading-section text-foreground text-3xl md:text-4xl lg:text-[40px] leading-tight">
                                    {data.scrubsShowcase.title}{" "}
                                    <span className="text-primary">{data.scrubsShowcase.highlight}</span>
                                </h3>

                                <div className="space-y-4 text-muted-foreground/95 leading-7 md:leading-8 text-base md:text-lg">
                                    <p>{data.scrubsShowcase.description1}</p>
                                    {data.scrubsShowcase.description2 && (
                                        <p>{data.scrubsShowcase.description2}</p>
                                    )}
                                </div>

                                {/* 4 Signature Scrubs Grid */}
                                <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                                    {data.scrubsShowcase.items.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="group p-4 rounded-xl bg-card/90 border border-border/80 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-300"
                                        >
                                            <div className="flex items-center gap-2.5 mb-1.5">
                                                <span
                                                    className="w-3 h-3 rounded-full shrink-0 ring-4 ring-black/5"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                                <h4 className="font-serif font-bold text-foreground text-base group-hover:text-primary transition-colors">
                                                    {item.name}
                                                </h4>
                                            </div>
                                            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed ps-5.5">
                                                {item.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-2">
                                    <Link
                                        href={getLocalizedHref("/shop", lang)}
                                        className="btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm md:text-base"
                                    >
                                        <span>{data.scrubsShowcase.cta}</span>
                                        <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isRTL ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} />
                                    </Link>
                                </div>
                            </div>

                            {/* Transparent Botanical Scrubs Image */}
                            <div className="lg:col-span-5 order-1 lg:order-2 relative w-full max-w-md mx-auto">
                                <Image
                                    src="/images/moroccan-botanical-scrubs.webp"
                                    alt={`${data.scrubsShowcase.title} ${data.scrubsShowcase.highlight} - Nila, Ghassoul, Prickly Pear, Aker Fassi`}
                                    width={680}
                                    height={816}
                                    sizes="(max-width: 768px) 100vw, 440px"
                                    className="w-full h-auto object-contain hover:scale-[1.02] transition-transform duration-700"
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
