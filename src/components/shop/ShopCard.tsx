'use client';

import React from 'react';
import Link from 'next/link';
import { SafeImage } from '@/components/ui/safe-image';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ShopProduct, ShopCategory, shopCategories } from '@/data/shop-products';
import { getLocalizedHref, getValidImageUrl } from '@/lib/utils';
import { TiltCard } from '@/components/ui/tilt-card';
import { CursorSpotlight } from '@/components/ui/cursor-spotlight';

interface ShopCardProps {
  product: ShopProduct;
  lang: string;
  translations: {
    viewDetails: string;
    priceLabel: string;
  };
}

export function ShopCard({ product, lang, translations }: ShopCardProps) {
  const isRTL = lang === 'ar';
  const localizedName = (lang === 'ar' ? product.nameAr : (lang === 'fr' ? product.nameFr : product.name)) || product.name;
  const localizedDescription = (lang === 'ar' ? product.descriptionAr : (lang === 'fr' ? product.descriptionFr : product.description)) || product.description;
  const seoAlt = isRTL
    ? `${localizedName} بالجملة - موروكان أورغانيكا`
    : lang === 'fr'
    ? `${localizedName} en Gros - Moroccan Organica`
    : `${localizedName} Wholesale - Moroccan Organica`;

  const category = shopCategories.find((c: ShopCategory) => c.name === product.category);
  const categoryColor = category?.color || 'var(--primary)';

  const priceFormatter = new Intl.NumberFormat(isRTL ? 'ar-MA' : 'en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  });

  return (
    <TiltCard maxRotateX={10} maxRotateY={5} className="h-full">
      <CursorSpotlight radiusClass="rounded-2xl" className="h-full">
        <article className="group flex flex-col h-full bg-[#FFFEF7] rounded-2xl overflow-hidden border border-[#DCE4CE] shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)] hover:border-[#91B66D] hover:shadow-[0_14px_30px_-10px_rgba(21,59,36,0.16)] transition-all duration-300">
      <Link prefetch={false}
        href={getLocalizedHref(`/shop/${product.slug}`, lang)}
        className="relative h-64 sm:h-72 w-full overflow-hidden block bg-[#F5F7EC]"
        aria-label={localizedName}
      >
        <SafeImage
          src={getValidImageUrl(product.image)}
          alt={seoAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.badge && (
          <div className="absolute top-3.5 left-3.5">
            <Badge
              className="bg-[#FFFEF7]/95 text-[#153B24] hover:bg-[#FFFEF7] border border-[#DCE4CE] shadow-sm uppercase text-[11px] font-semibold tracking-wide"
              style={{ borderLeft: `4px solid ${categoryColor}` }}
            >
              {product.badge}
            </Badge>
          </div>
        )}
        <div className="absolute bottom-3.5 right-3.5">
          <Badge className="bg-[#2E6A41]/95 text-white hover:bg-[#2E6A41] border-none text-xs font-medium shadow-sm px-2.5 py-0.5">
            {product.volume}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center gap-2.5 text-xs text-[#5A745E] mb-2.5">
          <span
            className="h-2 w-2 rounded-full shrink-0"
            style={{ backgroundColor: categoryColor }}
          />
          <span className="uppercase tracking-wider font-semibold">{product.category}</span>
        </div>

        <Link prefetch={false}
          href={getLocalizedHref(`/shop/${product.slug}`, lang)}
          aria-label={localizedName}
        >
          <h3 className="text-lg sm:text-xl font-playfair font-bold text-[#153B24] mb-2.5 group-hover:text-[#2E6A41] transition-colors line-clamp-2">
            {localizedName}
          </h3>
        </Link>

        <p className="text-[#425B47] text-sm leading-relaxed line-clamp-3 mb-5">
          {localizedDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-[#E6ECE0]">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#6D8371] font-medium mb-0.5">
              {translations.priceLabel}
            </p>
            <p className="text-xl font-bold text-[#153B24] tabular-nums">
              {priceFormatter.format(product.price)}
            </p>
          </div>

          <Link prefetch={false}
            href={getLocalizedHref(`/shop/${product.slug}`, lang)}
            className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#E6B84C] to-[#D4A032] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#153B24] shadow-sm hover:brightness-105 transition-all shrink-0"
            aria-label={`${translations.viewDetails}: ${localizedName}`}
          >
            <span>{translations.viewDetails}</span>
            <span className="sr-only">: {localizedName}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
      </div>
        </article>
      </CursorSpotlight>
    </TiltCard>
  );
}
