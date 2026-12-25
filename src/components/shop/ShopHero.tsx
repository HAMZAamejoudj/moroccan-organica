'use client';

import React from 'react';
import Link from 'next/link';
import { getLocalizedHref } from '@/lib/utils';

interface ShopHeroProps {
  title: string;
  subtitle: string;
  lang?: string;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
}

export function ShopHero({
  title,
  subtitle,
  lang = 'en',
}: ShopHeroProps) {
  const isRTL = lang === 'ar';
  const homeLabel = isRTL ? 'الصفحة الرئيسية' : lang === 'fr' ? 'Accueil' : 'Home';
  const shopLabel = isRTL ? 'المتجر' : lang === 'fr' ? 'Boutique' : 'Shop';

  return (
    <section
      dir={isRTL ? 'rtl' : 'ltr'}
      className="relative pt-24 pb-8 md:pt-28 md:pb-10"
    >
      <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 text-center">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-3 flex justify-center">
          <ol className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#425B47]">
            <li>
              <Link prefetch={false} href={getLocalizedHref('/', lang)} className="hover:text-[#153B24] transition-colors">
                {homeLabel}
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#739653]">/</li>
            <li className="text-[#153B24] font-semibold" aria-current="page">
              {shopLabel}
            </li>
          </ol>
        </nav>

        {/* Tagline with subtle golden lines */}
        <div className="mb-3 flex items-center justify-center gap-3 sm:gap-4">
          <span
            aria-hidden="true"
            className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-[#C59A19]/65"
          />
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#A87F12]">
            {isRTL
              ? 'البيع بالجملة · العلامة الخاصة · صنع في المغرب'
              : lang === 'fr'
              ? 'Vente en Gros · Marque Blanche · Fabriqué au Maroc'
              : 'Wholesale · Private Label · Made in Morocco'}
          </p>
          <span
            aria-hidden="true"
            className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-[#C59A19]/65"
          />
        </div>

        <h1 className="text-3xl md:text-4xl lg:text-[42px] leading-tight font-playfair font-bold text-[#153B24] mb-3.5">
          {title}
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-[#2A4C35] max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
