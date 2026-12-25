/**
 * Centralized Google Structured Data (JSON-LD) Schema Generators
 * 
 * Generates rich result schemas for Google Search, AI answers, and Knowledge Graph.
 * Reference: https://developers.google.com/search/docs/appearance/structured-data
 */

const BASE_URL = 'https://www.moroccanorganica.com';

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

function localizedUrl(path: string, lang: string): string {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const prefix = lang === 'en' ? '' : `/${lang}`;
    return `${BASE_URL}${prefix}${cleanPath === '/' ? '' : cleanPath}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. ORGANIZATION — Google Knowledge Panel + brand identity
// ─────────────────────────────────────────────────────────────────────────────

export function organizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        "name": "Moroccan Organica",
        "legalName": "Organica Group SARL",
        "alternateName": ["Organica Group", "MoroccanOrganica"],
        "url": BASE_URL,
        "logo": {
            "@type": "ImageObject",
            "url": `${BASE_URL}/images/logo.webp`,
            "width": 320,
            "height": 96
        },
        "image": `${BASE_URL}/images/logo.webp`,
        "description": "Moroccan manufacturer and exporter of certified organic argan oil, prickly pear seed oil, black soap, ghassoul clay, rose water and natural cosmetics. Wholesale, private label and OEM.",
        "foundingDate": "2016",
        "foundingLocation": {
            "@type": "Place",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "Marrakech",
                "addressCountry": "MA"
            }
        },
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "JW8W+XC8, Rue El Bayrouni",
            "addressLocality": "Marrakech",
            "postalCode": "40150",
            "addressRegion": "Marrakech-Safi",
            "addressCountry": "MA"
        },
        "contactPoint": [
            {
                "@type": "ContactPoint",
                "telephone": "+212-648-273228",
                "contactType": "sales",
                "availableLanguage": ["English", "French", "Arabic"],
                "areaServed": "Worldwide"
            },
            {
                "@type": "ContactPoint",
                "email": "inquiry@moroccanorganica.com",
                "contactType": "sales"
            },
            {
                "@type": "ContactPoint",
                "email": "orders@moroccanorganica.com",
                "contactType": "orders"
            },
            {
                "@type": "ContactPoint",
                "email": "contact@moroccanorganica.com",
                "contactType": "customer service"
            }
        ],
        "sameAs": [
            "https://www.facebook.com/moroccanorganica/",
            "https://www.instagram.com/moroccanorganic/",
            "https://x.com/morocanorganica",
            "https://www.pinterest.com/moroccanorganicproducts/",
            "https://www.linkedin.com/in/organicamoroccanorganica/",
            "https://www.tiktok.com/@moroccanbeauty_shop"
        ],
        "numberOfEmployees": {
            "@type": "QuantitativeValue",
            "minValue": 10,
            "maxValue": 50
        },
        "knowsAbout": [
            "Argan Oil Production",
            "Prickly Pear Seed Oil",
            "Moroccan Black Soap",
            "Ghassoul Clay",
            "Rose Water",
            "Private Label Cosmetics",
            "OEM Manufacturing",
            "Organic Certifications"
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Moroccan Organic Beauty Products",
            "itemListElement": [
                {
                    "@type": "OfferCatalog",
                    "name": "Vegetable Oils",
                    "description": "Argan oil, prickly pear seed oil, and other cold-pressed organic oils"
                },
                {
                    "@type": "OfferCatalog",
                    "name": "Essential Oils",
                    "description": "Pure essential oils distilled from Moroccan aromatic plants"
                },
                {
                    "@type": "OfferCatalog",
                    "name": "Traditional Skincare",
                    "description": "Black soap, ghassoul clay, rose water, and natural skincare preparations"
                }
            ]
        }
    };
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. LOCAL BUSINESS — Google Maps + local pack
// ─────────────────────────────────────────────────────────────────────────────

export function localBusinessSchema() {
    return {
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "Manufacturer"],
        "@id": `${BASE_URL}/#localbusiness`,
        "name": "Moroccan Organica — Organica Group SARL",
        "image": `${BASE_URL}/images/logo.webp`,
        "url": BASE_URL,
        "telephone": "+212-648-273228",
        "email": "inquiry@moroccanorganica.com",
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "JW8W+XC8, Rue El Bayrouni",
            "addressLocality": "Marrakech",
            "postalCode": "40150",
            "addressRegion": "Marrakech-Safi",
            "addressCountry": "MA"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 31.617413,
            "longitude": -8.053922
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "09:00",
                "closes": "18:00"
            }
        ],
        "areaServed": {
            "@type": "GeoCircle",
            "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": 31.617413,
                "longitude": -8.053922
            },
            "geoRadius": "20000 km"
        },
        "parentOrganization": {
            "@id": `${BASE_URL}/#organization`
        }
    };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. BREADCRUMB LIST — All pages
