'use client';

import React, { useMemo, useState } from 'react';
import { ShopHero } from "@/components/shop/ShopHero";
import { ShopCard } from "@/components/shop/ShopCard";
import { FilterSidebar } from "@/components/blog/FilterSidebar";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { BlogEmptyState } from "@/components/blog/BlogEmptyState";
import { ShopProductDB, CategoryDB } from '@/types/product';

interface ShopPageClientProps {
    lang: string;
    initialProducts: ShopProductDB[];
    categories: CategoryDB[];
    dict: Record<string, unknown>;
    initialPage?: number;
}

export function ShopPageClient({
    lang,
    initialProducts,
    categories,
    dict,
    initialPage = 1,
}: ShopPageClientProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(initialPage);
    const productsPerPage = 9;

    // Sync ?page=N query parameter on client navigation & browser history changes
    React.useEffect(() => {
        const syncPageFromUrl = () => {
            if (typeof window === 'undefined') return;
            const raw = new URLSearchParams(window.location.search).get('page');
            const parsed = raw ? parseInt(raw, 10) : 1;
            const maxPages = Math.max(1, Math.ceil(initialProducts.length / productsPerPage));
            if (Number.isFinite(parsed) && parsed >= 1) {
                setCurrentPage(Math.min(parsed, maxPages));
            } else {
                setCurrentPage(1);
            }
        };
        syncPageFromUrl();
        window.addEventListener('popstate', syncPageFromUrl);
        return () => window.removeEventListener('popstate', syncPageFromUrl);
    }, [initialProducts.length, productsPerPage]);

    // Calculate max price from products
    const calculatedMaxPrice = useMemo(() => {
        if (initialProducts.length === 0) return 1000;
        return Math.ceil(Math.max(...initialProducts.map(p => p.price || 0)));
    }, [initialProducts]);

    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(calculatedMaxPrice);

    // Update max price when products change
    React.useEffect(() => {
        setMaxPrice(calculatedMaxPrice);
    }, [calculatedMaxPrice]);

    const filteredProducts = useMemo(() => {
        const term = searchTerm.toLowerCase().trim();
        return initialProducts.filter(product => {
            // Smart search: check all languages and SKU
            const matchesSearch = !term ||
                (product.name || '').toLowerCase().includes(term) ||
                (product.description || '').toLowerCase().includes(term) ||
                (product.nameAr || '').toLowerCase().includes(term) ||
                (product.descriptionAr || '').toLowerCase().includes(term) ||
                (product.nameFr || '').toLowerCase().includes(term) ||
                (product.descriptionFr || '').toLowerCase().includes(term) ||
                (product.sku || '').toLowerCase().includes(term);

            const selectedCatObj = selectedCategory
                ? categories.find(c => c.id === selectedCategory)
                : undefined;
            const matchesCategory = !selectedCategory ||
                product.categoryId === selectedCategory ||
                product.id === selectedCategory ||
                Boolean(
                    selectedCatObj && (
                        selectedCatObj.name === product.category ||
                        selectedCatObj.nameFr === product.category ||
                        selectedCatObj.nameAr === product.category
                    )
                );
            const productPrice = product.price || 0;
            const matchesPrice = productPrice >= minPrice && productPrice <= maxPrice;
            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [initialProducts, searchTerm, selectedCategory, minPrice, maxPrice, categories]);

    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage));

    React.useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * productsPerPage,
        currentPage * productsPerPage
    );

    const categoriesForFilter = categories.map(cat => ({
        id: cat.id,
        name: lang === 'ar' ? (cat.nameAr || cat.name) : lang === 'fr' ? (cat.nameFr || cat.name) : cat.name,
        slug: cat.slug,
        color: 'var(--primary)',
    }));

    // Convert ShopProductDB to ShopProduct format for ShopCard
    const convertToShopProduct = (product: ShopProductDB) => ({
        id: product.id,
        slug: product.slug,
        category: product.category,
        image: product.image,
        gallery: product.gallery,
        badge: product.badge,
        volume: product.volume,
        name: product.name,
        nameAr: product.nameAr,
        nameFr: product.nameFr,
        description: product.description,
        descriptionAr: product.descriptionAr,
        descriptionFr: product.descriptionFr,
        notes: product.notes,
        price: product.price,
        stockQuantity: product.stock,
    });

    return (
        <main
            className="shop-page relative isolate min-h-screen overflow-x-clip"
            style={{
                background: `
                    radial-gradient(ellipse at 8% 5%, rgba(165, 196, 126, 0.55), transparent 36%),
                    radial-gradient(ellipse at 95% 12%, rgba(190, 215, 150, 0.45), transparent 36%),
                    radial-gradient(ellipse at 50% 25%, #F8F9EC 0%, transparent 65%),
                    linear-gradient(180deg, #E7EED0 0%, #F7F8EC 35%, #F5F7E9 75%, #DCE8C5 100%)
                `,
            }}
        >
            {/* Decorative Botanical Corner Layers (stationary, non-interactive) */}
            <img
                src="/images/shop-botanical-top-left.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(90px, 16vw, 250px)' }}
                className="pointer-events-none select-none absolute top-[74px] sm:top-[82px] -left-2 sm:-left-3 z-0 h-auto object-contain opacity-85 sm:opacity-95"
            />
            <img
                src="/images/shop-botanical-top-right.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(85px, 15vw, 240px)' }}
                className="pointer-events-none select-none absolute top-[74px] sm:top-[82px] -right-1 sm:-right-2 z-0 h-auto object-contain opacity-85 sm:opacity-95"
            />
            <img
                src="/images/shop-botanical-bottom-left.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(85px, 14vw, 210px)' }}
                className="pointer-events-none select-none absolute -bottom-2 sm:-bottom-3 -left-2 sm:-left-3 z-0 h-auto object-contain opacity-80 sm:opacity-95"
            />
            <img
                src="/images/shop-botanical-bottom-right.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(90px, 14vw, 215px)' }}
                className="pointer-events-none select-none absolute -bottom-2 sm:-bottom-3 -right-1 sm:-right-2 z-0 h-auto object-contain opacity-80 sm:opacity-95"
            />

            <div className="relative z-10">
                <ShopHero
                    title={dict.title as string}
                    subtitle={dict.subtitle as string}
                    lang={lang}
                />

                <div className="container mx-auto max-w-[1440px] px-4 sm:px-6 pb-28 pt-4 md:pb-32 md:pt-6">
                    <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)] items-start gap-7 lg:gap-8">
                        {/* Sidebar */}
                        <div className="w-full min-w-0">
                            <FilterSidebar
                                variant="botanical"
                            categories={categoriesForFilter}
                            selectedCategory={selectedCategory}
                            onCategoryChange={(cat) => {
                                setSelectedCategory(cat);
                                setCurrentPage(1);
                            }}
                            onClearFilters={() => {
                                setSelectedCategory(null);
                                setSearchTerm('');
                                setMinPrice(0);
                                setMaxPrice(calculatedMaxPrice);
                                setCurrentPage(1);
                            }}
                            searchValue={searchTerm}
                            onSearchChange={(val) => {
                                setSearchTerm(val);
                                setCurrentPage(1);
                            }}
                            minPrice={minPrice}
                            maxPrice={maxPrice}
                            maxPriceLimit={calculatedMaxPrice}
                            onPriceChange={(min, max) => {
                                setMinPrice(min);
                                setMaxPrice(max);
                                setCurrentPage(1);
                            }}
                            translations={{
                                title: dict.filtersLabel as string || "Filters",
                                category: dict.categoryLabel as string || "Category",
                                allCategories: dict.allCategories as string || "All Products",
                                clearFilters: dict.clearFilters as string || "Clear Filters",
                                search: dict.searchPlaceholder as string || "Search products...",
                                price: dict.priceLabel as string || "Price",
                                minPrice: dict.minPrice as string || "Min Price",
                                maxPrice: dict.maxPrice as string || "Max Price",
                                from: dict.from as string || "From",
                                to: dict.to as string || "to",
                                go: dict.go as string || "Go",
                            }}
                        />
                    </div>

                    {/* Content */}
                    <div className="w-full min-w-0">
                        {paginatedProducts.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-7">
                                    {paginatedProducts.map((product) => (
                                        <ShopCard
                                            key={product.id}
                                            product={convertToShopProduct(product)}
                                            lang={lang}
                                            translations={{
                                                viewDetails: dict.viewDetails as string,
                                                priceLabel: dict.priceLabel as string,
                                            }}
                                        />
                                    ))}
                                </div>
                                {filteredProducts.length > productsPerPage && (
                                    <div className="flex justify-center pt-10">
                                        <BlogPagination
                                            variant="botanical"
                                            currentPage={currentPage}
                                            totalPages={totalPages}
                                            onPageChange={(page) => {
                                                setCurrentPage(page);
                                                if (typeof window !== 'undefined') {
                                                    const url = new URL(window.location.href);
                                                    if (page === 1) url.searchParams.delete('page');
                                                    else url.searchParams.set('page', String(page));
                                                    window.history.replaceState({}, '', url.toString());
                                                }
                                            }}
                                            getPageHref={(page) => {
                                                const base = lang === 'en' ? '/shop' : `/${lang}/shop`;
                                                return page === 1 ? base : `${base}?page=${page}`;
                                            }}
                                        />
                                    </div>
                                )}
                            </>
                        ) : (
                            <BlogEmptyState
                                title={dict.noResults as string || "No products found"}
                                description={dict.subtitle as string}
                                showClearButton={!!selectedCategory || !!searchTerm}
                                clearButtonText={dict.clearFilters as string || "Clear Filters"}
                                onClear={() => {
                                    setSelectedCategory(null);
                                    setSearchTerm('');
                                }}
                            />
                        )}
                    </div>
                </div>
                </div>
            </div>
        </main>
    );
}
