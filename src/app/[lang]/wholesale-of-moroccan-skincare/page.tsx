import { getDictionary } from "@/lib/dictionaries";
import { getGlobalSeoSettings, getWholesaleProducts } from "@/lib/queries";
import { Metadata } from "next";
import WholesaleCatalogClient from "@/components/products/WholesaleCatalogClient";
import { homePageData } from "@/data/home";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";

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

    return (
        <WholesaleCatalogClient
            heroTitle={heroTitle}
            eyebrowBadge={eyebrowBadge}
            sectionTitle={sectionTitle}
            bannerImage="/moroccan-beauty-products-wholesale.webp"
            breadcrumbs={[
                { label: lang === 'ar' ? 'الرئيسية' : 'Home', href: getLocalizedHref('/', lang) },
                { label: heroTitle, href: getLocalizedHref('/wholesale-of-moroccan-skincare', lang) }
            ]}
            items={items}
        />
    );
}
