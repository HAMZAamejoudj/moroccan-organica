import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getDictionary } from "@/lib/dictionaries";
import { getProducts } from "@/actions/product.actions";
import { getCategories } from "@/actions/category.actions";
import { ShopPageClient } from "./ShopPageClient";
import { shopProducts, shopCategories } from "@/data/shop-products";
import { ShopProductDB, CategoryDB } from "@/types/product";
import { getStaticPageBySystemName, getGlobalSeoSettings } from "@/lib/queries";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";
import { collectionPageSchema, breadcrumbSchema, renderSchemas } from "@/lib/seo/schemas";

export const SHOP_PRODUCTS_PER_PAGE = 9;

export const SHOP_META_DEFAULTS = {
    en: {
        title: "Wholesale Moroccan Cosmetics Shop | Bulk Argan Oil, Black Soap & Hydrosols",
        description: "Buy wholesale Moroccan Argan oil, black soap, essential oils, hydrosols & botanical powders in bulk directly from Morocco. Certified organic & private label ready.",
        directoryTitle: "Complete Wholesale Product Catalog Index",
    },
    fr: {
        title: "Boutique Cosmétiques Marocains en Gros | Huile d’Argan, Savon Noir & Hydrolats",
        description: "Achetez en gros huile d’argan bio, savon noir, huiles essentielles, hydrolats et poudres botaniques directement du Maroc. Vrac et marque blanche certifiés.",
        directoryTitle: "Index Complet du Catalogue Grossiste",
    },
    ar: {
        title: "متجر المنتجات المغربية بالجملة | زيت الأركان والصابون البلدي والمقطرات",
        description: "تسوق بالجملة زيت الأركان المغربي العضوي، الصابون البلدي، الزيوت الأساسية، المقطرات والمساحيق الطبيعية مباشرة من المصنع بالمغرب مع التصدير والعلامة الخاصة.",
        directoryTitle: "الفهرس الكامل لمنتجات المتجر بالجملة",
    },
} as const;

function isValidMetaText(val: string | null | undefined, minLength: number): val is string {
    if (!val || typeof val !== 'string') return false;
    const cleaned = val.trim();
    if (!cleaned || /^\.+$/.test(cleaned) || cleaned.length < minLength) return false;
    return true;
}

function clampMetaDescription(text: string, maxLength = 160): string {
    const cleaned = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (cleaned.length <= maxLength) return cleaned;
    const sliced = cleaned.slice(0, maxLength - 1);
    const lastSpace = sliced.lastIndexOf(' ');
    return (lastSpace > maxLength * 0.7 ? sliced.slice(0, lastSpace) : sliced).trim() + '…';
}

export async function buildShopMetadata(lang: string, pageNumber = 1): Promise<Metadata> {
    const page = await getStaticPageBySystemName('SHOP', lang);
    const globalSeo = await getGlobalSeoSettings(lang);
    const defaults = SHOP_META_DEFAULTS[(lang as keyof typeof SHOP_META_DEFAULTS)] || SHOP_META_DEFAULTS.en;

    const baseTitle = isValidMetaText(page?.translation?.metaTitle, 20) ? page!.translation!.metaTitle! : defaults.title;
    const title = pageNumber > 1
        ? `${baseTitle} — ${lang === 'ar' ? `الصفحة ${pageNumber}` : `Page ${pageNumber}`}`
        : baseTitle;
    const description = isValidMetaText(page?.translation?.metaDesc, 70)
        ? clampMetaDescription(page!.translation!.metaDesc!)
        : defaults.description;
    const keywords = page?.translation?.keywords || globalSeo?.translation?.defaultKeywords || "";

    const pathWithPage = pageNumber > 1 ? `/shop?page=${pageNumber}` : '/shop';
    const customCanonical = pageNumber > 1 ? null : page?.translation?.canonical;

    return {
        title,
        description,
        keywords,
        openGraph: {
            title,
            description,
            images: page?.translation?.ogImage ? [page.translation.ogImage] : (globalSeo?.ogImage ? [globalSeo.ogImage] : []),
            url: `https://www.moroccanorganica.com${getLocalizedHref(pathWithPage, lang)}`,
        },
        alternates: buildAlternates(pathWithPage, lang, customCanonical),
    };
}

