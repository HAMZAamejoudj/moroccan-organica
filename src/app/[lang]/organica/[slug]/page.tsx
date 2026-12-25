import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { getProductBySlug as getProductBySlugStatic, shopProducts } from "@/data/shop-products";
import { getProductBySlug, getRelatedProducts, getProducts } from "@/actions/product.actions";
import { getGlobalSeoSettings } from "@/lib/queries";
import { Metadata } from "next";
import AddToCartButton from "@/components/shop/AddToCartButton";
import { ShopProductDB } from "@/types/product";
import { WholesaleQuoteForm } from "@/components/shop/WholesaleQuoteForm";
import InnerHero from "@/components/common/InnerHero";
import { HtmlContent } from "@/components/common/HtmlContent";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates, buildLocalizedAlternates } from "@/lib/seo/alternates";
import { breadcrumbSchema, webPageSchema, productSchema, renderSchemas, extractFaqsFromHtml, faqPageSchema } from "@/lib/seo/schemas";
import { supabase } from "@/lib/supabase";

export const revalidate = 2592000; // 30 days ISR (on-demand revalidation handles edits)
export const dynamicParams = true;

export async function generateStaticParams() {
    const params: { lang: string; slug: string }[] = [];
    const languages = ['en', 'ar', 'fr'];

    // Pre-render benefit articles under /organica/[slug]
    for (const benefit of benefitsData) {
        if (benefit.slug) {
            for (const lang of languages) {
                params.push({ lang, slug: benefit.slug });
            }
        }
    }

    try {
        const { data: products } = await supabase
            .from('Product')
            .select('placement, translations:ProductTranslation(slug, language)')
            .eq('isAvailable', true)
            .neq('placement', 'shop');

        if (products) {
            for (const p of products) {
                for (const t of (p.translations as any[]) || []) {
                    if (t.slug && t.language) {
                        params.push({ lang: t.language, slug: t.slug });
                    }
                }
            }
        }
    } catch (e) {
        console.error('Failed to generate static params for organica products:', e);
    }

    return params;
}

const copy = {
    en: {
        breadcrumbHome: "Organica",
        specs: "Specifications",
        highlights: "Highlights",
        requestQuote: "Request Wholesale Quote",
        whatsapp: "Chat on WhatsApp",
        descriptionTitle: "Product Story",
        relatedTitle: "More from this collection",
        badgeFeatured: "Featured Product",
        badgeTopSale: "Top Seller",
        volume: "Size",
        category: "Category",
        price: "Price",
        certification: "Certification",
        fulfillment: "Fulfillment",
        fulfillmentValue: "Ships within 3-7 business days",
        certificationValue: "Batch documentation (COA & SDS) available upon request. Wholesale supply & private label from Marrakech, Morocco.",
        backToShop: "Back to shop",
        viewDetails: "View Details",
        backToProducts: "Back to Organica",
    },
    ar: {
        breadcrumbHome: "أورغانيكا",
        specs: "المواصفات",
        highlights: "أبرز المزايا",
        requestQuote: "طلب عرض أسعار بالجملة",
        whatsapp: "الدردشة عبر واتساب",
        descriptionTitle: "قصة المنتج",
        relatedTitle: "منتجات أخرى من نفس المجموعة",
        badgeFeatured: "منتج مميز",
        badgeTopSale: "الأكثر مبيعاً",
        volume: "السعة",
        category: "الفئة",
        price: "السعر",
        certification: "الشهادات",
        fulfillment: "التجهيز والشحن",
        fulfillmentValue: "الشحن خلال 3 - 7 أيام عمل",
        certificationValue: "وثائق الدفعة (COA و SDS) متوفرة عند الطلب. توريد بالجملة وعلامة خاصة من مراكش، المغرب.",
        backToProducts: "الرجوع لأورغانيكا",
        viewDetails: "عرض التفاصيل",
    },
    fr: {
        breadcrumbHome: "Organica",
        specs: "Spécifications",
        highlights: "Points forts",
        requestQuote: "Demander un devis en gros",
        whatsapp: "Discuter sur WhatsApp",
        descriptionTitle: "Histoire du produit",
        relatedTitle: "Autres produits de la collection",
        badgeFeatured: "Produit vedette",
        badgeTopSale: "Meilleure vente",
        volume: "Format",
        category: "Catégorie",
        price: "Prix",
        certification: "Certifications",
        fulfillment: "Expédition",
        fulfillmentValue: "Expédié sous 3 à 7 jours ouvrés",
        certificationValue: "Documentation de lot (COA & FDS/SDS) disponible sur demande. Vente en gros et marque blanche depuis Marrakech, Maroc.",
        backToProducts: "Retour à Organica",
        viewDetails: "Voir les détails",
    },
} as const;

