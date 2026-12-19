import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BenefitPost } from '@/data/benefits';
import { getLocalizedHref } from '@/lib/utils';

interface BenefitsCardProps {
    post: BenefitPost;
    lang: string;
    translations: {
        readMore: string;
    };
}

export function BenefitsCard({ post, lang, translations }: BenefitsCardProps) {
    const isArabic = lang === 'ar';
    const isFrench = lang === 'fr';
    const title = isArabic && post.title_ar ? post.title_ar : (isFrench && post.title_fr ? post.title_fr : post.title);
    const excerpt = isArabic && post.excerpt_ar ? post.excerpt_ar : (isFrench && post.excerpt_fr ? post.excerpt_fr : post.excerpt);
    const imageAlt = (isArabic ? post.imageAlt_ar : isFrench ? post.imageAlt_fr : post.imageAlt) || title;

    return (
        <article className="group flex flex-col h-full bg-[#FAFAEF] rounded-2xl overflow-hidden border border-[#D5DFC1] shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)] hover:-translate-y-1 hover:border-[#91B66D] hover:shadow-[0_14px_30px_-10px_rgba(21,59,36,0.16)] transition-all duration-300">
            {/* Image Container */}
            <div className="p-2.5 pb-0">
                <Link
                    prefetch={false}
                    href={getLocalizedHref(`/organica/${post.slug}`, lang)}
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EEF3DF]"
                >
                    <Image
                        src={post.image}
                        alt={imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 380px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                </Link>
            </div>

            {/* Content */}
            <div className={`flex flex-col flex-1 p-5 pt-4 ${isArabic ? 'text-right' : ''}`} dir={isArabic ? 'rtl' : 'ltr'}>
                <Link prefetch={false} href={getLocalizedHref(`/organica/${post.slug}`, lang)}>
                    <h2 className="text-lg sm:text-xl font-bold font-playfair text-[#153B24] mb-2.5 line-clamp-2 group-hover:text-[#2E6A41] transition-colors min-h-[52px]">
                        {title}
                    </h2>
                </Link>

                <p className="text-[#425B47] mb-5 line-clamp-3 text-sm flex-1 leading-relaxed">
                    {excerpt}
                </p>

                <div className="mt-auto flex items-center justify-end pt-3.5 border-t border-[#E6EDD9]">
                    <Link prefetch={false}
                        href={getLocalizedHref(`/organica/${post.slug}`, lang)}
                        className="inline-flex items-center gap-1.5 text-[#153B24] group-hover:text-[#2E6A41] text-sm font-semibold transition-colors"
                    >
                        <span>{translations.readMore}</span>
                        <span className="sr-only">: {title}</span>
                        {isArabic ? (
                            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
                        ) : (
                            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                        )}
                    </Link>
                </div>
            </div>
        </article>
    );
}
