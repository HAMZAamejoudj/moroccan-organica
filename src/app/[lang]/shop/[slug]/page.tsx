import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { getProductBySlug as getProductBySlugStatic, shopProducts } from "@/data/shop-products";
import { getProductBySlug, getRelatedProducts, getProducts } from "@/actions/product.actions";
import { getGlobalSeoSettings } from "@/lib/queries";
import { Metadata } from "next";
import { ProductImageGallery } from "@/components/shop/ProductImageGallery";
import ProductPurchaseSection from "@/components/shop/ProductPurchaseSection";
import { ShopProductDB } from "@/types/product";
import { HtmlContent } from "@/components/common/HtmlContent";
import { getLocalizedHref } from "@/lib/utils";
import { productSchema, breadcrumbSchema, renderSchemas } from "@/lib/seo/schemas";
import { buildLocalizedAlternates } from "@/lib/seo/alternates";
import Script from "next/script";
import { supabase } from "@/lib/supabase";

export const revalidate = 2592000; // 30 days ISR (on-demand revalidation handles edits)
export const dynamicParams = true;

export async function generateStaticParams() {
    try {
        const { data: products } = await supabase
            .from('Product')
            .select('placement, translations:ProductTranslation(slug, language)')
            .eq('isAvailable', true)
            .eq('placement', 'shop');

        if (!products) return [];

        const params: { lang: string; slug: string }[] = [];
        for (const p of products) {
            for (const t of (p.translations as any[]) || []) {
                if (t.slug && t.language) {
                    params.push({ lang: t.language, slug: t.slug });
                }
            }
        }
        return params;
    } catch (e) {
        console.error('Failed to generate static params for shop products:', e);
        return [];
    }
}

const copy = {
    en: {
        breadcrumbHome: "Shop",
        specs: "Specifications",
        highlights: "Highlights",
        requestQuote: "Request Wholesale Quote",
        whatsapp: "Chat on WhatsApp",
        descriptionTitle: "Product Story",
        relatedTitle: "More from this collection",
        badgeFeatured: "Top Seller",
        volume: "Size",
        category: "Category",
        price: "Price",
        certification: "Certification",
        fulfillment: "Fulfillment",
        fulfillmentValue: "Ships within 3-7 business days",
        certificationValue: "Batch documentation (COA & SDS) available upon request. Wholesale supply & private label from Marrakech, Morocco.",
        backToShop: "Back to shop",
        viewDetails: "View Details",
        addToCart: "Add to Cart",
    },
    ar: {
        breadcrumbHome: "المتجر",
        specs: "المواصفات",
        highlights: "أبرز المزايا",
        requestQuote: "طلب عرض أسعار بالجملة",
        whatsapp: "الدردشة عبر واتساب",
        descriptionTitle: "قصة المنتج",
        relatedTitle: "منتجات أخرى من نفس المجموعة",
        badgeFeatured: "الأكثر طلباً",
        volume: "الحجم",
        category: "الفئة",
        price: "السعر",
        certification: "الشهادات",
        fulfillment: "التجهيز والشحن",
        fulfillmentValue: "الشحن خلال 3 - 7 أيام عمل",
        certificationValue: "وثائق الدفعة (COA و SDS) متوفرة عند الطلب. توريد بالجملة وعلامة خاصة من مراكش، المغرب.",
        backToShop: "الرجوع للمتجر",
        viewDetails: "عرض التفاصيل",
        addToCart: "أضف إلى السلة",
    },
    fr: {
        breadcrumbHome: "Boutique",
        specs: "Spécifications",
        highlights: "Points forts",
        requestQuote: "Demander un devis de gros",
        whatsapp: "Discuter sur WhatsApp",
        descriptionTitle: "Histoire du produit",
        relatedTitle: "Plus de cette collection",
        badgeFeatured: "Meilleure vente",
        volume: "Taille",
        category: "Catégorie",
        price: "Prix",
        certification: "Certification",
        fulfillment: "Expédition",
        fulfillmentValue: "Expédié sous 3 à 7 jours ouvrés",
        certificationValue: "Documentation de lot (COA & FDS/SDS) disponible sur demande. Vente en gros et marque blanche depuis Marrakech, Maroc.",
        backToShop: "Retour à la boutique",
        viewDetails: "Voir les détails",
        addToCart: "Ajouter au panier",
    },
} as const;

