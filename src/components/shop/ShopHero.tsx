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
      className="bg-primary/85 text-white py-12 md:py-16 pt-20 md:pt-24"
    >
      <div className="container mx-auto px-4 text-center">
        <nav aria-label="Breadcrumb" className="mb-4 flex justify-center">
          <ol className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/80">
            <li>
              <Link href={getLocalizedHref('/', lang)} className="hover:text-accent transition-colors">
                {homeLabel}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-accent font-medium" aria-current="page">
              {shopLabel}
            </li>
          </ol>
        </nav>
        <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
          Organic · Fair Trade · Made in Morocco
        </p>
        <h1 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
          {title}
        </h1>
        <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
