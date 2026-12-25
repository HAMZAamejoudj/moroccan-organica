'use client';

import React, { useState, useMemo, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, useSearchParams, useRouter, usePathname } from 'next/navigation';
import {
  LayoutGrid,
  List,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowLeft,
  Leaf,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { MAIN_CATEGORIES, getCategoryAndSubcategory } from '@/data/categories';
import { getLocalizedHref, getValidImageUrl, cn } from '@/lib/utils';

export interface CatalogProductItem {
  title: string;
  desc?: string;
  badge?: string;
  image: string;
  description?: string;
  id?: string;
  price?: number;
  volume?: string;
  name?: string;
  nameAr?: string;
  descriptionAr?: string;
  slug?: string;
  badgeLabel?: string;
  categoryId?: string;
  category?: string;
  basePath?: string;
}

export interface WholesaleCatalogProps {
  heroTitle: string;
  eyebrowBadge: string;
  sectionTitle: string;
  bannerImage: string;
  breadcrumbs: { label: string; href: string }[];
  items: CatalogProductItem[];
}

type SortOption = 'default' | 'name-asc' | 'name-desc';
type ViewMode = 'grid' | 'list';

const PRODUCTS_PER_PAGE = 9;

function WholesaleCatalogInner({
  heroTitle,
  eyebrowBadge,
  sectionTitle,
  bannerImage,
  breadcrumbs,
  items,
}: WholesaleCatalogProps) {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const lang = (params?.lang as string) || 'en';
  const isRTL = lang === 'ar';
  const currentLang = (lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en') as 'en' | 'ar' | 'fr';

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const listingTopRef = useRef<HTMLDivElement>(null);

  // Sync initial URL ?category= and ?page=
  useEffect(() => {
    const catQuery = searchParams.get('category');
    if (catQuery) {
      const match = MAIN_CATEGORIES.find((c) => c.slug === catQuery || c.id === catQuery);
      if (match) setSelectedCategory(match.id);
    }
    const pageQuery = Number(searchParams.get('page'));
    if (pageQuery && pageQuery >= 1) {
      setCurrentPage(pageQuery);
    }
  }, [searchParams]);

  const enrichedProducts = useMemo(() => {
    return items.map((item) => {
      const slug =
        item.slug ||
        item.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');

      const { category } = getCategoryAndSubcategory(slug, item.categoryId);
      const categoryName = category
        ? category.name[currentLang] || category.name.en
        : item.category || 'Category';

      return {
        ...item,
        title: item.name || item.title,
        description: (item.desc as string) ?? (item.description as string) ?? '',
        slug,
        categoryId: category?.id || item.categoryId,
        category: categoryName,
        basePath: item.basePath || 'organica',
        imageSrc: getValidImageUrl(item.image),
      };
    });
  }, [items, currentLang]);

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = enrichedProducts.filter((product) => {
      if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) {
        return false;
      }
      return true;
    });

    if (sortBy === 'name-asc') {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'name-desc') {
      return [...filtered].sort((a, b) => b.title.localeCompare(a.title));
    }
    return filtered;
  }, [enrichedProducts, selectedCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PRODUCTS_PER_PAGE;
    return filteredAndSortedProducts.slice(start, start + PRODUCTS_PER_PAGE);
  }, [filteredAndSortedProducts, safePage]);

  const activeCategoryObj = useMemo(
    () => MAIN_CATEGORIES.find((c) => c.id === selectedCategory),
    [selectedCategory]
  );

  const allLabel =
    lang === 'ar' ? 'جميع المنتجات' : lang === 'fr' ? 'Tous les Produits' : 'All Products';
  const categoriesTitle =
    lang === 'ar' ? 'فئات المنتجات' : lang === 'fr' ? 'Catégories' : 'Product Categories';
  const sortLabel =
    lang === 'ar' ? 'ترتيب حسب:' : lang === 'fr' ? 'Trier par :' : 'Sort by:';
  const sortOptions: { value: SortOption; label: string }[] = [
    {
      value: 'default',
      label: lang === 'ar' ? 'الافتراضي' : lang === 'fr' ? 'Par défaut' : 'Featured',
    },
    {
      value: 'name-asc',
      label: lang === 'ar' ? 'الاسم (أ - ي)' : lang === 'fr' ? 'Nom (A → Z)' : 'Name (A → Z)',
    },
    {
      value: 'name-desc',
      label: lang === 'ar' ? 'الاسم (ي - أ)' : lang === 'fr' ? 'Nom (Z → A)' : 'Name (Z → A)',
    },
  ];

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
    const nextParams = new URLSearchParams(searchParams.toString());
    if (catId === 'all') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', catId);
    }
    nextParams.delete('page');
    const qs = nextParams.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handlePageChange = (page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(clamped);
    const nextParams = new URLSearchParams(searchParams.toString());
    if (clamped === 1) {
      nextParams.delete('page');
    } else {
      nextParams.set('page', String(clamped));
    }
    const qs = nextParams.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });

    if (listingTopRef.current) {
      const y = listingTopRef.current.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const getVisiblePages = () => {
    return Array.from({ length: totalPages }, (_, i) => i + 1).filter((page) => {
      if (totalPages <= 5) return true;
      if (page === 1 || page === totalPages) return true;
      if (Math.abs(page - safePage) <= 1) return true;
      return false;
    });
  };

  const visiblePages = getVisiblePages();

  return (
    <main
      dir={isRTL ? 'rtl' : 'ltr'}
      className="products-catalog-page relative isolate min-h-screen overflow-x-clip"
      style={{
        background: `
          radial-gradient(ellipse at 0% 15%, rgba(165, 196, 126, 0.42), transparent 40%),
          radial-gradient(ellipse at 100% 10%, rgba(197, 217, 163, 0.55), transparent 40%),
          radial-gradient(ellipse at 50% 40%, #FAFBF0, transparent 65%),
          linear-gradient(180deg, #E7EFD0 0%, #F5F7E8 40%, #EFF4DF 75%, #DCE9C1 100%)
        `,
      }}
    >
      {/* Organic Top & Bottom Decorative Waves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none select-none absolute top-0 left-0 w-full h-44 sm:h-60 z-0 opacity-60"
      >
        <path
          d="M0,120 C320,210 640,30 980,140 C1200,210 1350,150 1440,100 L1440,0 L0,0 Z"
          fill="rgba(197, 217, 163, 0.38)"
        />
        <path
          d="M0,175 C420,90 880,225 1440,120 L1440,0 L0,0 Z"
          fill="rgba(228, 237, 199, 0.45)"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none select-none absolute bottom-0 left-0 w-full h-40 sm:h-52 z-0 opacity-70"
      >
        <path
          d="M0,90 C380,190 780,20 1140,120 C1290,160 1380,140 1440,110 L1440,220 L0,220 Z"
          fill="rgba(165, 196, 126, 0.25)"
        />
        <path
          d="M0,145 C480,60 960,190 1440,105 L1440,220 L0,220 Z"
          fill="rgba(197, 217, 163, 0.32)"
        />
      </svg>

      {/* Four Independent Botanical Corner Assets */}
      <img
        src="/images/catalog-botanical-top-left.webp"
        alt=""
        aria-hidden="true"
        style={{ width: 'clamp(90px, 16vw, 270px)' }}
        className="pointer-events-none select-none absolute top-[72px] sm:top-[80px] -left-2 z-0 h-auto object-contain opacity-90 sm:opacity-95"
      />
      <img
        src="/images/catalog-botanical-top-right.webp"
        alt=""
        aria-hidden="true"
        style={{ width: 'clamp(85px, 15vw, 250px)' }}
        className="pointer-events-none select-none absolute top-[72px] sm:top-[80px] -right-2 z-0 h-auto object-contain opacity-90 sm:opacity-95"
      />
      <img
        src="/images/catalog-botanical-bottom-left.webp"
        alt=""
        aria-hidden="true"
        style={{ width: 'clamp(90px, 16vw, 280px)' }}
        className="pointer-events-none select-none absolute -bottom-2 -left-2 z-0 h-auto object-contain opacity-85 sm:opacity-95"
      />
      <img
        src="/images/catalog-botanical-bottom-right.webp"
        alt=""
        aria-hidden="true"
        style={{ width: 'clamp(90px, 15vw, 260px)' }}
        className="pointer-events-none select-none absolute -bottom-2 -right-2 z-0 h-auto object-contain opacity-85 sm:opacity-95"
      />

      {/* Foreground Content */}
      <div className="catalog-content relative z-10">
        {/* Introductory Heading Hierarchy */}
        <header className="container mx-auto max-w-[1600px] px-4 sm:px-6 pt-24 pb-8 md:pt-28 md:pb-10 text-center">
          {/* Breadcrumb + Compact Original Asset Emblem */}
          <div className="mb-4 flex items-center justify-center gap-3 flex-wrap">
            <nav aria-label="Breadcrumb">
              <ol className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#425B47]">
                {breadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={crumb.href}>
                    {idx > 0 && <li aria-hidden="true" className="text-[#739653]">/</li>}
                    <li>
                      {idx === breadcrumbs.length - 1 ? (
                        <span className="text-[#153B24] font-semibold" aria-current="page">
                          {crumb.label}
                        </span>
                      ) : (
                        <Link prefetch={false} href={crumb.href} className="hover:text-[#153B24] transition-colors">
                          {crumb.label}
                        </Link>
                      )}
                    </li>
                  </React.Fragment>
                ))}
              </ol>
            </nav>
            <div className="relative h-6 w-6 overflow-hidden rounded-full border border-[#D5DFC1] shadow-xs hidden sm:block">
              <Image
                src={bannerImage}
                alt={heroTitle}
                fill
                sizes="24px"
                className="object-cover"
              />
            </div>
          </div>

          {/* 1. Main Page Title — H1 */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-bold uppercase tracking-tight text-[#153B24] leading-tight max-w-3xl mx-auto mb-3">
            {heroTitle}
          </h1>

          {/* 2. Section Subtitle — OUR PRODUCT RANGE */}
          <div className="mb-2.5 flex items-center justify-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#739653]/65"
            />
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#35533F]">
              {eyebrowBadge}
            </p>
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#739653]/65"
            />
          </div>

          {/* 3. Section Title — H2: TOP SELLING PRODUCTS */}
          <h2 className="font-serif text-xl sm:text-2xl md:text-[28px] font-bold uppercase tracking-wide text-[#153B24] mb-3">
            {sectionTitle}
          </h2>

          {/* Botanical Divider */}
          <div className="flex items-center justify-center gap-2.5" aria-hidden="true">
            <span className="h-px w-8 bg-[#C5D9A3]" />
            <Leaf className="h-4 w-4 text-[#5D8A3E]" />
            <span className="h-px w-8 bg-[#C5D9A3]" />
          </div>
        </header>

        {/* Main Catalog Grid + Sidebar */}
        <section
          id="products"
          ref={listingTopRef}
          className="container mx-auto max-w-[1600px] px-4 sm:px-6 pb-28 md:pb-32"
        >
          <div
            className={cn(
              'grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[275px_minmax(0,1fr)] items-start gap-6 lg:gap-8',
              isRTL && 'direction-rtl'
            )}
          >
            {/* Left Product Categories Sidebar (No Individual Category Icons) */}
            <aside className="w-full min-w-0 lg:sticky lg:top-24 z-10">
              <div className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-4 sm:p-5 shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)]">
                <div className="flex items-center gap-2.5 pb-3.5 mb-2 border-b border-[#E3EAD3]">
                  <LayoutGrid className="w-4 h-4 text-[#2E6A41] shrink-0" />
                  <h3 className="font-serif font-bold text-base text-[#153B24]">
                    {categoriesTitle}
                  </h3>
                </div>

                <nav aria-label={categoriesTitle} className="divide-y divide-[#E7EED8]">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('all')}
                    className={cn(
                      'w-full flex items-center justify-between px-3.5 py-2.5 my-1 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer',
                      selectedCategory === 'all'
                        ? 'bg-[#153B24] text-white font-semibold shadow-sm'
                        : 'text-[#24442F] hover:bg-[#EDF3DE]'
                    )}
                  >
                    <span>{allLabel}</span>
                    {selectedCategory === 'all' &&
                      (isRTL ? (
                        <ChevronLeft className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      ))}
                  </button>

                  {MAIN_CATEGORIES.map((cat) => {
                    const isSelected = selectedCategory === cat.id;
                    const catName = cat.name[currentLang] || cat.name.en;
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => handleCategoryChange(isSelected ? 'all' : cat.id)}
                        className={cn(
                          'w-full flex items-center justify-between px-3.5 py-2.5 my-0.5 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer text-left rtl:text-right',
                          isSelected
                            ? 'bg-[#153B24] text-white font-semibold shadow-sm'
                            : 'text-[#24442F] hover:bg-[#EDF3DE]'
                        )}
                      >
                        <span className="leading-snug">{catName}</span>
                        {isSelected &&
                          (isRTL ? (
                            <ChevronLeft className="w-4 h-4 shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 shrink-0" />
                          ))}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Right Catalog Area */}
            <div className="w-full min-w-0">
              {/* Top Bar: Active Category Title + Sorting & View Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#D5DFC1]/80">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#153B24]">
                    {selectedCategory === 'all'
                      ? allLabel
                      : activeCategoryObj
                        ? activeCategoryObj.name[currentLang] || activeCategoryObj.name.en
                        : allLabel}
                  </h3>
                  <span className="text-xs font-medium text-[#5A745E]">
                    ({filteredAndSortedProducts.length})
                  </span>
                </div>

                {/* Controls: Sort Dropdown + Grid/List Toggle */}
                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <div className="relative flex items-center">
                    <label htmlFor="catalog-sort" className="sr-only">
                      {sortLabel}
                    </label>
                    <select
                      id="catalog-sort"
                      value={sortBy}
                      onChange={(e) => {
                        setSortBy(e.target.value as SortOption);
                        setCurrentPage(1);
                      }}
                      className="appearance-none bg-[#FAFAEF] border border-[#D5DFC1] rounded-xl pl-3.5 pr-9 py-2 text-xs sm:text-sm font-medium text-[#153B24] shadow-xs focus:outline-none focus:border-[#739653] cursor-pointer"
                    >
                      {sortOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {sortLabel} {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 h-4 w-4 text-[#425B47]"
                    />
                  </div>

                  <div
                    className="inline-flex items-center rounded-xl border border-[#D5DFC1] bg-[#FAFAEF] p-0.5 shadow-xs"
                    role="group"
                    aria-label="Display mode"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      aria-pressed={viewMode === 'grid'}
                      className={cn(
                        'p-2 rounded-lg transition-colors cursor-pointer',
                        viewMode === 'grid'
                          ? 'bg-[#153B24] text-white'
                          : 'text-[#425B47] hover:bg-[#EDF3DE]'
                      )}
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      aria-pressed={viewMode === 'list'}
                      className={cn(
                        'p-2 rounded-lg transition-colors cursor-pointer',
                        viewMode === 'list'
                          ? 'bg-[#153B24] text-white'
                          : 'text-[#425B47] hover:bg-[#EDF3DE]'
                      )}
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Cards Grid / List */}
              {paginatedProducts.length > 0 ? (
                <div
                  key={`${selectedCategory}-${sortBy}-${safePage}-${viewMode}`}
                  className={cn(
                    'grid gap-4 lg:gap-5 animate-fade-in',
                    viewMode === 'grid'
                      ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                      : 'grid-cols-1'
                  )}
                >
                  {paginatedProducts.map((product) => {
                    const href = getLocalizedHref(`/${product.basePath}/${product.slug}`, lang);
                    return (
                      <article
                        key={product.slug || product.title}
                        className={cn(
                          'group flex bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl overflow-hidden shadow-[0_4px_16px_-6px_rgba(21,59,36,0.07)] hover:-translate-y-0.5 hover:border-[#91B66D] hover:shadow-[0_10px_24px_-8px_rgba(21,59,36,0.14)] transition-all duration-300',
                          viewMode === 'grid'
                            ? 'min-h-[195px] sm:min-h-[210px]'
                            : 'min-h-[170px] sm:min-h-[190px]'
                        )}
                      >
                        {/* Left Side — Product Photograph */}
                        <Link prefetch={false}
                          href={href}
                          aria-label={product.title}
                          className={cn(
                            'relative shrink-0 overflow-hidden bg-[#F2F5E7]',
                            viewMode === 'grid'
                              ? 'w-[44%] sm:w-[46%]'
                              : 'w-[38%] sm:w-[240px] md:w-[270px]'
                          )}
                        >
                          <Image
                            src={product.imageSrc}
                            alt={`${product.title} - Moroccan Organica Wholesale`}
                            title={product.title}
                            fill
                            sizes={
                              viewMode === 'grid'
                                ? '(max-width: 768px) 45vw, (max-width: 1280px) 22vw, 220px'
                                : '(max-width: 640px) 40vw, 270px'
                            }
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </Link>

                        {/* Right Side — Product Info + Circular Arrow */}
                        <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4 min-w-0">
                          <div>
                            <Link prefetch={false} href={href}>
                              <h4 className="font-serif font-bold text-[#153B24] text-sm sm:text-[15px] leading-snug mb-1.5 group-hover:text-[#2E6A41] transition-colors line-clamp-2">
                                {product.title}
                              </h4>
                            </Link>
                            <p
                              className={cn(
                                'text-xs text-[#425B47] leading-relaxed',
                                viewMode === 'grid' ? 'line-clamp-3' : 'line-clamp-4 sm:line-clamp-none'
                              )}
                            >
                              {product.description}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-[#E6EDD9]">
                            <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#5A745E] truncate">
                              {product.category}
                            </span>
                            <Link prefetch={false}
                              href={href}
                              aria-label={product.title}
                              className="h-7 w-7 shrink-0 rounded-full border border-[#C5D9A3] bg-white/70 flex items-center justify-center text-[#153B24] group-hover:bg-[#153B24] group-hover:text-white group-hover:border-[#153B24] transition-all duration-200"
                            >
                              {isRTL ? (
                                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                              ) : (
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                              )}
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-16 bg-[#FAFAEF] rounded-2xl border border-dashed border-[#D5DFC1]">
                  <Sparkles className="w-10 h-10 text-[#739653]/60 mx-auto mb-3" />
                  <p className="text-base text-[#425B47] mb-3">
                    {lang === 'ar'
                      ? 'لا توجد منتجات متطابقة في هذه الفئة حالياً'
                      : lang === 'fr'
                        ? 'Aucun produit trouvé dans cette sélection'
                        : 'No products found in this selection'}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('all')}
                    className="px-4 py-2 bg-[#153B24] text-white rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    {allLabel}
                  </button>
                </div>
              )}

              {/* Dynamic Functional Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Pagination"
                  className="flex items-center justify-center gap-2 sm:gap-2.5 mt-10 sm:mt-12"
                >
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => handlePageChange(safePage - 1)}
                    aria-label="Previous page"
                    className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border border-[#D5DFC1] bg-[#FAFAEF] flex items-center justify-center text-[#153B24] hover:border-[#739653] hover:bg-[#EDF3DE] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    {isRTL ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                  </button>

                  {visiblePages.map((page, idx, arr) => (
                    <React.Fragment key={page}>
                      {idx > 0 && arr[idx - 1] !== page - 1 && (
                        <span className="px-1 text-sm text-[#5A745E] select-none">...</span>
                      )}
                      <button
                        type="button"
                        onClick={() => handlePageChange(page)}
                        aria-current={safePage === page ? 'page' : undefined}
                        className={cn(
                          'h-9 w-9 sm:h-10 sm:w-10 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer',
                          safePage === page
                            ? 'bg-[#153B24] text-white border-[#153B24] shadow-sm'
                            : 'bg-[#FAFAEF] text-[#24442F] border-[#D5DFC1] hover:border-[#739653] hover:bg-[#EDF3DE]'
                        )}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  ))}

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => handlePageChange(safePage + 1)}
                    aria-label="Next page"
                    className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border border-[#D5DFC1] bg-[#FAFAEF] flex items-center justify-center text-[#153B24] hover:border-[#739653] hover:bg-[#EDF3DE] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    {isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </button>
                </nav>
              )}

              {/* Crawl-accessible links for all products across pages (SEO preservation) */}
              <div className="sr-only" aria-hidden="true">
                {enrichedProducts.map((p) => (
                  <Link prefetch={false} key={`seo-${p.slug}`} href={getLocalizedHref(`/${p.basePath}/${p.slug}`, lang)}>
                    {p.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function WholesaleCatalogClient(props: WholesaleCatalogProps) {
  const { heroTitle, sectionTitle, items } = props;
  return (
    <Suspense
      fallback={
        <main className="products-catalog-page min-h-screen pt-28 pb-16 px-4 container mx-auto max-w-[1440px]">
          <h1 className="text-3xl md:text-4xl font-bold text-[#153B24] mb-3 text-center">
            {heroTitle}
          </h1>
          <h2 className="text-xl font-semibold text-[#24442F] mb-6 text-center">
            {sectionTitle}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-[#153B24]">
            {items.slice(0, 12).map((item, idx) => (
              <li key={item.slug || idx} className="rounded-xl border border-[#D5DFC1] bg-[#FAFAEF] p-4">
                {item.name || item.title}
              </li>
            ))}
          </ul>
        </main>
      }
    >
      <WholesaleCatalogInner {...props} />
    </Suspense>
  );
}
