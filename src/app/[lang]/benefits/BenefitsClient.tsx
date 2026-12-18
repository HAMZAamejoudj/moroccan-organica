'use client';

import { useState, useMemo } from "react";
import { benefitsData } from "@/data/benefits";
import { BenefitsCard } from "@/components/benefits/BenefitsCard";
import { BlogHero } from "@/components/blog/BlogHero";

interface BenefitsClientProps {
    lang: string;
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    readMoreLabel: string;
}

export function BenefitsClient({ lang, heroTitle, heroSubtitle, searchPlaceholder, readMoreLabel }: BenefitsClientProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const isArabic = lang === "ar";

    const filteredBenefits = useMemo(() => {
        const query = searchQuery.toLowerCase();
        return benefitsData.filter((post) => {
            const baseTitle = post.title.toLowerCase();
            const arTitle = post.title_ar?.toLowerCase() || "";
            const frTitle = post.title_fr?.toLowerCase() || "";
            const matchesTitle =
                baseTitle.includes(query) ||
                arTitle.includes(query) ||
                frTitle.includes(query);

            const baseExcerpt = post.excerpt.toLowerCase();
            const arExcerpt = post.excerpt_ar?.toLowerCase() || "";
            const matchesExcerpt =
                baseExcerpt.includes(query) ||
                arExcerpt.includes(query);
            return matchesTitle || matchesExcerpt;
        });
    }, [searchQuery]);

    return (
        <main
            className="relative isolate min-h-screen overflow-x-clip"
            style={{
                background: `
                    radial-gradient(ellipse at 10% 4%, rgba(165, 196, 126, 0.50), transparent 36%),
                    radial-gradient(ellipse at 92% 10%, rgba(190, 215, 150, 0.42), transparent 36%),
                    radial-gradient(ellipse at 50% 30%, #F8F9EC 0%, transparent 65%),
                    linear-gradient(180deg, #E7EED0 0%, #F7F8EC 35%, #F5F7E9 75%, #DCE8C5 100%)
                `,
            }}
        >
            {/* Organic Wave Silhouettes */}
            <svg
                aria-hidden="true"
                viewBox="0 0 1440 260"
                preserveAspectRatio="none"
                className="pointer-events-none select-none absolute top-0 left-0 w-full h-44 sm:h-56 z-0 opacity-75"
            >
                <path
                    d="M0,130 C320,220 680,30 1060,130 C1240,180 1360,155 1440,120 L1440,0 L0,0 Z"
                    fill="rgba(197, 217, 163, 0.38)"
                />
                <path
                    d="M0,175 C420,90 880,225 1440,120 L1440,0 L0,0 Z"
                    fill="rgba(228, 237, 199, 0.45)"
                />
            </svg>

            {/* Botanical Corner Layers */}
            <img
                src="/images/shop-botanical-top-left.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(90px, 16vw, 250px)' }}
                className="pointer-events-none select-none absolute top-[72px] sm:top-[80px] -left-2 z-0 h-auto object-contain opacity-90 sm:opacity-95"
            />
            <img
                src="/images/shop-botanical-top-right.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(85px, 15vw, 240px)' }}
                className="pointer-events-none select-none absolute top-[72px] sm:top-[80px] -right-2 z-0 h-auto object-contain opacity-90 sm:opacity-95"
            />
            <img
                src="/images/shop-botanical-bottom-left.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(85px, 15vw, 230px)' }}
                className="pointer-events-none select-none absolute -bottom-2 -left-2 z-0 h-auto object-contain opacity-85 sm:opacity-95"
            />
            <img
                src="/images/shop-botanical-bottom-right.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(90px, 15vw, 240px)' }}
                className="pointer-events-none select-none absolute -bottom-2 -right-2 z-0 h-auto object-contain opacity-85 sm:opacity-95"
            />

            <div className="relative z-10">
                <BlogHero
                    title={heroTitle}
                    subtitle={heroSubtitle}
                    searchPlaceholder={searchPlaceholder}
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                    lang={lang}
                    backgroundImage="/bnf.webp"
                    splitLayout
                />

                <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 pb-24 pt-6">
                    {filteredBenefits.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
                            {filteredBenefits.map((post) => (
                                <BenefitsCard
                                    key={post.slug}
                                    post={post}
                                    lang={lang}
                                    translations={{
                                        readMore: readMoreLabel,
                                    }}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 rounded-2xl bg-[#FAFAEF]/90 border border-[#D5DFC1]">
                            <p className="text-[#425B47] text-lg font-medium">
                                {isArabic ? "لا توجد نتائج بحث" : "No results found filtering for"} {searchQuery ? `"${searchQuery}"` : ""}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
