import { getDictionary } from "@/lib/dictionaries";
import FaqClient from "./FaqClient";
import { getStaticPageBySystemName, getGlobalSeoSettings } from "@/lib/queries";
import { Metadata } from "next";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";
import { faqPageSchema, breadcrumbSchema, renderSchemas } from "@/lib/seo/schemas";

interface PageProps {
    params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang } = await params;
    const page = await getStaticPageBySystemName('FAQ', lang);
    const globalSeo = await getGlobalSeoSettings(lang);
    const dict = await getDictionary(lang, 'faq');

    const title = page?.translation?.metaTitle || page?.translation?.h1 || dict.title || "FAQ | Moroccan Organica";
    const description = page?.translation?.metaDesc || page?.translation?.description?.substring(0, 160) || dict.description || "";
    const keywords = page?.translation?.keywords || globalSeo?.translation?.defaultKeywords || dict.keywords || "";

    return {
        title: title,
        description: description,
        keywords: keywords,
        openGraph: {
            title: title,
            description: description,
            images: page?.translation?.ogImage ? [page.translation.ogImage] : (globalSeo?.ogImage ? [globalSeo.ogImage] : []),
            url: `https://www.moroccanorganica.com${getLocalizedHref('/faq', lang)}`,
        },
        alternates: buildAlternates('/faq', lang, page?.translation?.canonical),
    };
}

export default async function Page({ params }: PageProps) {
    const { lang } = await params;
    const dict = await getDictionary(lang, 'faq');
    const page = await getStaticPageBySystemName('FAQ', lang);

    // Apply DB overrides if available
    if (page?.translation) {
        if (!dict.hero) dict.hero = {};
        if (page.translation.h1) dict.hero.title = page.translation.h1;
        if (page.translation.description) dict.hero.description = page.translation.description;
    }

    const faqItems = Array.isArray(dict.items)
        ? dict.items
            .filter((item: any) => item?.q && item?.a)
            .map((item: any) => ({ question: String(item.q), answer: String(item.a) }))
        : [];
    const faqSchema = faqPageSchema(faqItems);
    const homeLabel = lang === 'ar' ? 'الصفحة الرئيسية' : lang === 'fr' ? 'Accueil' : 'Home';
    const faqLabel = lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQ';
    const schemas: object[] = [
        breadcrumbSchema([
            { name: homeLabel, url: `https://www.moroccanorganica.com${getLocalizedHref('/', lang)}` },
            { name: faqLabel, url: `https://www.moroccanorganica.com${getLocalizedHref('/faq', lang)}` },
        ]),
    ];
    if (faqSchema) schemas.push(faqSchema);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: renderSchemas(...schemas) }}
            />
            <FaqClient
                lang={lang}
                dict={dict}
            />
        </>
    );
}
