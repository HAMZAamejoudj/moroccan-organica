import Hero from "@/components/sections/Hero";
import TrustedSupplierSection from "@/components/sections/TrustedSupplierSection";
import { OrganicSectionTransition } from "@/components/common/OrganicSectionTransition";
import ProductsSection from "@/components/sections/ProductsSection";
import PrivateLabelSection from "@/components/sections/PrivateLabelSection";
import PressFeatureSection from "@/components/sections/PressFeatureSection";
import SocialProofSection from "@/components/sections/SocialProofSection";
import TrustSection from "@/components/sections/TrustSection";
import ProfessionalCTASection from "@/components/sections/ProfessionalCTASection";
import ProductionVideoSection from "@/components/sections/ProductionVideoSection";
import VisionSection from "@/components/sections/VisionSection";
import InstagramSection from "@/components/sections/InstagramSection";
import RFQSection from "@/components/sections/RFQSection";
import { homePageData } from "@/data/home";
import { Metadata } from "next";
import { getDictionary } from "@/lib/dictionaries";
import { getStaticPageBySystemName, getGlobalSeoSettings, getFeaturedProducts, getTopSaleProducts } from "@/lib/queries";
import { getLocalizedHref } from "@/lib/utils";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import { buildAlternates } from "@/lib/seo/alternates";
import Script from "next/script";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang, 'home');
  const page = await getStaticPageBySystemName('HOME', lang);
  const globalSeo = await getGlobalSeoSettings(lang);

  const title = page?.translation?.metaTitle || page?.translation?.h1 || dict?.meta?.title || globalSeo?.translation?.siteName || "Moroccan Organica";
  const description = page?.translation?.metaDesc || dict?.meta?.description || globalSeo?.translation?.defaultMetaDesc || "";
  const keywords = page?.translation?.keywords || dict?.meta?.keywords || globalSeo?.translation?.defaultKeywords || "";

  return {
    title: title,
    description: description,
    keywords: keywords,
    openGraph: {
      title: title,
      description: description,
      images: page?.translation?.ogImage ? [page.translation.ogImage] : (globalSeo?.ogImage ? [globalSeo.ogImage] : []),
      type: 'website',
      url: `https://www.moroccanorganica.com${getLocalizedHref('/', lang)}`,
    },
    alternates: buildAlternates('/', lang, page?.translation?.canonical),
  }
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang, 'home') as any;
  const page = await getStaticPageBySystemName('HOME', lang);
  const featuredProducts = await getFeaturedProducts(lang);
  const topSaleProducts = await getTopSaleProducts(lang);

  // Merge localized content into data structures
  const heroData = {
    ...homePageData.hero,
    ...dict.hero,
    slides: homePageData.hero.slides.map((slide, i) => {
      // Use DB content if available, otherwise fallback to dict/static
      const dictSlide = dict.hero?.slides?.[i] || {};
      if (i === 0 && page?.translation) {
        return {
          ...slide,
          ...dictSlide,
          heading: page.translation.h1 || dictSlide.heading || slide.heading,
          description: page.translation.description || dictSlide.description || slide.description
        };
      }
      return {
        ...slide,
        ...dictSlide
      };
    })
  };

  const categoriesData = {
    ...homePageData.categories,
    ...dict.categories,
    items: featuredProducts.length > 0 ? featuredProducts : homePageData.categories.items.map((item, i) => ({
      ...item,
      ...dict.categories.items[i]
    }))
  };

  const slimTopSaleProducts = topSaleProducts.map((p: any) => ({
    ...p,
    description: (p.description || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220),
    descriptionEn: '',
    descriptionAr: '',
    gallery: [],
  }));

  const productsData = {
    ...homePageData.productsSection,
    ...dict.productsSection,
    items: slimTopSaleProducts.length > 0 ? slimTopSaleProducts : homePageData.productsSection.items.map((item, i) => ({
      ...item,
      ...dict.productsSection.items[i]
    }))
  };
  const trustData = {
    ...homePageData.trustSection,
    ...dict.trustSection,
    warehouse: { ...homePageData.trustSection.warehouse, ...dict.trustSection?.warehouse },
    bulk: { ...homePageData.trustSection.bulk, ...dict.trustSection?.bulk },
    stats: homePageData.trustSection.stats.map((stat, i) => ({
      ...stat,
      ...dict.trustSection?.stats?.[i]
    }))
  };
  const rfqData = {
    ...homePageData.rfq,
    ...dict.rfq,
    features: homePageData.rfq.features.map((feature, i) => ({
      ...feature,
      ...dict.rfq?.features?.[i]
    }))
  };
  const socialProofData = dict.socialProof;
  const pressFeatureData = dict.pressFeature;
  const privateLabelData = dict.privateLabel;
  const videoSectionData = {
    ...homePageData.videoSection,
    ...dict.videoSection,
    features: (dict.videoSection?.features && dict.videoSection.features.length > 0)
      ? dict.videoSection.features
      : homePageData.videoSection?.features
  };
  const professionalCtaData = {
    ...homePageData.professionalCta,
    ...dict.professionalCta,
    href: getLocalizedHref(dict.professionalCta?.href || homePageData.professionalCta.href, lang)
  };
  const visionData = { ...homePageData.vision, ...dict.vision };

    return (
    <main className="min-h-screen">
      <Script
        id="home-breadcrumb"
        strategy="afterInteractive"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: lang === 'ar' ? 'الصفحة الرئيسية' : (lang === 'fr' ? 'Accueil' : 'Home'), url: `https://www.moroccanorganica.com${getLocalizedHref('/', lang)}` },
            ])
          )
        }}
      />
      <div className="relative z-10">
        <Hero data={heroData} lang={lang} />
        {/* Seamless Organic Curved Mist Transition into #E7EFD0 (zero straight horizontal line) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 w-full h-9 sm:h-20 z-[15]"
        >
          <defs>
            <linearGradient id="heroOrganicMist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFA" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#F5F8E8" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#E7EFD0" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M0 45 C280 115 520 15 800 70 S1200 125 1440 40 V160 H0Z"
            fill="url(#heroOrganicMist)"
          />
        </svg>
      </div>

      <div
        className="organic-home-experience relative isolate overflow-x-clip"
        style={{
          background: `
            radial-gradient(ellipse at 0% 35%, rgba(197, 217, 163, 0.28), transparent 42%),
            radial-gradient(ellipse at 100% 65%, rgba(197, 217, 163, 0.28), transparent 42%),
            linear-gradient(180deg, #E7EFD0 0%, #FAFBF0 18%, #F2F6E2 45%, #FAFBF0 72%, #E7EFD0 88%, #F4F6ED 100%)
          `,
        }}
      >
        <PrivateLabelSection data={privateLabelData} lang={lang} />
        <OrganicSectionTransition variant="C" />
        <TrustedSupplierSection data={categoriesData} />
        <OrganicSectionTransition variant="D" />
        <ProductsSection data={productsData} showCategories={false} layout="none" transparentBackground={true} />
      </div>
      <PressFeatureSection data={pressFeatureData} />
      <SocialProofSection data={socialProofData} />
      <TrustSection data={trustData} />
      <InstagramSection data={dict.instagram} />
      <RFQSection data={rfqData} aboutData={dict.about} />
      <ProductionVideoSection data={videoSectionData} lang={lang} />
      <ProfessionalCTASection data={professionalCtaData} />
      <VisionSection data={visionData} />
    </main>
  );
}