type Params = Promise<{ lang: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { lang, slug } = await params;
    const product = await getProductBySlug(slug, lang as any);
    const globalSeo = await getGlobalSeoSettings(lang);

    if (!product) {
        return {
            title: 'Product Not Found',
        };
    }

    const name = lang === 'ar' ? (product.nameAr || product.name) : (lang === 'fr' ? (product.nameFr || product.name) : product.name);
    const description = lang === 'ar' ? (product.descriptionAr || product.description) : (lang === 'fr' ? (product.descriptionFr || product.description) : product.description);
    const fallbackTitle = lang === 'ar'
        ? `${name} بالجملة | موروكان أورغانيكا`
        : lang === 'fr'
        ? `${name} en Gros | Moroccan Organica`
        : `${name} Wholesale | Bulk Morocco — Moroccan Organica`;
    const cleanMetaDesc = (product.metaDesc || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const cleanFallbackDesc = (description || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const trimmedFallback = cleanFallbackDesc.length > 160
        ? cleanFallbackDesc.slice(0, 160).replace(/\s+\S*$/, '').trim()
        : cleanFallbackDesc;
    const finalMetaDesc = cleanMetaDesc || trimmedFallback;

    return {
        title: product.metaTitle || fallbackTitle,
        description: finalMetaDesc,
        keywords: product.keywords || undefined,
        openGraph: {
            title: product.metaTitle || fallbackTitle,
            description: finalMetaDesc,
            images: product.ogImage ? [product.ogImage] : (product.image ? [product.image] : (globalSeo?.ogImage ? [globalSeo.ogImage] : [])),
            url: `https://www.moroccanorganica.com${getLocalizedHref(`/shop/${slug}`, lang)}`,
        },
        alternates: buildLocalizedAlternates(
            {
                en: `/shop/${product.slugs?.en || slug}`,
                fr: `/shop/${product.slugs?.fr || slug}`,
                ar: `/shop/${product.slugs?.ar || slug}`,
            },
            lang,
            product.canonical
        ),
    };
}

export default async function ProductDetailPage({ params }: { params: Params }) {
    const { lang, slug } = await params;

    // Try to fetch from database first, fallback to static data
    let product: ShopProductDB | null = await getProductBySlug(slug, lang as 'en' | 'ar' | 'fr');
    let relatedProducts: ShopProductDB[] = [];

    // Fallback to static data if DB returns nothing
    if (!product) {
        const staticProduct = getProductBySlugStatic(slug);
        if (staticProduct) {
            product = {
                id: staticProduct.id,
                slug: staticProduct.slug,
                category: staticProduct.category,
                categorySlug: staticProduct.category.toLowerCase().replace(/\s+/g, '-'),
                image: staticProduct.image,
                gallery: staticProduct.gallery || [],
                badge: staticProduct.badge,
                volume: staticProduct.volume,
                name: staticProduct.name,
                nameAr: staticProduct.nameAr,
                nameFr: staticProduct.name,
                description: staticProduct.description,
                descriptionAr: staticProduct.descriptionAr,
                descriptionFr: staticProduct.description,
                h1: staticProduct.name,
                h1Ar: staticProduct.nameAr,
                h1Fr: staticProduct.name,
                details: '',
                detailsAr: '',
                detailsFr: '',
                notes: staticProduct.notes,
                price: staticProduct.price,
                stock: staticProduct.stockQuantity || 100,
                isAvailable: true,
                isFeatured: staticProduct.badge === 'bestseller',
                isTopSale: false,
                placement: 'shop' as const,
                sku: staticProduct.id,
                variants: [],
                metaTitle: '',
                metaDesc: '',
                keywords: '',
            };
        }
    }

    if (!product) {
        notFound();
    }

    if (product.placement === 'featured' || product.placement === 'topsale') {
        redirect(getLocalizedHref(`/organica/${slug}`, lang));
    }

    // Fetch related products strictly from the shop collection
    if (product) {
        const currentProduct = product;

        // 1. Try to get shop products from same category in DB
        if (currentProduct.categorySlug) {
            try {
                const { getCategories } = await import('@/actions/category.actions');
                const categories = await getCategories();
                const category = categories.find(c => c.slug === currentProduct.categorySlug || c.slugAr === currentProduct.categorySlug);

                if (category) {
                    relatedProducts = await getRelatedProducts(currentProduct.id, category.id, 3, lang as any, 'shop');
                }
            } catch (e) {
                console.error('Error fetching categories for related products:', e);
            }
        }

        // 2. If fewer than 3 found in same category, get other shop products from DB
        if (relatedProducts.length < 3) {
            try {
                const allProductsResult = await getProducts({ isAvailable: true, placement: 'shop', limit: 10, lang: lang as any });
                const existingIds = new Set([currentProduct.id, ...relatedProducts.map(p => p.id)]);
                const additional = allProductsResult.products.filter(p => !existingIds.has(p.id) && p.slug !== currentProduct.slug);
                relatedProducts = [...relatedProducts, ...additional].slice(0, 3);
            } catch (e) {
                console.error('Error fetching additional shop products:', e);
            }
        }

        // 3. If still fewer than 3, fallback to static shopProducts
        if (relatedProducts.length < 3) {
            const existingSlugs = new Set([currentProduct.slug, ...relatedProducts.map(p => p.slug)]);
            const staticRemaining = shopProducts
                .filter(p => !existingSlugs.has(p.slug))
                .slice(0, 3 - relatedProducts.length)
                .map(p => ({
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
            relatedProducts = [...relatedProducts, ...staticRemaining];
        }
    }

    const isRTL = lang === "ar";
    const locale = isRTL ? "ar-MA" : "en-US";
    const t = lang === 'ar' ? copy.ar : (lang === 'fr' ? copy.fr : copy.en);

    const priceFormatter = new Intl.NumberFormat(locale, {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
    });

    const localizedName = isRTL ? (product.nameAr || product.name) : (lang === 'fr' ? (product.nameFr || product.name) : product.name);
    const localizedH1 = isRTL ? product.h1Ar : (lang === 'fr' ? product.h1Fr : product.h1);
    const localizedDescription = isRTL ? (product.descriptionAr || product.description) : (lang === 'fr' ? (product.descriptionFr || product.description) : product.description);
    const localizedDetails = isRTL ? product.detailsAr : (lang === 'fr' ? product.detailsFr : product.details);
    const seoImageAlt = localizedH1 || (isRTL
        ? `${localizedName} بالجملة - منتجات تجميل مغربية عضوية من موروكان أورغانيكا`
        : lang === 'fr'
        ? `${localizedName} en Gros - Cosmétiques Bio du Maroc par Moroccan Organica`
        : `${localizedName} Wholesale - Authentic Organic Moroccan Cosmetics by Moroccan Organica`);

    const galleryImages = [product.image, ...product.gallery].filter(Boolean);


    return (
        <main dir={isRTL ? "rtl" : "ltr"} className="container-main pt-24 md:pt-28 pb-16 space-y-12">
            {/* Product + Breadcrumb Structured Data (Server-rendered in raw HTML for Googlebot) */}
            <script
                id="product-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: renderSchemas(
                        productSchema({
                            name: localizedName,
                            description: (localizedDescription || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 500),
                            image: product.image,
                            price: product.price,
                            slug: slug,
                            lang: lang,
                            basePath: 'shop',
                            category: product.category,
                            sku: product.sku || product.id,
                            availability: product.isAvailable,
                        }),
                        breadcrumbSchema([
                            { name: isRTL ? "الصفحة الرئيسية" : lang === 'fr' ? "Accueil" : "Home", url: `https://www.moroccanorganica.com${getLocalizedHref('/', lang)}` },
                            { name: t.breadcrumbHome, url: `https://www.moroccanorganica.com${getLocalizedHref('/shop', lang)}` },
                            { name: localizedName }
                        ])
                    )
                }}
            />
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
                <ol className="flex flex-wrap items-center gap-2">
                    <li>
                        <Link href={getLocalizedHref('/', lang)} prefetch={false} className="hover:text-emerald-700 transition-colors">
                            {isRTL ? "الصفحة الرئيسية" : lang === 'fr' ? "Accueil" : "Home"}
                        </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li>
                        <Link href={getLocalizedHref('/shop', lang)} prefetch={false} className="hover:text-emerald-700 transition-colors">
                            {t.breadcrumbHome}
                        </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li className="text-foreground font-medium" aria-current="page">{localizedName}</li>
                </ol>
            </nav>

            <section className="grid gap-8 lg:gap-12 lg:grid-cols-2 items-start">
                <ProductImageGallery images={galleryImages} alt={seoImageAlt} />

                <div className="flex flex-col gap-6">
                    <div>
                        {product.badge && (
                            <span className="inline-flex rounded-full border border-emerald-200 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700">
                                {t.badgeFeatured}
                            </span>
                        )}
                        <h1 className="mt-4 text-2xl md:text-3xl lg:text-4xl font-semibold text-emerald-950 leading-tight uppercase tracking-tight">
                            {localizedH1 || localizedName}
                        </h1>
                    </div>

                    <ProductPurchaseSection
                        product={product}
                        lang={lang}
                        translations={t}
                    />
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="heading-display text-3xl text-emerald-950">{t.descriptionTitle}</h2>
                <HtmlContent
                    html={localizedDetails || localizedDescription}
                    className="prose prose-emerald max-w-none text-lg leading-relaxed text-muted-foreground"
                />
            </section>

            <section className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="heading-display text-2xl text-emerald-950">{t.relatedTitle}</h2>
                    <Link href={getLocalizedHref('/shop', lang)} prefetch={false} className="text-sm font-semibold text-emerald-700 hover:underline">
                        {t.backToShop}
                    </Link>
                </div>
                {relatedProducts.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {relatedProducts.map((item) => {
                            const itemName = isRTL ? (item.nameAr || item.name) : (lang === 'fr' ? (item.nameFr || item.name) : item.name);
                            const itemDesc = isRTL ? (item.descriptionAr || item.description) : (lang === 'fr' ? (item.descriptionFr || item.description) : item.description);
                            const itemHref = getLocalizedHref(`/shop/${item.slug}`, lang);
                            const itemAlt = `${itemName} - Wholesale Moroccan Organica`;

                            return (
                                <article
                                    key={item.id}
                                    className="group flex h-full flex-col rounded-2xl border border-emerald-100 bg-white/90 shadow-sm transition hover:-translate-y-1 hover:shadow-lg overflow-hidden"
                                >
                                    <Link href={itemHref} prefetch={false} className="aspect-square overflow-hidden rounded-t-2xl relative block bg-slate-50/60 p-4" aria-label={itemName}>
                                        <Image
                                            src={item.image}
                                            alt={itemAlt}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                                            className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    </Link>
                                    <div className="flex flex-1 flex-col gap-3 p-5">
                                        <p className="text-xs uppercase tracking-[0.3em] text-emerald-500">
                                            {item.category}
                                        </p>
                                        <Link href={itemHref} prefetch={false} aria-label={itemName}>
                                            <h3 className="text-lg font-semibold text-emerald-900 group-hover:text-emerald-700 transition-colors line-clamp-2">
                                                {itemName}
                                            </h3>
                                        </Link>
                                        <p className="text-sm text-muted-foreground line-clamp-2">
                                            {itemDesc}
                                        </p>
                                        <div className="mt-auto flex items-center justify-between pt-3 border-t border-emerald-50">
                                            <p className="text-base font-semibold text-emerald-700">
                                                {priceFormatter.format(item.price)}
                                            </p>
                                            <Link
                                                href={itemHref}
                                                prefetch={false}
                                                className="rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:border-emerald-600 hover:text-emerald-900"
                                                aria-label={`${t.viewDetails}: ${itemName}`}
                                            >
                                                {t.viewDetails}
                                                <span className="sr-only">: {itemName}</span>
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-12 text-muted-foreground">
                        <p>No related products available at the moment.</p>
                    </div>
                )}
            </section>
        </main>
    );
}