import { benefitsData } from "@/data/benefits";
import BenefitDetail from "@/components/benefits/BenefitDetail";

type Params = Promise<{ lang: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { lang, slug } = await params;
    const globalSeo = await getGlobalSeoSettings(lang);

    // Try product first
    const product = await getProductBySlug(slug, lang as any);

    if (product) {
        const name = lang === 'ar' ? (product.nameAr || product.name) : (lang === 'fr' ? (product.nameFr || product.name) : product.name);
        const rawDescription = lang === 'ar' ? (product.descriptionAr || product.description) : (lang === 'fr' ? (product.descriptionFr || product.description) : product.description);
        const cleanMetaDesc = (product.metaDesc || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        const cleanFallbackDesc = (rawDescription || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        const trimmedFallback = cleanFallbackDesc.length > 160
            ? cleanFallbackDesc.slice(0, 160).replace(/\s+\S*$/, '').trim()
            : cleanFallbackDesc;
        const finalMetaDesc = cleanMetaDesc || trimmedFallback;
        const fallbackTitle = lang === 'ar'
            ? `${name} بالجملة | أورغانيكا`
            : lang === 'fr'
            ? `${name} en Gros | Organica`
            : `${name} | Organica`;

        return {
            title: product.metaTitle || fallbackTitle,
            description: finalMetaDesc,
            keywords: product.keywords || undefined,
            openGraph: {
                title: product.metaTitle || fallbackTitle,
                description: finalMetaDesc,
                images: product.ogImage ? [product.ogImage] : (product.image ? [product.image] : (globalSeo?.ogImage ? [globalSeo.ogImage] : [])),
                url: `https://www.moroccanorganica.com${getLocalizedHref(`/organica/${slug}`, lang)}`,
            },
            alternates: buildLocalizedAlternates(
                {
                    en: `/organica/${product.slugs?.en || slug}`,
                    fr: `/organica/${product.slugs?.fr || slug}`,
                    ar: `/organica/${product.slugs?.ar || slug}`,
                },
                lang,
                product.canonical
            ),
        };
    }

    // Try benefit
    const benefit = benefitsData.find(b =>
        b.slug === slug ||
        (slug === 'Benefits-Using-Natural-Beauty-Products' && b.slug === 'moroccan-black-soap-benefits') ||
        (slug === 'moroccan-black-soap-suppliers-wholesale-africa-benefits' && b.slug === 'moroccan-black-soap-benefits')
    );

    if (benefit) {
        const isArabic = lang === 'ar';
        const isFrench = lang === 'fr';
        const title = isArabic && benefit.title_ar ? benefit.title_ar : (isFrench && benefit.title_fr ? benefit.title_fr : benefit.title);
        const description = isArabic && benefit.excerpt_ar ? benefit.excerpt_ar : (isFrench && benefit.excerpt_fr ? benefit.excerpt_fr : benefit.excerpt);

        return {
            title: `${title} | Organica Benefits`,
            description: description.substring(0, 160),
            openGraph: {
                title: title,
                description: description.substring(0, 160),
                images: [benefit.image],
                url: `https://www.moroccanorganica.com${getLocalizedHref(`/organica/${slug}`, lang)}`,
            },
            alternates: buildAlternates(`/organica/${slug}`, lang),
        };
    }

    return {
        title: 'Not Found | Organica',
    };
}

export default async function CatalogueDetailPage({ params }: { params: Params }) {
    const { lang, slug } = await params;

    // Try to fetch from database first (for products)
    let product: ShopProductDB | null = await getProductBySlug(slug, lang as 'en' | 'ar' | 'fr');
    let relatedProducts: ShopProductDB[] = [];

    if (!product) {
        // Try benefit
        const benefit = benefitsData.find(b =>
            b.slug === slug ||
            (slug === 'Benefits-Using-Natural-Beauty-Products' && b.slug === 'moroccan-black-soap-benefits') ||
            (slug === 'moroccan-black-soap-suppliers-wholesale-africa-benefits' && b.slug === 'moroccan-black-soap-benefits')
        );

        if (benefit) {
            return <BenefitDetail post={benefit} lang={lang} />;
        }

        notFound();
    }

    // Redirect retail shop items to /shop/[slug]; all wholesale products have non-shop placement
    if (product.placement === 'shop') {
        redirect(getLocalizedHref(`/shop/${slug}`, lang));
    }

    // Get related from DB - try by category first
    if (product && product.categorySlug) {
        const currentProduct = product;
        const { getCategories } = await import('@/actions/category.actions');
        const categories = await getCategories();
        const category = categories.find(c => c.slug === currentProduct.categorySlug || c.slugAr === currentProduct.categorySlug);

        if (category) {
            relatedProducts = await getRelatedProducts(currentProduct.id, category.id, 3);
        }
    }

    // Fallback for related products
    if (product && relatedProducts.length === 0) {
        const currentProduct = product;
        const allProductsResult = await getProducts({ isAvailable: true, placement: 'catalogue', limit: 10 });
        relatedProducts = allProductsResult.products
            .filter(p => p.id !== currentProduct.id)
            .slice(0, 3);
    }

    const isRTL = lang === "ar";
    const t = copy[lang === "ar" ? "ar" : lang === "fr" ? "fr" : "en"];

    const localizedName = isRTL ? (product.nameAr || product.name) : (lang === 'fr' ? (product.nameFr || product.name) : product.name);
    const localizedH1 = isRTL ? product.h1Ar : (lang === 'fr' ? product.h1Fr : product.h1);
    const localizedDescription = isRTL ? (product.descriptionAr || product.description) : (lang === 'fr' ? (product.descriptionFr || product.description) : product.description);
    const localizedDetails = isRTL ? product.detailsAr : (lang === 'fr' ? product.detailsFr : product.details);

    const galleryImages = [product.image, ...product.gallery].filter(Boolean);
    const pageUrl = `https://www.moroccanorganica.com${getLocalizedHref(`/organica/${slug}`, lang)}`;
    const homeLabel = lang === 'ar' ? 'الرئيسية' : lang === 'fr' ? 'Accueil' : 'Home';
    const productsLabel = lang === 'ar' ? 'المنتجات' : lang === 'fr' ? 'Produits' : 'Products';
    const faqItems = extractFaqsFromHtml(localizedDetails);
    const faqSchemaObj = faqItems.length > 0 ? faqPageSchema(faqItems) : null;
    const seoImageAlt = localizedH1 || (isRTL
        ? `${localizedName} بالجملة - مستحضرات تجميل مغربية عضوية من موروكان أورغانيكا`
        : lang === 'fr'
        ? `${localizedName} en Gros - Cosmétiques Bio Marocains par Moroccan Organica`
        : `${localizedName} Wholesale - Authentic Moroccan Organic Cosmetics by Moroccan Organica`);
    const schemasToRender: object[] = [
        productSchema({
            name: localizedName || "",
            description: (localizedDescription || "").replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 500),
            image: product.image || "/images/logo.webp",
            price: product.price || 18,
            slug: slug,
            lang: lang,
            basePath: 'organica',
            category: product.category,
            sku: product.sku || product.id,
            availability: product.isAvailable,
        }),
        breadcrumbSchema([
            { name: homeLabel, url: `https://www.moroccanorganica.com${getLocalizedHref('/', lang)}` },
            { name: productsLabel, url: `https://www.moroccanorganica.com${getLocalizedHref('/wholesale-of-moroccan-skincare', lang)}` },
            { name: localizedName || "", url: pageUrl },
        ]),
        {
            ...webPageSchema(
                product.metaTitle || localizedH1 || localizedName || "",
                product.metaDesc || localizedDescription || "",
                pageUrl,
                "ItemPage"
            ),
            inLanguage: lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en',
            ...(product.keywords ? { keywords: product.keywords } : {}),
            ...(product.image ? { primaryImageOfPage: { "@type": "ImageObject", url: product.image.startsWith('http') ? product.image : `https://www.moroccanorganica.com${product.image}` } } : {}),
        },
        ...(faqSchemaObj ? [faqSchemaObj] : []),
    ];

    return (
        <main dir={isRTL ? "rtl" : "ltr"} className="pb-12 md:pb-20 bg-[#fefcf8]">
            <script
                id={`organica-product-schema-${product.id}`}
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: renderSchemas(...schemasToRender)
                }}
            />
            <InnerHero
                title={localizedName || ""}
                description=""
                badge={product.category}
                backgroundImage={product.image || "/images/slider/hero-premium-organic-products.webp"}
                titleTag="h2"
                breadcrumbs={[
                    { label: homeLabel, href: getLocalizedHref('/', lang) },
                    { label: localizedName || "", href: getLocalizedHref(`/organica/${slug}`, lang) }
                ]}
            />

            <div className="container-main mt-12 md:mt-16">
                <div className="grid grid-cols-1 lg:grid-cols-[450px_1fr] gap-12 lg:gap-16">
                    {/* Left Sidebar - Quote Form */}
                    <aside className="space-y-8 order-2 lg:order-1">
                        <div className="sticky top-24">
                            <WholesaleQuoteForm lang={lang} productName={localizedName || ""} slug={slug} />
                        </div>
                    </aside>

                    {/* Right Content Area */}
                    <article className="space-y-10 order-1 lg:order-2">
                        {/* Main Product Display */}
                        <div className="space-y-4">
                            <div className="space-y-4">
                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#606C38] leading-tight uppercase tracking-tight">
                                    {localizedH1 || localizedName}
                                </h1>
                                {localizedDescription && (
                                    <HtmlContent
                                        html={localizedDescription}
                                        className="prose prose-emerald max-w-none text-slate-700 text-base md:text-lg leading-relaxed"
                                    />
                                )}
                            </div>
                        </div>

                        {/* Detailed Story / Technical Info */}
                        {(localizedDetails || (product.notes && product.notes.length > 0)) && (
                            <div className="space-y-2 pt-2 border-t border-emerald-100">
                                {localizedDetails && (
                                    <section className="space-y-6">
                                        <HtmlContent
                                            html={localizedDetails}
                                            className="prose prose-emerald max-w-none text-slate-700 leading-relaxed"
                                        />
                                    </section>
                                )}

                                {product.notes && product.notes.length > 0 && (
                                    <section className="bg-[#606C38]/5 rounded-3xl p-8 md:p-10 space-y-6 border border-[#606C38]/10">
                                        <h3 className="font-bold text-[#606C38] uppercase tracking-widest text-xs">{t.specs}</h3>
                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                                            {product.notes.map((note, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-slate-700 text-sm">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                                    {note}
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                            </div>
                        )}
                    </article>
                </div>
            </div>
        </main>
    );
}
