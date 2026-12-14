import React from 'react';
import { Leaf } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocalizedHref } from '@/lib/utils';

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
}

export function BlogHero({
  title,
  subtitle,
  banner,
  lang,
  backgroundImage = '/blog.webp',
}: BlogHeroProps) {
  const isRTL = lang === 'ar';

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
            <Link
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