export async function loadShopCatalogData(lang: string): Promise<{
    slimProducts: ShopProductDB[];
    categories: CategoryDB[];
    totalPages: number;
}> {
    let products: ShopProductDB[] = [];
    let categories: CategoryDB[] = [];

    try {
        const [productsResult, categoriesResult] = await Promise.all([
            getProducts({ isAvailable: true, placement: 'shop', lang: lang as any, limit: 500 }),
            getCategories(),
        ]);

        products = productsResult.products;
        categories = categoriesResult;
    } catch (error) {
        console.error('Error fetching from database, using static data:', error);
    }

    if (products.length === 0) {
        products = shopProducts.map(p => ({
            id: p.id,
            slug: p.slug,
            category: p.category,
            categorySlug: p.category.toLowerCase().replace(/\s+/g, '-'),
            image: p.image,
            gallery: p.gallery || [],
            badge: p.badge,
            volume: p.volume,
            name: p.name,
            nameAr: p.nameAr,
            nameFr: p.name,
            description: p.description,
            descriptionAr: p.descriptionAr,
            descriptionFr: p.description,
            h1: p.name,
            h1Ar: p.nameAr,
            h1Fr: p.name,
            details: '',
            detailsAr: '',
            detailsFr: '',
            notes: p.notes,
            price: p.price,
            stock: p.stockQuantity || 100,
            isAvailable: true,
            isFeatured: p.badge === 'bestseller',
            isTopSale: false,
            placement: 'shop' as const,
            sku: p.id,
            variants: [],
            metaTitle: '',
            metaDesc: '',
            keywords: '',
        }));

        categories = shopCategories.map(c => ({
            id: c.id,
            image: null,
            name: c.name,
            nameAr: c.name,
            nameFr: c.name,
            slug: c.slug,
            slugAr: c.slug,
            slugFr: c.slug,
        }));
    }

    // Strip heavy detail/SEO fields AND unused locale strings not rendered on the active locale
    // to shrink the SSR/ISR HTML & RSC payload significantly on /shop, /fr/shop, and /ar/shop.
    const slimProducts: ShopProductDB[] = products.map((p) => {
        const activeName = lang === 'ar' ? (p.nameAr || p.name) : lang === 'fr' ? (p.nameFr || p.name) : p.name;
        const activeDesc = (lang === 'ar' ? (p.descriptionAr || p.description) : lang === 'fr' ? (p.descriptionFr || p.description) : p.description) || '';
        return {
            ...p,
            gallery: [],
            variants: [],
            details: '',
            detailsAr: '',
            detailsFr: '',
            h1: '',
            h1Ar: '',
            h1Fr: '',
            metaTitle: '',
            metaDesc: '',
            keywords: '',
            ogImage: undefined,
            canonical: undefined,
            name: activeName,
            nameAr: lang === 'ar' ? activeName : '',
            nameFr: lang === 'fr' ? activeName : '',
            description: activeDesc.slice(0, 260),
            descriptionAr: lang === 'ar' ? activeDesc.slice(0, 260) : '',
            descriptionFr: lang === 'fr' ? activeDesc.slice(0, 260) : '',
        };
    });

    const totalPages = Math.max(1, Math.ceil(slimProducts.length / SHOP_PRODUCTS_PER_PAGE));
    return { slimProducts, categories, totalPages };
}

export async function renderShopPage(lang: string, pageNumber = 1) {
    const [dict, { slimProducts, categories, totalPages }] = await Promise.all([
        getDictionary(lang, 'shop') as Promise<Record<string, unknown>>,
        loadShopCatalogData(lang),
    ]);

    if (pageNumber < 1 || pageNumber > totalPages) {
        notFound();
    }

    const shopDefaults = SHOP_META_DEFAULTS[(lang as keyof typeof SHOP_META_DEFAULTS)] || SHOP_META_DEFAULTS.en;
    const pathWithPage = pageNumber > 1 ? `/shop?page=${pageNumber}` : '/shop';
    const shopUrl = `https://www.moroccanorganica.com${getLocalizedHref(pathWithPage, lang)}`;
    const homeLabel = lang === 'ar' ? 'الصفحة الرئيسية' : lang === 'fr' ? 'Accueil' : 'Home';
    const shopLabel = lang === 'ar' ? 'المتجر' : lang === 'fr' ? 'Boutique' : 'Shop';

    const pageSlice = pageNumber > 1
        ? slimProducts.slice((pageNumber - 1) * SHOP_PRODUCTS_PER_PAGE, pageNumber * SHOP_PRODUCTS_PER_PAGE)
        : slimProducts;

    const collectionProducts = pageSlice.map((p) => ({
        name: lang === 'ar' ? (p.nameAr || p.name) : lang === 'fr' ? (p.nameFr || p.name) : p.name,
        url: `https://www.moroccanorganica.com${getLocalizedHref(`/shop/${p.slug}`, lang)}`,
        image: p.image,
        price: p.price,
    }));

    const collectionTitle = pageNumber > 1
        ? `${shopDefaults.title} — ${lang === 'ar' ? `الصفحة ${pageNumber}` : `Page ${pageNumber}`}`
        : shopDefaults.title;

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: renderSchemas(
                        collectionPageSchema(collectionTitle, shopDefaults.description, shopUrl, collectionProducts),
                        breadcrumbSchema([
                            { name: homeLabel, url: `https://www.moroccanorganica.com${getLocalizedHref('/', lang)}` },
                            { name: shopLabel, url: `https://www.moroccanorganica.com${getLocalizedHref('/shop', lang)}` },
                        ])
                    ),
                }}
            />
            <ShopPageClient
                lang={lang}
                initialProducts={slimProducts}
                categories={categories}
                dict={dict}
                initialPage={pageNumber}
            />
            {/* Crawlable Wholesale Product Index — ensures 100% of paginated shop products have direct internal links for Googlebot */}
            {slimProducts.length > 0 && (
                <section className="bg-slate-50/70 border-t border-slate-200/70 py-8">
                    <div className="container mx-auto px-4">
                        <details className="group rounded-xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-2xs">
                            <summary className="cursor-pointer list-none flex items-center justify-between text-sm font-semibold text-slate-700 hover:text-primary transition-colors">
                                <span>{shopDefaults.directoryTitle} ({slimProducts.length})</span>
                                <span className="text-xs text-slate-400 group-open:rotate-180 transition-transform">▼</span>
                            </summary>
                            <nav aria-label={shopDefaults.directoryTitle} className="mt-4 pt-4 border-t border-slate-100">
                                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2 text-xs text-slate-600">
                                    {slimProducts.map((p) => {
                                        const pName = lang === 'ar' ? (p.nameAr || p.name) : lang === 'fr' ? (p.nameFr || p.name) : p.name;
                                        return (
                                            <li key={p.id} className="truncate">
                                                <Link
                                                    href={getLocalizedHref(`/shop/${p.slug}`, lang)}
                                                    prefetch={false}
                                                    className="hover:text-primary hover:underline transition-colors"
                                                >
                                                    {pName}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </nav>
                        </details>
                    </div>
                </section>
            )}
        </>
    );
}
