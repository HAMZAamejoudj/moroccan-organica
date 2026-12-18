'use client';

import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogCard } from "@/components/blog/BlogCard";
import { FilterSidebar } from "@/components/blog/FilterSidebar";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { BlogEmptyState } from "@/components/blog/BlogEmptyState";
import { getLocalizedHref } from "@/lib/utils";
import type { BlogPostFull, BlogCategory } from "@/types/blog";

const POSTS_PER_PAGE = 9;

interface BlogPageClientProps {
    lang: string;
    dict: Record<string, unknown>;
    initialPosts: BlogPostFull[];
    categories: BlogCategory[];
}

export function BlogPageClient({
    lang,
    dict,
    initialPosts,
    categories,
}: BlogPageClientProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const listingTopRef = useRef<HTMLDivElement>(null);
    const isRTL = lang === 'ar';

    const filteredPosts = useMemo(() => {
        const term = searchTerm.toLowerCase().trim();
        return initialPosts.filter((post) => {
            const matchesCategory = !selectedCategory || post.category_id === selectedCategory;
            if (!matchesCategory) return false;
            if (!term) return true;

            return (
                (post.title || '').toLowerCase().includes(term) ||
                (post.title_ar || '').toLowerCase().includes(term) ||
                (post.title_fr || '').toLowerCase().includes(term) ||
                (post.excerpt || '').toLowerCase().includes(term) ||
                (post.excerpt_ar || '').toLowerCase().includes(term) ||
                (post.excerpt_fr || '').toLowerCase().includes(term)
            );
        });
    }, [initialPosts, selectedCategory, searchTerm]);

    const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const paginatedPosts = useMemo(() => {
        const start = (currentPage - 1) * POSTS_PER_PAGE;
        return filteredPosts.slice(start, start + POSTS_PER_PAGE);
    }, [filteredPosts, currentPage]);

    const handleSearchChange = useCallback((val: string) => {
        setSearchTerm(val);
        setCurrentPage(1);
    }, []);

    const handleCategoryChange = useCallback((cat: string | null) => {
        setSelectedCategory(cat);
        setCurrentPage(1);
    }, []);

    const handleClearFilters = useCallback(() => {
        setSelectedCategory(null);
        setSearchTerm('');
        setCurrentPage(1);
    }, []);

    const handlePageChange = useCallback((page: number) => {
        setCurrentPage(page);
        if (listingTopRef.current) {
            const y = listingTopRef.current.getBoundingClientRect().top + window.scrollY - 104;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
    }, []);

    const searchButtonLabel =
        lang === 'ar' ? 'بحث' : lang === 'fr' ? 'Rechercher' : 'Search';

    return (
        <main
            dir={isRTL ? 'rtl' : 'ltr'}
            className="blog-page relative isolate min-h-screen overflow-x-clip"
            style={{
                background: `
                    radial-gradient(ellipse at 5% 10%, rgba(165, 196, 126, 0.45), transparent 40%),
                    radial-gradient(ellipse at 95% 5%, rgba(197, 217, 163, 0.50), transparent 40%),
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

            {/* Four Independent Botanical Corner Layers */}
            <img
                src="/images/shop-botanical-top-right.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(90px, 16vw, 270px)' }}
                className="pointer-events-none select-none absolute top-[72px] sm:top-[80px] -left-2 z-0 h-auto object-contain opacity-90 sm:opacity-95 scale-x-[-1]"
            />
            <img
                src="/images/catalog-botanical-bottom-right.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(85px, 15vw, 240px)' }}
                className="pointer-events-none select-none absolute top-[72px] sm:top-[80px] -right-2 z-0 h-auto object-contain opacity-90 sm:opacity-95"
            />
            <img
                src="/images/shop-botanical-bottom-left.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(85px, 15vw, 240px)' }}
                className="pointer-events-none select-none absolute -bottom-2 -left-2 z-0 h-auto object-contain opacity-85 sm:opacity-95"
            />
            <img
                src="/images/shop-botanical-bottom-right.webp"
                alt=""
                aria-hidden="true"
                style={{ width: 'clamp(90px, 15vw, 250px)' }}
                className="pointer-events-none select-none absolute -bottom-2 -right-2 z-0 h-auto object-contain opacity-85 sm:opacity-95"
            />

            <div className="relative z-10">
                <BlogHero
                    title={dict.title as string}
                    subtitle={dict.subtitle as string}
                    banner={dict.banner as any}
                    lang={lang}
                />

                <div
                    ref={listingTopRef}
                    className="container mx-auto max-w-[1440px] px-4 sm:px-6 pb-28 pt-2 md:pb-32 md:pt-4"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[275px_minmax(0,1fr)] items-start gap-6 lg:gap-7">
                        {/* Left Sidebar: Search Bar Directly Above Filters */}
                        <div className="w-full min-w-0 lg:sticky lg:top-24 z-10 space-y-4">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    setCurrentPage(1);
                                }}
                                className="flex items-center gap-2 rounded-2xl border border-[#DCE4CE] bg-[#FFFEF7] p-2 shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)]"
                            >
                                <div className="relative flex-1 min-w-0">
                                    <Search
                                        aria-hidden="true"
                                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5A745E]"
                                    />
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => handleSearchChange(e.target.value)}
                                        placeholder={(dict.searchPlaceholder as string) || "Search articles..."}
                                        aria-label={(dict.searchPlaceholder as string) || "Search articles..."}
                                        className="w-full h-9 pl-9 pr-2.5 rounded-xl bg-[#F4F6EA] border border-[#DCE4CE] text-sm text-[#153B24] placeholder:text-[#6D8371] focus:outline-none focus:border-[#739653]"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="shrink-0 h-9 px-3.5 rounded-xl bg-[#153B24] hover:bg-[#1E5032] text-white text-xs font-semibold transition-colors cursor-pointer"
                                >
                                    {searchButtonLabel}
                                </button>
                            </form>

                            <FilterSidebar
                                variant="botanical"
                                isMobile={true}
                                categories={categories}
                                selectedCategory={selectedCategory}
                                onCategoryChange={handleCategoryChange}
                                onClearFilters={handleClearFilters}
                                translations={{
                                    title: (dict.filtersLabel as string) || (dict.categories as string),
                                    category: (dict.categoryLabel as string) || (dict.category as string),
                                    allCategories: dict.allCategories as string,
                                    clearFilters: dict.clearFilters as string,
                                }}
                            />
                        </div>

                        {/* Content */}
                        <div className="w-full min-w-0">
                            {paginatedPosts.length > 0 ? (
                                <>
                                    <div
                                        key={`${selectedCategory || 'all'}-${searchTerm}-${currentPage}`}
                                        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 animate-fade-in"
                                    >
                                        {paginatedPosts.map((post) => (
                                            <BlogCard
                                                key={post.id}
                                                post={post}
                                                lang={lang}
                                                translations={{
                                                    readMore: dict.readMore as string,
                                                }}
                                            />
                                        ))}
                                    </div>
                                    {totalPages > 1 && (
                                        <div className="flex justify-center pt-10">
                                            <BlogPagination
                                                variant="botanical"
                                                currentPage={currentPage}
                                                totalPages={totalPages}
                                                onPageChange={handlePageChange}
                                            />
                                        </div>
                                    )}
                                </>
                            ) : (
                                <BlogEmptyState
                                    title={dict.noResults as string}
                                    description={dict.subtitle as string}
                                    showClearButton={!!selectedCategory || !!searchTerm}
                                    clearButtonText={dict.clearFilters as string}
                                    onClear={handleClearFilters}
                                />
                            )}

                            {/* Crawlable links for all articles across pages (SEO preservation) */}
                            <div className="sr-only" aria-hidden="true">
                                {initialPosts.map((post) => (
                                    <Link prefetch={false} key={`seo-${post.id}`} href={getLocalizedHref(`/blog-details/${post.slug}`, lang)}>
                                        {post.title}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
