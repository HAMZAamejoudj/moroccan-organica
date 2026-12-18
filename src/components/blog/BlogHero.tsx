import React from 'react';
import { Leaf } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocalizedHref } from '@/lib/utils';
import {
  HERO_BOTANICAL_BG_STYLE,
  HERO_IMAGE_CARD_CLASS,
  SplitHeroBackdrop,
} from '@/components/common/SplitHeroBackdrop';

interface BlogHeroProps {
  title: string;
  subtitle: string;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  banner?: {
    title: string;
    subtitle: string;
    button: string;
  };
  lang: string;
  backgroundImage?: string;
  splitLayout?: boolean;
}

export function BlogHero({
  title,
  subtitle,
  banner,
  lang,
  backgroundImage = '/blog.webp',
  splitLayout = false,
}: BlogHeroProps) {
  const isRTL = lang === 'ar';

  if (splitLayout) {
    return (
      <section
        dir={isRTL ? 'rtl' : 'ltr'}
        className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden"
        style={HERO_BOTANICAL_BG_STYLE}
      >
        <SplitHeroBackdrop />
        <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 text-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E4EDC7]/90 border border-[#C5D9A3] text-[#153B24] text-xs font-bold uppercase tracking-wider shadow-xs">
                <Leaf className="w-3.5 h-3.5 text-[#426621]" />
                <span>{title}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-serif font-bold leading-tight uppercase tracking-tight text-[#153B24]">
                {banner?.title || title}
              </h1>

              <div className="w-16 h-[2px] bg-[#C59A19] rounded-full" />

              <p className="text-base sm:text-lg text-[#2A4C35] max-w-xl font-medium leading-relaxed">
                {banner?.subtitle || subtitle}
              </p>

              <div className="pt-1">
                <Link
                  prefetch={false}
                  href={getLocalizedHref('/organica/essential-oils-wholesale-suppliers', lang)}
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#E6B84C] to-[#D4A032] px-7 py-3.5 text-sm sm:text-base font-bold uppercase tracking-wide text-[#153B24] shadow-md hover:brightness-105 transition-all"
                >
                  {banner?.button || "Shop Now"}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className={HERO_IMAGE_CARD_CLASS}>
                <Image
                  src={backgroundImage}
                  alt={banner?.title || title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      dir={isRTL ? 'rtl' : 'ltr'}
      className="relative pt-24 pb-8 md:pt-28 md:pb-10"
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Compact preservation of original /blog.webp emblem */}
          <div className="mb-3 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#739653]/65"
            />
            <div className="relative h-7 w-7 overflow-hidden rounded-full border border-[#D5DFC1] shadow-xs">
              <Image
                src={backgroundImage}
                alt={banner?.title || title}
                fill
                sizes="28px"
                className="object-cover"
              />
            </div>
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#739653]/65"
            />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-serif font-bold mb-3.5 leading-tight uppercase tracking-tight text-[#153B24]">
            {banner?.title || title}
          </h1>

          {/* Subtle Botanical Divider */}
          <div className="flex items-center justify-center gap-2.5 mb-3.5" aria-hidden="true">
            <span className="h-px w-10 bg-[#C5D9A3]" />
            <Leaf className="h-4 w-4 text-[#5D8A3E]" />
            <span className="h-px w-10 bg-[#C5D9A3]" />
          </div>

          <p className="text-sm sm:text-base md:text-lg text-[#2A4C35] max-w-2xl mx-auto mb-6 font-medium leading-relaxed">
            {banner?.subtitle || subtitle}
          </p>

          <div className="flex items-center justify-center">
            <Link prefetch={false}
              href={getLocalizedHref('/organica/essential-oils-wholesale-suppliers', lang)}
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#E6B84C] to-[#D4A032] px-7 py-3 text-sm sm:text-base font-bold uppercase tracking-wide text-[#153B24] shadow-sm hover:brightness-105 transition-all"
            >
              {banner?.button || "Shop Now"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