// ─────────────────────────────────────────────────────────────────────────────

export interface BreadcrumbItem {
    name: string;
    url?: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.name,
            ...(item.url ? { "item": item.url } : {})
        }))
    };
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. PRODUCT — Shop product detail pages
// ─────────────────────────────────────────────────────────────────────────────

export interface ProductSchemaInput {
    name: string;
    description: string;
    image: string;
    price: number;
    currency?: string;
    slug: string;
    lang: string;
    basePath?: 'shop' | 'organica';
    category?: string;
    sku?: string;
    availability?: boolean;
    brand?: string;
}

export function productSchema(input: ProductSchemaInput) {
    const section = input.basePath || 'shop';
    const url = localizedUrl(`/${section}/${input.slug}`, input.lang);
    const imageUrl = input.image.startsWith('http') ? input.image : `${BASE_URL}${input.image}`;

    return {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": input.name,
        "description": input.description,
        "image": imageUrl,
        "url": url,
        "sku": input.sku || input.slug,
        "brand": {
            "@type": "Brand",
            "name": input.brand || "Moroccan Organica"
        },
        "manufacturer": {
            "@id": `${BASE_URL}/#organization`
        },
        ...(input.category ? { "category": input.category } : {}),
        "offers": {
            "@type": "Offer",
            "url": url,
            "priceCurrency": input.currency || "USD",
            "price": (Number(input.price) > 0 ? Number(input.price) : 15).toFixed(2),
            "priceValidUntil": "2027-12-31",
            "itemCondition": "https://schema.org/NewCondition",
            "availability": input.availability !== false
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            "seller": {
                "@id": `${BASE_URL}/#organization`
            },
            "hasMerchantReturnPolicy": {
                "@type": "MerchantReturnPolicy",
                "applicableCountry": "MA",
                "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
                "merchantReturnDays": 14,
                "returnMethod": "https://schema.org/ReturnByMail",
                "returnFees": "https://schema.org/ReturnShippingFees"
            },
            "shippingDetails": {
                "@type": "OfferShippingDetails",
                "shippingDestination": {
                    "@type": "DefinedRegion",
                    "addressCountry": ["MA", "US", "GB", "FR", "DE", "AE", "SA", "CA"]
                },
                "deliveryTime": {
                    "@type": "ShippingDeliveryTime",
                    "handlingTime": {
                        "@type": "QuantitativeValue",
                        "minValue": 1,
                        "maxValue": 2,
                        "unitCode": "DAY"
                    },
                    "transitTime": {
                        "@type": "QuantitativeValue",
                        "minValue": 3,
                        "maxValue": 7,
                        "unitCode": "DAY"
                    }
                }
            }
        },
        "additionalProperty": [
            {
                "@type": "PropertyValue",
                "name": "Certification",
                "value": "ISO 22716 · ECOCERT · USDA Organic. COA.SDS."
            }
        ]
    };
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. ARTICLE — Blog post pages
// ─────────────────────────────────────────────────────────────────────────────

export interface ArticleSchemaInput {
    title: string;
    description?: string;
    image?: string;
    slug: string;
    lang: string;
    publishedAt?: string;
    updatedAt?: string;
    authorName?: string;
    tags?: string[];
    category?: string;
}

function truncateCleanly(text: string, maxLen = 200): string {
    const cleaned = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (cleaned.length <= maxLen) return cleaned;
    const sliced = cleaned.slice(0, maxLen - 1);
    const lastSpace = sliced.lastIndexOf(' ');
    return (lastSpace > maxLen * 0.7 ? sliced.slice(0, lastSpace) : sliced).trim() + '…';
}

export function articleSchema(input: ArticleSchemaInput) {
    const url = localizedUrl(`/blog-details/${input.slug}`, input.lang);
    const imageUrl = input.image
        ? (input.image.startsWith('http') ? input.image : `${BASE_URL}${input.image}`)
        : `${BASE_URL}/images/logo.webp`;
    const cleanDescription = input.description ? truncateCleanly(input.description, 220) : input.title;

    return {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": input.title,
        "description": cleanDescription,
        "image": imageUrl,
        "url": url,
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url
        },
        "author": {
            "@type": "Person",
            "name": input.authorName || "Mr. Hassan — Organica Group Production Manager",
            "jobTitle": "Production Manager",
            "url": `${BASE_URL}/organica/about-organica-group-sarl`,
            "worksFor": {
                "@id": `${BASE_URL}/#organization`
            }
        },
        "publisher": {
            "@type": "Organization",
            "@id": `${BASE_URL}/#organization`,
            "name": "Moroccan Organica",
            "logo": {
                "@type": "ImageObject",
                "url": `${BASE_URL}/images/logo.webp`
            }
        },
        ...(input.publishedAt ? { "datePublished": input.publishedAt } : {}),
        ...(input.updatedAt ? { "dateModified": input.updatedAt } : { ...(input.publishedAt ? { "dateModified": input.publishedAt } : {}) }),
        ...(input.tags && input.tags.length > 0 ? { "keywords": input.tags.join(", ") } : {}),
        ...(input.category ? { "articleSection": input.category } : {}),
        "inLanguage": input.lang === 'ar' ? 'ar' : (input.lang === 'fr' ? 'fr' : 'en')
    };
}

