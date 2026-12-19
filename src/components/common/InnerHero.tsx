"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    HERO_BOTANICAL_BG_STYLE,
    HERO_IMAGE_CARD_CLASS,
    SplitHeroBackdrop,
} from "@/components/common/SplitHeroBackdrop";

interface Breadcrumb {
    label: string;
    href?: string;
}

interface InnerHeroProps {
    title: string;
    description?: string;
    badge?: string;
    backgroundImage: string;
    imageAlt?: string;
    titleTag?: "h1" | "h2";
    breadcrumbs?: Breadcrumb[];
}

export default function InnerHero({
    title,
    description,
    badge,
    backgroundImage,
    imageAlt,
    titleTag = "h1",
    breadcrumbs
}: InnerHeroProps) {
    const TitleTag = titleTag;
    return (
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
                        {breadcrumbs && breadcrumbs.length > 0 && (
                            <nav className="flex flex-wrap items-center gap-2 text-[#2A4C35]/80 text-xs md:text-sm font-semibold uppercase tracking-widest">
                                {breadcrumbs.map((crumb, idx) => (
                                    <React.Fragment key={idx}>
                                        {crumb.href ? (
                                            <Link prefetch={false} href={crumb.href} className="hover:text-[#153B24] transition-colors">
                                                {crumb.label}
                                            </Link>
                                        ) : (
                                            <span className="text-[#426621]">{crumb.label}</span>
                                        )}
                                        {idx < breadcrumbs.length - 1 && (
                                            <span className="text-[#739653]/60">/</span>
                                        )}
                                    </React.Fragment>
                                ))}
                            </nav>
                        )}
                        {badge && !breadcrumbs && (
                            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E4EDC7]/90 border border-[#C5D9A3] text-[#153B24] font-bold text-xs uppercase tracking-wider shadow-xs">
                                {badge}
                            </span>
                        )}
                        <TitleTag className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold text-[#153B24] leading-tight uppercase tracking-tight">
                            {title}
                        </TitleTag>
                        <div className="w-16 h-[2px] bg-[#C59A19] rounded-full" />
                        {description && (
                            <p className="text-base sm:text-lg text-[#2A4C35] max-w-xl leading-relaxed font-medium">
                                {description}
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
                                src={backgroundImage}
                                alt={imageAlt || title}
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
    );
}
