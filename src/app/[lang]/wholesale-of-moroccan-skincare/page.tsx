import { getDictionary } from "@/lib/dictionaries";
import { getGlobalSeoSettings, getWholesaleProducts } from "@/lib/queries";
import { Metadata } from "next";
import Link from "next/link";
import WholesaleCatalogClient from "@/components/products/WholesaleCatalogClient";
import { homePageData } from "@/data/home";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";
import { collectionPageSchema, breadcrumbSchema, renderSchemas } from "@/lib/seo/schemas";

export const revalidate = 2592000;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    const globalSeo = await getGlobalSeoSettings(lang);

    const title = lang === 'ar' ? "تجارة الجملة لمستحضرات التجميل المغربية" :
        lang === 'fr' ? "Vente en gros de cosmétiques marocains" :
            "Moroccan cosmetic wholesale";

    const description = lang === 'ar' ? "مستحضرات تجميل مغربية طبيعية مصنوعة من زيت الأركان والغاسول. تسوق منتجات العناية بالبشرة والشعر الفاخرة عبر الإنترنت." :
        lang === 'fr' ? "Cosmétiques de beauté marocains à base d'huile d'argan, de ghassoul et d'ingrédients naturels. Achetez en ligne des soins de la peau et des cheveux de qualité supérieure." :
            "Moroccan beauty cosmetics made with argan oil, ghassoul, and natural ingredients. Shop premium skincare & haircare online.";

    const keywords = "Argan oil, Argan oil benefits for skin, prickly pear oil, argan oil for hair, argan oil for face, pure argan oil, argan oil for skin, argan oil price, 100%pure, bulk, beauty products, argan oil of morocco, beauty products online, beauty, beauty brand, cosmetic";

    return {
        title: title,
        description: description,
        keywords: keywords,
        openGraph: {
            title: title,
            description: description,
            images: globalSeo?.ogImage ? [globalSeo.ogImage] : [],
            url: `https://www.moroccanorganica.com${getLocalizedHref('/wholesale-of-moroccan-skincare', lang)}`,
        },
        alternates: buildAlternates('/wholesale-of-moroccan-skincare', lang),
    };
}

export default async function WholesaleSkincarePage({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    const dict = await getDictionary(lang, 'home') as any;
    const wholesaleProducts = await getWholesaleProducts(lang);

    const heroTitle = lang === 'ar' ? "تجارة الجملة لمستحضرات التجميل المغربية" :
        lang === 'fr' ? "Vente en gros de cosmétiques marocains" :
            "Moroccan cosmetic wholesale";

    const sectionTitle = lang === 'ar' ? "المنتجات الأكثر مبيعاً" :
        lang === 'fr' ? "Produits les plus vendus" :
            "TOP SELLING PRODUCTS";

    const slimWholesale = wholesaleProducts.map((p: any) => ({
        ...p,
        description: (p.description || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220),
        descriptionEn: '',
        descriptionAr: '',
        gallery: [],
    }));

    const items = slimWholesale.length > 0 ? slimWholesale : homePageData.productsSection.items.map((item, i) => ({
        ...item,
        ...dict.productsSection.items?.[i] || {}
    }));

    const eyebrowBadge = (dict.productsSection?.badge as string) || homePageData.productsSection.badge || "Our Product Range";
    const pageUrl = `https://www.moroccanorganica.com${getLocalizedHref('/wholesale-of-moroccan-skincare', lang)}`;
    const homeLabel = lang === 'ar' ? 'الرئيسية' : lang === 'fr' ? 'Accueil' : 'Home';
    const shopCtaLabel = lang === 'ar' ? 'تصفح متجر الجملة والعبوات الصغيرة' : lang === 'fr' ? 'Explorer la Boutique en Ligne' : 'Explore Online Wholesale Shop';

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: renderSchemas(
                        collectionPageSchema(
                            heroTitle,
                            sectionTitle,
                            pageUrl,
                            items.map((item: any) => ({
                                name: item.name || item.title,
                                url: `https://www.moroccanorganica.com${getLocalizedHref(`/${item.basePath || 'organica'}/${item.slug || ''}`, lang)}`,
                                image: item.image,
                            }))
                        ),
                        breadcrumbSchema([
                            { name: homeLabel, url: `https://www.moroccanorganica.com${getLocalizedHref('/', lang)}` },
                            { name: heroTitle, url: pageUrl },
                        ])
                    ),
                }}
            />
            <WholesaleCatalogClient
                heroTitle={heroTitle}
                eyebrowBadge={eyebrowBadge}
                sectionTitle={sectionTitle}
                bannerImage="/moroccan-beauty-products-wholesale.webp"
                breadcrumbs={[
                    { label: homeLabel, href: getLocalizedHref('/', lang) },
                    { label: heroTitle, href: getLocalizedHref('/wholesale-of-moroccan-skincare', lang) }
                ]}
                items={items}
            />
            <section className="bg-[#EFF4DF] border-t border-[#D5DFC1] py-8">
                <div className="container mx-auto max-w-[1440px] px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#153B24]">
                    <p className="font-medium">
                        {lang === 'ar'
                            ? 'هل تبحث عن طلبات سريعة أو كميات صغيرة جاهزة للشحن؟'
                            : lang === 'fr'
                            ? 'Vous recherchez des commandes rapides ou de petits volumes prêts à expédier ?'
                            : 'Looking for ready-to-ship wholesale packs with online pricing?'}
                    </p>
                    <Link
                        href={getLocalizedHref('/shop', lang)}
                        prefetch={false}
                        className="inline-flex items-center rounded-full bg-[#153B24] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                    >
                        {shopCtaLabel}
                    </Link>
                </div>
            </section>
        </>
    );
}
