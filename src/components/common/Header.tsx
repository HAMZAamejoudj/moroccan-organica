"use client";

import {
    Menu,
    X,
    ChevronDown,
    ChevronRight,
    ChevronLeft,
    ArrowRight,
    ArrowLeft,
    ShoppingBag
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { benefitsData } from "@/data/benefits";
import { getLocalizedHref } from "@/lib/utils";
import { groupProductsForNavbar } from "@/data/categories";

const LanguageSwitcher = dynamic(() => import("./LanguageSwitcher"), {
    ssr: false,
});

const CartDrawer = dynamic(() => import("@/components/shop/CartDrawer"), {
    ssr: false,
});

type Dict = Record<string, unknown>;

interface HeaderProps {
    dict: Dict;
    lang: string;
    topProducts?: any[];
}

const Header = ({ dict, lang, topProducts = [] }: HeaderProps) => {
    const pathname = usePathname() || "/";
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
    const [activeCategory, setActiveCategory] = useState<string>('cat_natural_oils');
    const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const isRTL = lang === 'ar';
    const t = (key: string): string => {
        const keys = key.split('.');
        let value: unknown = dict;
        for (const k of keys) {
            value = (value as Dict | undefined)?.[k];
        }
        return typeof value === 'string' ? value : key;
    };

    // Group top products into the 5 Main Categories
    const categorizedMenu = useMemo(() => {
        return groupProductsForNavbar(topProducts, lang);
    }, [topProducts, lang]);

    const activeGroup = categorizedMenu.find(c => c.id === activeCategory) || categorizedMenu[0];

    const benefitsDropdownItems = [
        ...benefitsData.map(benefit => {
            let name = benefit.title;
            if (isRTL && benefit.title_ar) {
                name = benefit.title_ar;
            } else if (lang === 'fr' && benefit.title_fr) {
                name = benefit.title_fr;
            }
            return {
                name,
                href: getLocalizedHref(`/organica/${benefit.slug}`, lang)
            };
        })
    ];

    const navLinks = [
        {
            name: t('nav.products'),
            href: getLocalizedHref('/wholesale-of-moroccan-skincare', lang),
            isRoute: true,
            hasDropdown: true,
            isMegaMenu: true,
            title: "Products"
        },
        { name: t('nav.about'), href: getLocalizedHref('/organica/about-organica-group-sarl', lang), isRoute: true, title: t('nav.aboutTitle') || "About our company" },
        { name: t('nav.blog'), href: getLocalizedHref('/blog', lang), isRoute: true, title: "Blog" },
        { name: t('nav.privateLabel'), href: getLocalizedHref('/organica/argan-oil-private-label-manufacturer', lang), isRoute: true, title: "Private label" },
        { name: t('nav.benefits'), href: getLocalizedHref('/organica/Benefits-Using-Natural-Beauty-Products', lang), isRoute: true, hasDropdown: true, isMegaMenu: false, dropdownItems: benefitsDropdownItems, title: "Benefits" },
        { name: t('nav.shop'), href: getLocalizedHref('/shop', lang), isRoute: true, title: "Shop" },
        { name: t('nav.contact'), href: getLocalizedHref('/contact', lang), isRoute: true, title: "Get in touch" },
    ];

    const socialLinks = [
        {
            href: "https://www.facebook.com/moroccanorganica/", label: "Facebook", color: "#1877F2", icon: (className: string) => (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14-2.8 0-4.632 1.6-4.632 4.757V9.5h-3.2v4h3.2v9h4.8v-9z" />
                </svg>
            )
        },
        {
            href: "https://www.instagram.com/moroccanorganic/", label: "Instagram", color: "#E4405F", icon: (className: string) => (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
            )
        },
        {
            href: "https://wa.me/212648273228", label: "WhatsApp", color: "#25D366", icon: (className: string) => (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
            )
        },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-2.5 pointer-events-none">
            <div
                className={`pointer-events-auto relative mx-auto max-w-[1480px] transition-all duration-300 border border-emerald-400/20 rounded-2xl ${isScrolled
                    ? "shadow-[0_12px_32px_-10px_rgba(0,0,0,0.75)]"
                    : "shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)]"
                    }`}
                style={{
                    background:
                        "linear-gradient(90deg, rgba(10,19,13,0.97) 0%, rgba(16,32,21,0.96) 50%, rgba(10,19,13,0.97) 100%)",
                    backdropFilter: "blur(14px)",
                }}
            >
                {/* Subtle luxury top & bottom hairline accents */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
                >
                    <div
                        className="absolute inset-x-10 top-0 h-px"
                        style={{ background: "linear-gradient(90deg, transparent, rgba(212,162,89,0.28), rgba(74,222,128,0.28), transparent)" }}
                    />
                    <div
                        className="absolute inset-x-10 bottom-0 h-px"
                        style={{ background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.4), rgba(212,162,89,0.25), transparent)" }}
                    />
                </div>

                <div className="relative z-10 px-4 lg:px-6 2xl:px-8">
                <div className="flex items-center justify-between gap-4 xl:gap-5 2xl:gap-8 h-[68px] lg:h-[72px]">
                    {/* Group 1 (Left): Logo */}
                    <Link prefetch={false} href={getLocalizedHref('/', lang)} className="flex items-center cursor-pointer shrink-0">
                        <Image
                            src="/images/logo.webp"
                            alt="Moroccan Organica"
                            title="Moroccan Organica - Organic Beauty Products"
                            width={220}
                            height={52}
                            priority
                            className="h-9 lg:h-10 2xl:h-11 w-auto max-w-[180px] 2xl:max-w-[215px] object-contain"
                        />
                    </Link>

                    {/* Group 2 (Center): Desktop Navigation */}
                    <nav className="hidden xl:flex flex-1 items-center justify-center gap-1.5 xl:gap-2.5 2xl:gap-5 min-w-0">
                        {navLinks.map((link) => {
                            const isShop = link.href === getLocalizedHref('/shop', lang);
                            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);

                            return (
                            <div
                                key={link.href + link.name}
                                className="relative shrink-0"
                                onMouseEnter={() => link.hasDropdown && setOpenDropdown(link.name)}
                                onMouseLeave={() => setOpenDropdown(null)}
                            >
                                <Link prefetch={false}
                                    href={link.href}
                                    title={link.title}
                                    className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 text-[12.5px] xl:text-[13px] 2xl:text-[14px] font-semibold uppercase tracking-wide transition-all duration-200 cursor-pointer ${
                                        isShop
                                            ? "rounded-full px-4 py-1.5 text-[#14281b] font-bold shadow-[0_2px_12px_rgba(212,168,79,0.35)] hover:brightness-105"
                                            : isActive
                                                ? "rounded-xl px-2.5 2xl:px-3.5 py-1.5 bg-[#1a3d1f]/80 text-white border border-[#4ade80]/45 shadow-[0_0_12px_rgba(74,222,128,0.25)]"
                                                : "rounded-xl px-2.5 2xl:px-3.5 py-1.5 text-white/90 hover:text-white hover:bg-white/5 border border-transparent"
                                    } ${isRTL ? 'flex-row-reverse' : ''}`}
                                    style={
                                        isShop
                                            ? { background: "linear-gradient(135deg, #ecd086 0%, #d4a84f 55%, #c29136 100%)" }
                                            : undefined
                                    }
                                >
                                    {isShop && <ShoppingBag className="w-4 h-4 shrink-0 text-[#14281b]" strokeWidth={2.2} />}
                                    <span>{link.name}</span>
                                    {link.hasDropdown && (
                                        <ChevronDown
                                            className={`w-3.5 h-3.5 shrink-0 opacity-75 transition-transform duration-200 ${openDropdown === link.name ? 'rotate-180' : ''}`}
                                        />
                                    )}
                                </Link>

                                {/* PRODUCTS MEGA MENU DROPDOWN */}
                                {link.hasDropdown && link.isMegaMenu && openDropdown === link.name && (
                                    <div
                                        className={`absolute top-full pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-200 ${
                                            isRTL
                                                ? 'right-0 xl:-right-44 2xl:-right-52'
                                                : 'left-0 xl:-left-44 2xl:-left-52'
                                        }`}
                                    >
                                        <div
                                            className="border border-emerald-400/20 rounded-2xl shadow-2xl overflow-hidden w-[900px] xl:w-[980px] 2xl:w-[1060px] max-w-[calc(100vw-48px)] backdrop-blur-xl"
                                            style={{
                                                background: "linear-gradient(135deg, rgba(10,19,13,0.98) 0%, rgba(16,32,21,0.97) 100%)",
                                            }}
                                        >
                                            <div className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                                                {/* Left Column: Categories List */}
                                                <div className="w-80 2xl:w-88 flex-shrink-0 bg-black/40 border-r border-border/10 p-4 space-y-1.5">
                                                    <div className={`px-3 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground ${isRTL ? 'text-right' : 'text-left'}`}>
                                                        {lang === 'ar' ? 'الفئات الرئيسية' : lang === 'fr' ? 'Catégories Principales' : 'Main Categories'}
                                                    </div>

                                                    {categorizedMenu.map((cat) => {
                                                        const isSelected = activeCategory === cat.id;
                                                        return (
                                                            <div
                                                                key={cat.id}
                                                                onMouseEnter={() => setActiveCategory(cat.id)}
                                                                className={`group flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all duration-150 ${isSelected
                                                                    ? 'bg-primary/20 text-white font-semibold shadow-sm border border-primary/40'
                                                                    : 'text-gray-300 hover:text-white hover:bg-white/5 border border-transparent'
                                                                    } ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}
                                                            >
                                                                <span className="text-sm 2xl:text-base font-semibold leading-tight">
                                                                    {cat.name}
                                                                </span>

                                                                {isRTL ? (
                                                                    <ChevronLeft className={`w-4 h-4 transition-transform ${isSelected ? 'text-primary transform -translate-x-0.5' : 'text-gray-500 opacity-60'}`} />
                                                                ) : (
                                                                    <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-primary transform translate-x-0.5' : 'text-gray-500 opacity-60'}`} />
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>

                                                {/* Right Column: Products of Active Category */}
                                                <div className="flex-1 p-6 2xl:p-7 overflow-y-auto max-h-[520px] 2xl:max-h-[580px] bg-secondary/30 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                                                    {/* Active Category Header */}
                                                    <div className={`flex items-center justify-between pb-3.5 mb-4 border-b border-border/10 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                                        <div className={isRTL ? 'text-right' : 'text-left'}>
                                                            <h4 className="text-base 2xl:text-lg font-bold text-white tracking-wide">
                                                                {activeGroup?.name}
                                                            </h4>
                                                        </div>
                                                        <Link prefetch={false}
                                                            href={getLocalizedHref(`/wholesale-of-moroccan-skincare?category=${activeGroup?.slug}`, lang)}
                                                            onClick={() => setOpenDropdown(null)}
                                                            className={`text-xs 2xl:text-sm font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}
                                                        >
                                                            <span>{lang === 'ar' ? 'عرض في الكتالوج' : lang === 'fr' ? 'Voir dans le catalogue' : 'View in catalog'}</span>
                                                            {isRTL ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                                                        </Link>
                                                    </div>

                                                    {/* Products Grid directly (Clean & Simple) */}
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 2xl:gap-3.5">
                                                        {activeGroup?.allProducts.map((prod) => (
                                                            <Link prefetch={false}
                                                                key={prod.slug}
                                                                href={getLocalizedHref(prod.href, lang)}
                                                                onClick={() => setOpenDropdown(null)}
                                                                className={`group flex items-center gap-3 p-2.5 2xl:p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.08] border border-white/5 hover:border-primary/40 transition-all duration-150 ${isRTL ? 'text-right' : 'text-left'}`}
                                                            >
                                                                {prod.image ? (
                                                                    <div className="relative w-14 h-14 2xl:w-16 2xl:h-16 rounded-lg overflow-hidden bg-black/40 flex-shrink-0 border border-border/20 shadow-sm">
                                                                        <Image
                                                                            src={prod.image}
                                                                            alt={prod.name}
                                                                            fill
                                                                            sizes="64px"
                                                                            className="object-cover group-hover:scale-105 transition-transform duration-200"
                                                                        />
                                                                    </div>
                                                                ) : (
                                                                    <div className="w-14 h-14 2xl:w-16 2xl:h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold text-xs">
                                                                        MO
                                                                    </div>
                                                                )}
                                                                <span className="text-xs 2xl:text-sm font-semibold text-gray-100 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                                                                    {prod.name}
                                                                </span>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Bottom Bar */}
                                            <div className={`px-6 py-3.5 bg-black/60 border-t border-border/10 flex items-center justify-between text-xs 2xl:text-sm text-muted-foreground ${isRTL ? 'flex-row-reverse' : ''}`}>
                                                <span>
                                                    {lang === 'ar' ? 'مستحضرات تجميل مغربية عضوية 100% معتمدة بالجملة' : lang === 'fr' ? 'Cosmétiques marocains 100% bio et certifiés pour la vente en gros' : '100% Certified organic Moroccan cosmetics available for wholesale & bulk'}
                                                </span>
                                                <Link prefetch={false}
                                                    href={getLocalizedHref('/wholesale-of-moroccan-skincare', lang)}
                                                    onClick={() => setOpenDropdown(null)}
                                                    className="font-bold text-primary hover:underline flex items-center gap-1"
                                                >
                                                    <span>{lang === 'ar' ? 'عرض الكتالوج الكامل ←' : lang === 'fr' ? 'Catalogue complet de gros →' : 'Explore Full Wholesale Range →'}</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* STANDARD DROPDOWN (Benefits - 2-column grid) */}
                                {link.hasDropdown && !link.isMegaMenu && openDropdown === link.name && (
                                    <div
                                        className={`absolute top-full pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-200 ${isRTL ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}
                                    >
                                        <div
                                            className="border border-emerald-400/20 rounded-2xl shadow-2xl w-[560px] lg:w-[640px] max-w-[calc(100vw-48px)] p-4 backdrop-blur-xl"
                                            style={{
                                                background: "linear-gradient(135deg, rgba(10,19,13,0.98) 0%, rgba(16,32,21,0.97) 100%)",
                                            }}
                                        >
                                            <div className="grid grid-cols-2 gap-2">
                                                {link.dropdownItems?.map((item) => (
                                                    <Link prefetch={false}
                                                        key={`${item.href}-${item.name}`}
                                                        href={item.href}
                                                        onClick={() => setOpenDropdown(null)}
                                                        className={`block px-3.5 py-2.5 rounded-xl text-sm text-gray-200 hover:text-white hover:bg-emerald-500/15 border border-transparent hover:border-emerald-400/25 transition-all duration-150 cursor-pointer ${isRTL ? 'text-right' : 'text-left'}`}
                                                    >
                                                        {item.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            );
                        })}
                    </nav>

                    {/* Group 3 (Right): Utilities */}
                    <div className="hidden xl:flex items-center shrink-0 gap-2.5 2xl:gap-4 pl-3.5 2xl:pl-5 border-l border-emerald-400/20">
                        <LanguageSwitcher />
                        <CartDrawer isRTL={isRTL} lang={lang} />
                        <div className="flex items-center gap-2">
                            {socialLinks.map((social) => (
                                <Link prefetch={false}
                                    key={social.href}
                                    href={social.href}
                                    target="_blank"
                                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-white/10"
                                    aria-label={social.label}
                                    title={social.label}
                                    style={{ color: social.color }}
                                >
                                    {social.icon("w-[18px] h-[18px]")}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex xl:hidden items-center gap-2">
                        <LanguageSwitcher onSelect={() => setIsMenuOpen(false)} />
                        <CartDrawer isRTL={isRTL} lang={lang} />
                        <button
                            className="p-2 text-white cursor-pointer hover:bg-white/10 rounded-lg transition-colors"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <nav className="xl:hidden py-6 border-t border-border/10 bg-secondary/98 h-[calc(100vh-64px)] overflow-y-auto animate-in fade-in slide-in-from-right-5 duration-300">
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <div key={link.href + link.name}>
                                    {link.hasDropdown ? (
                                        <div>
                                            <button
                                                onClick={() => setOpenMobileDropdown(openMobileDropdown === link.name ? null : link.name)}
                                                className={`w-full flex items-center justify-between text-sm font-medium text-white uppercase tracking-wide hover:text-primary transition-colors duration-200 py-2 cursor-pointer ${isRTL ? 'flex-row-reverse' : ''}`}
                                            >
                                                {link.name}
                                                <ChevronDown
                                                    className={`w-4 h-4 transition-transform duration-200 ${openMobileDropdown === link.name ? 'rotate-180' : ''}`}
                                                />
                                            </button>

                                            {/* Mobile Mega Dropdown for Products */}
                                            {link.isMegaMenu && (
                                                <div
                                                    className={`transition-all duration-300 ease-in-out ${openMobileDropdown === link.name ? 'max-h-[600px] overflow-y-auto opacity-100' : 'max-h-0 overflow-hidden opacity-0'
                                                        }`}
                                                >
                                                    <div className={`space-y-1.5 py-2 ${isRTL ? 'pr-3' : 'pl-3'}`}>
                                                        {categorizedMenu.map((group) => {
                                                            const isCatOpen = openMobileCategory === group.id;
                                                            return (
                                                                <div key={group.id} className="border-b border-border/10 last:border-b-0 py-1">
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => setOpenMobileCategory(isCatOpen ? null : group.id)}
                                                                        className={`w-full flex items-center justify-between py-2 text-xs font-semibold text-gray-200 hover:text-primary transition-colors ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}
                                                                    >
                                                                        <span className="text-xs font-semibold">
                                                                            {group.name}
                                                                        </span>
                                                                        <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${isCatOpen ? 'rotate-180 text-primary' : ''}`} />
                                                                    </button>

                                                                    {isCatOpen && (
                                                                        <div className={`space-y-1.5 py-2 ${isRTL ? 'pr-3' : 'pl-3'}`}>
                                                                            {group.allProducts.map((prod) => (
                                                                                <Link prefetch={false}
                                                                                    key={prod.slug}
                                                                                    href={getLocalizedHref(prod.href, lang)}
                                                                                    onClick={() => setIsMenuOpen(false)}
                                                                                    className={`block py-1 text-xs text-gray-300 hover:text-primary transition-colors ${isRTL ? 'text-right' : 'text-left'}`}
                                                                                >
                                                                                    {prod.name}
                                                                                </Link>
                                                                            ))}
                                                                            <Link prefetch={false}
                                                                                href={getLocalizedHref(`/wholesale-of-moroccan-skincare?category=${group.slug}`, lang)}
                                                                                onClick={() => setIsMenuOpen(false)}
                                                                                className={`inline-flex items-center gap-1 text-[11px] font-semibold text-primary underline pt-1 ${isRTL ? 'flex-row-reverse' : ''}`}
                                                                            >
                                                                                <span>{lang === 'ar' ? 'عرض كل منتجات الفئة' : lang === 'fr' ? 'Voir tous les produits de cette catégorie' : 'View all category products'}</span>
                                                                                {isRTL ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                                                                            </Link>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            );
                                                        })}

                                                        <Link prefetch={false}
                                                            href={getLocalizedHref('/wholesale-of-moroccan-skincare', lang)}
                                                            onClick={() => setIsMenuOpen(false)}
                                                            className="block text-center mt-3 py-2 px-3 rounded-md bg-primary/20 text-primary text-xs font-bold hover:bg-primary/30 transition-colors"
                                                        >
                                                            {lang === 'ar' ? 'تصفح دليل منتجات الجملة بالكامل' : lang === 'fr' ? 'Explorer tout le catalogue de gros' : 'Explore Full Wholesale Catalog'}
                                                        </Link>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Mobile Standard Dropdown (Benefits) */}
                                            {!link.isMegaMenu && (
                                                <div
                                                    className={`transition-all duration-300 ease-in-out ${openMobileDropdown === link.name ? 'max-h-[300px] overflow-y-auto opacity-100' : 'max-h-0 overflow-hidden opacity-0'
                                                        }`}
                                                >
                                                    <div className={`flex flex-col gap-1 py-2 ${isRTL ? 'pr-4' : 'pl-4'}`}>
                                                        {link.dropdownItems?.map((item) => (
                                                            <Link prefetch={false}
                                                                key={`${item.href}-${item.name}`}
                                                                href={item.href}
                                                                className={`text-sm text-gray-400 hover:text-primary transition-colors duration-150 py-1.5 cursor-pointer ${isRTL ? 'text-right' : 'text-left'}`}
                                                                onClick={() => setIsMenuOpen(false)}
                                                            >
                                                                {item.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <Link prefetch={false}
                                            href={link.href}
                                            title={link.title}
                                            className={`flex items-center gap-1 text-sm font-medium text-white uppercase tracking-wide hover:text-primary transition-colors duration-200 py-2 cursor-pointer ${isRTL ? 'flex-row-reverse justify-end' : ''}`}
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            ))}

                            {/* Mobile Utilities */}
                            <div className={`flex flex-col gap-6 pt-6 mt-4 border-t border-border/10 ${isRTL ? 'items-end' : 'items-start'}`}>
                                <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                    <LanguageSwitcher onSelect={() => setIsMenuOpen(false)} />
                                </div>
                                <div className="flex items-center gap-3">
                                    {socialLinks.map((social) => (
                                        <Link prefetch={false}
                                            key={social.href}
                                            href={social.href}
                                            target="_blank"
                                            className="w-11 h-11 flex items-center justify-center transition-transform duration-200 hover:scale-105"
                                            aria-label={social.label}
                                            title={social.label}
                                            onClick={() => setIsMenuOpen(false)}
                                            style={{ color: social.color }}
                                        >
                                            {social.icon("w-5 h-5")}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </nav>
                )}
                </div>
            </div>
        </header>
    );
};

export default Header;
