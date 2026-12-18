'use client';

import React from 'react';
import { JSONContent } from '@tiptap/core';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BlogPostFull } from '@/types/blog';

import { getValidImageUrl, getLocalizedHref } from '@/lib/utils';

interface BlogCardProps {
  post: BlogPostFull;
  lang: string;
  translations: {
    readMore: string;
  };
}

const DEFAULT_IMAGE = '/images/placeholder.svg';

const extractText = (html: string | null | undefined): string => {
  if (!html) return '';
  if (typeof html !== 'string') return '';
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
};

export function BlogCard({ post, lang, translations }: BlogCardProps) {
  const [imgSrc, setImgSrc] = React.useState(getValidImageUrl(post.featured_image_url));

  // Update imgSrc if post changes
  React.useEffect(() => {
    setImgSrc(getValidImageUrl(post.featured_image_url));
  }, [post.featured_image_url]);

  const contentFallback = React.useMemo(() => {
    const source = lang === 'ar' ? post.content_ar : (lang === 'fr' ? post.content_fr : post.content);
    return extractText(source)?.trim() || '';
  }, [lang, post.content, post.content_ar, post.content_fr]);

  // Select content based on language
  const isArabic = lang === 'ar';
  const isFrench = lang === 'fr';
  const title = isArabic ? (post.title_ar || post.title) : (isFrench ? (post.title_fr || post.title) : post.title);
  const rawExcerpt = isArabic ? (post.excerpt_ar || post.excerpt) : (isFrench ? (post.excerpt_fr || post.excerpt) : post.excerpt);
  const cleanedExcerpt = rawExcerpt?.trim() || '';
  const longerText = contentFallback.length > cleanedExcerpt.length ? contentFallback : cleanedExcerpt;
  const descriptionSource = longerText || cleanedExcerpt || contentFallback;
  const description = descriptionSource ? descriptionSource.slice(0, 150) : '';

  return (
    <article className="group flex flex-col h-full bg-[#FAFAEF] rounded-2xl overflow-hidden border border-[#D5DFC1] shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)] hover:-translate-y-1 hover:border-[#91B66D] hover:shadow-[0_14px_30px_-10px_rgba(21,59,36,0.16)] transition-all duration-300">
      <div className="p-2.5 pb-0">
        <Link prefetch={false}
          href={getLocalizedHref(`/blog-details/${post.slug}`, lang)}
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EEF3DF]"
        >
          <Image
            src={imgSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 380px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            onError={() => setImgSrc(DEFAULT_IMAGE)}
          />
        </Link>
      </div>

      <div className={`flex flex-col flex-1 p-5 pt-4 ${isArabic ? 'text-right' : ''}`} dir={isArabic ? 'rtl' : 'ltr'}>
        <Link prefetch={false} href={getLocalizedHref(`/blog-details/${post.slug}`, lang)}>
          <h2 className="text-lg sm:text-xl font-playfair font-bold text-[#153B24] mb-2.5 group-hover:text-[#2E6A41] transition-colors line-clamp-2 min-h-[52px]">
            {title}
          </h2>
        </Link>

        <p className="text-[#425B47] text-sm leading-relaxed line-clamp-2 mb-5 min-h-[44px]">
          {description}
        </p>

        <div className="mt-auto flex items-center justify-end pt-3.5 border-t border-[#E6EDD9]">
          <Link prefetch={false}
            href={getLocalizedHref(`/blog-details/${post.slug}`, lang)}
            className="text-[#153B24] group-hover:text-[#2E6A41] text-sm font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span>{translations.readMore}</span>
            <span className="sr-only">: {title}</span>
            {isArabic ? (
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            ) : (
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            )}
          </Link>
        </div>
      </div>
    </article>
  );
}