// ─────────────────────────────────────────────────────────────────────────────
// 5B. FAQ PAGE — FAQ pages & Blog post FAQ sections (AI Overviews / Rich Results)
// ─────────────────────────────────────────────────────────────────────────────

export interface FaqSchemaItem {
    question: string;
    answer: string;
}

export function faqPageSchema(items: FaqSchemaItem[]) {
    const valid = items
        .map((item) => ({
            question: item.question.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
            answer: item.answer.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
        }))
        .filter((item) => item.question.length > 5 && item.answer.length > 10);

    if (valid.length === 0) return null;

    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": valid.map((item) => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
            }
        }))
    };
}

/**
 * Extracts FAQ Q&A pairs from article HTML when a "Frequently Asked Questions"
 * (or FR/AR equivalent) heading is followed by <h3>Question</h3><p>Answer</p> blocks.
 */
export function extractFaqsFromHtml(html: string | null | undefined): FaqSchemaItem[] {
    if (!html || typeof html !== 'string') return [];

    const faqSectionMatch = html.match(/<h2[^>]*>[^<]*(?:frequently asked questions|faq|questions fr[ée]quentes|الأسئلة الشائعة)[^<]*<\/h2>([\s\S]*?)(?=<h2\b|$)/i);
    if (!faqSectionMatch) return [];

    const section = faqSectionMatch[1];
    const items: FaqSchemaItem[] = [];
    const qaRegex = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
    let match: RegExpExecArray | null;

    while ((match = qaRegex.exec(section)) !== null) {
        const question = match[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        const answer = match[2].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        if (question && answer) {
            items.push({ question, answer });
        }
    }

    return items;
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. CONTACT PAGE — ContactPage rich result
// ─────────────────────────────────────────────────────────────────────────────

export function contactPageSchema(lang: string) {
    return {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": lang === 'ar' ? "اتصل بنا" : (lang === 'fr' ? "Nous Contacter" : "Contact Us"),
        "url": localizedUrl('/contact', lang),
        "description": lang === 'ar'
            ? "تواصل مع Moroccan Organica لمنتجات التجميل العضوية المغربية بالجملة"
            : (lang === 'fr'
                ? "Contactez Moroccan Organica pour les produits cosmétiques biologiques marocains en gros"
                : "Get in touch with Moroccan Organica for wholesale premium Moroccan organic beauty products"),
        "mainEntity": {
            "@id": `${BASE_URL}/#organization`
        }
    };
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. COLLECTION PAGE — Product listing / shop pages
// ─────────────────────────────────────────────────────────────────────────────

export interface CollectionProduct {
    name: string;
    url: string;
    image?: string;
    price?: number;
}

export function collectionPageSchema(
    name: string,
    description: string,
    url: string,
    products: CollectionProduct[]
) {
    const listedProducts = products.slice(0, 30);
    return {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": name,
        "description": description,
        "url": url,
        "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": listedProducts.length,
            "itemListElement": listedProducts.map((product, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "name": product.name,
                "url": product.url,
                ...(product.image ? { "image": product.image.startsWith('http') ? product.image : `${BASE_URL}${product.image}` } : {})
            }))
        }
    };
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. WEBPAGE — Generic web page schema (about, private-label, etc.)
// ─────────────────────────────────────────────────────────────────────────────

export function webPageSchema(
    name: string,
    description: string,
    url: string,
    type: string = "WebPage"
) {
    return {
        "@context": "https://schema.org",
        "@type": type,
        "name": name,
        "description": description,
        "url": url,
        "isPartOf": {
            "@type": "WebSite",
            "@id": `${BASE_URL}/#website`
        },
        "publisher": {
            "@id": `${BASE_URL}/#organization`
        }
    };
}

// ─────────────────────────────────────────────────────────────────────────────
// UTILITY: Render multiple schemas as a single JSON-LD script body
// ─────────────────────────────────────────────────────────────────────────────

export function renderSchemas(...schemas: object[]): string {
    if (schemas.length === 1) {
        return JSON.stringify(schemas[0]);
    }
    // Use @graph to bundle multiple schemas in one script tag
    return JSON.stringify({
        "@context": "https://schema.org",
        "@graph": schemas.map(s => {
            // Remove redundant @context from each item
            const { "@context": _, ...rest } = s as any;
            return rest;
        })
    });
}
