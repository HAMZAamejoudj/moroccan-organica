import React from 'react';
import Link from 'next/link';
import { BenefitPost } from "@/data/benefits";
import { BenefitsContent } from "@/components/benefits/BenefitsContent";
import { ArrowLeft } from 'lucide-react';
import InnerHero from "@/components/common/InnerHero";
import { getLocalizedHref } from "@/lib/utils";

interface BenefitDetailProps {
    post: BenefitPost;
    lang: string;
}

export default function BenefitDetail({ post, lang }: BenefitDetailProps) {
    const isArabic = lang === 'ar';
    const isFrench = lang === 'fr';

    const title = isArabic && post.title_ar ? post.title_ar : (isFrench && post.title_fr ? post.title_fr : post.title);
    const content = isArabic && post.content_ar ? post.content_ar : (isFrench && post.content_fr ? post.content_fr : post.content);

    return (
        <main
            className="relative isolate min-h-screen overflow-x-clip"
            style={{
                background: `
                    radial-gradient(ellipse at 12% 8%, rgba(165, 196, 126, 0.35), transparent 38%),
                    radial-gradient(ellipse at 88% 15%, rgba(190, 215, 150, 0.30), transparent 38%),
                    linear-gradient(180deg, #EEF3DF 0%, #FAFBF0 30%, #F7F8EC 75%, #E7EED0 100%)
                `,
            }}
        >
            <InnerHero
                title={title}
                backgroundImage={post.image}
                imageAlt={(isArabic ? post.imageAlt_ar : isFrench ? post.imageAlt_fr : post.imageAlt) || title}
                titleTag="h1"
                breadcrumbs={[
                    { label: lang === 'ar' ? 'الرئيسية' : 'Home', href: getLocalizedHref('/', lang) },
                    { label: lang === 'ar' ? 'الفوائد' : isFrench ? 'Bienfaits' : 'Benefits', href: getLocalizedHref('/organica/Benefits-Using-Natural-Beauty-Products', lang) },
                    { label: title, href: getLocalizedHref(`/organica/${post.slug}`, lang) }
                ]}
            />

            <div className="container-main py-14 md:py-16 relative z-10">
                <div className="max-w-4xl mx-auto bg-[#FAFAEF]/95 rounded-[2rem] p-8 md:p-12 shadow-[0_14px_40px_-14px_rgba(21,59,36,0.12)] border border-[#D5DFC1]">
                    <article className={`prose prose-emerald max-w-none ${isArabic ? 'text-right' : ''}`} dir={isArabic ? 'rtl' : 'ltr'}>
                        <BenefitsContent content={content} dir={isArabic ? 'rtl' : 'ltr'} />
                    </article>

                    <div className="mt-12 pt-8 border-t border-[#D5DFC1] flex justify-center">
                        <Link prefetch={false}
                            href={getLocalizedHref('/organica/Benefits-Using-Natural-Beauty-Products', lang)}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#E6B84C] to-[#D4A032] text-[#153B24] rounded-xl font-bold hover:brightness-105 transition-all hover:scale-[1.02] active:scale-95 shadow-md"
                        >
                            <ArrowLeft className={`h-5 w-5 ${isArabic ? 'rotate-180' : ''}`} />
                            {isArabic ? "العودة إلى الفوائد" : isFrench ? "Retour aux bienfaits" : "Back to All Benefits"}
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
