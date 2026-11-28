import { getDictionary } from "@/lib/dictionaries";
import { getProducts } from "@/actions/product.actions";
import { getCategories } from "@/actions/category.actions";
import { ShopPageClient } from "./ShopPageClient";
import { shopProducts, shopCategories } from "@/data/shop-products";
import { ShopProductDB, CategoryDB } from "@/types/product";
import { getStaticPageBySystemName, getGlobalSeoSettings } from "@/lib/queries";
import { Metadata } from "next";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";
import { collectionPageSchema, breadcrumbSchema, renderSchemas } from "@/lib/seo/schemas";

type Params = Promise<{ lang: string }>;

const SHOP_META_DEFAULTS = {
    en: {
        title: "Shop Moroccan Organica - Premium Wholesale",
        description: "Browse our collection of premium organic Moroccan products.",
    },
    fr: {
        title: "Boutique Moroccan Organica - Vente en Gros Premium",
        description: "Découvrez notre collection de produits cosmétiques bio marocains de première qualité.",
    },
    ar: {
        title: "متجر موروكان أورغانيكا - بيع بالجملة بريميوم",
        description: "تصفح مجموعتنا المميزة من المنتجات المغربية العضوية الفاخرة.",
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

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { lang } = await params;
    const page = await getStaticPageBySystemName('SHOP', lang);
    const globalSeo = await getGlobalSeoSettings(lang);
    const defaults = SHOP_META_DEFAULTS[(lang as keyof typeof SHOP_META_DEFAULTS)] || SHOP_META_DEFAULTS.en;

    const title = defaults.title;
    const description = defaults.description;
    const keywords = page?.translation?.keywords || globalSeo?.translation?.defaultKeywords || "";

    return {
        title: title,
        description: description,
        keywords: keywords,
        openGraph: {
            title: title,
            description: description,
            images: page?.translation?.ogImage ? [page.translation.ogImage] : (globalSeo?.ogImage ? [globalSeo.ogImage] : []),
            url: `https://www.moroccanorganica.com${getLocalizedHref('/shop', lang)}`,
        },
        alternates: buildAlternates('/shop', lang, page?.translation?.canonical),
    };
}

export default async function ShopPage({ params }: { params: Params }) {
    const { lang } = await params;
    const dict = await getDictionary(lang, 'shop') as any;

    // Try to fetch from database first, fallback to static data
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

    // If no products from DB, use static data as fallback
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

    // Strip heavy detail/SEO fields not rendered on the shop listing grid
    // to shrink the SSR/ISR HTML & RSC payload from ~1.35 MB down to ~150 KB.
    const slimProducts: ShopProductDB[] = products.map((p) => ({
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
        description: p.description ? p.description.slice(0, 260) : '',
        descriptionAr: p.descriptionAr ? p.descriptionAr.slice(0, 260) : '',
        descriptionFr: p.descriptionFr ? p.descriptionFr.slice(0, 260) : '',
    }));

    const shopDefaults = SHOP_META_DEFAULTS[(lang as keyof typeof SHOP_META_DEFAULTS)] || SHOP_META_DEFAULTS.en;
    const shopUrl = `https://www.moroccanorganica.com${getLocalizedHref('/shop', lang)}`;
    const homeLabel = lang === 'ar' ? 'الصفحة الرئيسية' : lang === 'fr' ? 'Accueil' : 'Home';
    const shopLabel = lang === 'ar' ? 'المتجر' : lang === 'fr' ? 'Boutique' : 'Shop';

    const collectionProducts = slimProducts.slice(0, 30).map((p) => ({
        name: lang === 'ar' ? (p.nameAr || p.name) : lang === 'fr' ? (p.nameFr || p.name) : p.name,
        url: `https://www.moroccanorganica.com${getLocalizedHref(`/shop/${p.slug}`, lang)}`,
        image: p.image,
        price: p.price,
    }));

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: renderSchemas(
                        collectionPageSchema(shopDefaults.title, shopDefaults.description, shopUrl, collectionProducts),
                        breadcrumbSchema([
                            { name: homeLabel, url: `https://www.moroccanorganica.com${getLocalizedHref('/', lang)}` },
                            { name: shopLabel, url: shopUrl },
                        ])
                    ),
                }}
            />
            <ShopPageClient
                lang={lang}
                initialProducts={slimProducts}
                categories={categories}
                dict={dict as Record<string, unknown>}
            />
        </>
    );
}
