import { getStaticPageBySystemName, getGlobalSeoSettings } from "@/lib/queries";
import { Metadata } from "next";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";

type Params = Promise<{ lang: string }>;

const BLOG_META_DEFAULTS = {
    en: {
        title: "Moroccan Organic Beauty & Wholesale Blog | Moroccan Organica",
        description: "Expert guides on Moroccan argan oil, prickly pear seed oil, private label cosmetics, USDA & ECOCERT certifications, and natural skincare formulation.",
    },
    fr: {
        title: "Blog Beauté Bio & Cosmétiques Marocains | Moroccan Organica",
        description: "Guides experts sur l'huile d'argan bio, l'huile de figue de barbarie, la marque blanche cosmétique, les certifications USDA/ECOCERT et les soins naturels.",
    },
    ar: {
        title: "مدونة الجمال العضوي والعلامة الخاصة | موروكان أورغانيكا",
        description: "مقالات وأدلة متخصصة حول زيت الأركان المغربي، زيت التين الشوكي، التصنيع بالعلامة الخاصة، شهادات الجودة العضوية وفوائد مستحضرات التجميل الطبيعية.",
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
    const page = await getStaticPageBySystemName('BLOG', lang);
    const globalSeo = await getGlobalSeoSettings(lang);
    const defaults = BLOG_META_DEFAULTS[(lang as keyof typeof BLOG_META_DEFAULTS)] || BLOG_META_DEFAULTS.en;

    const rawTitle = page?.translation?.metaTitle?.trim();
    const title = isValidMetaText(rawTitle, 15) && rawTitle.length <= 68
        ? rawTitle
        : defaults.title;

    const rawDesc = isValidMetaText(page?.translation?.metaDesc, 40)
        ? page!.translation!.metaDesc!
        : isValidMetaText(page?.translation?.description, 40)
            ? page!.translation!.description!
            : defaults.description;
    const description = clampMetaDescription(rawDesc, 160);
    const keywords = page?.translation?.keywords || globalSeo?.translation?.defaultKeywords || "";

    return {
        title: title,
        description: description,
        keywords: keywords,
        openGraph: {
            title: title,
            description: description,
            images: page?.translation?.ogImage ? [page.translation.ogImage] : (globalSeo?.ogImage ? [globalSeo.ogImage] : []),
            url: `https://www.moroccanorganica.com${getLocalizedHref('/blog', lang)}`,
        },
        alternates: buildAlternates('/blog', lang, page?.translation?.canonical),
    };
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
