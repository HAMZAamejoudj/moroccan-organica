export interface CategorySubcategory {
  id: string;
  slug: string;
  name: {
    en: string;
    ar: string;
    fr: string;
  };
}

export interface CategoryDefinition {
  id: string;
  slug: string;
  number: number;
  name: {
    en: string;
    ar: string;
    fr: string;
  };
  subcategories: CategorySubcategory[];
}

export const MAIN_CATEGORIES: CategoryDefinition[] = [
  {
    id: 'cat_natural_oils',
    slug: 'natural-oils',
    number: 1,
    name: {
      en: 'Natural Oils',
      ar: 'الزيوت الطبيعية',
      fr: 'Huiles Naturelles',
    },
    subcategories: [
      {
        id: 'carrier-oils',
        slug: 'carrier-oils',
        name: {
          en: 'Carrier Oils',
          ar: 'الزيوت الناقلة والنباتية',
          fr: 'Huiles Végétales & Support',
        },
      },
      {
        id: 'essential-oils',
        slug: 'essential-oils',
        name: {
          en: 'Essential Oils',
          ar: 'الزيوت الأساسية والعطرية',
          fr: 'Huiles Essentielles',
        },
      },
    ],
  },
  {
    id: 'cat_face_serums',
    slug: 'face-serums',
    number: 2,
    name: {
      en: 'Face Serums',
      ar: 'سيرومات الوجه',
      fr: 'Sérums Visage',
    },
    subcategories: [
      {
        id: 'active-ingredients',
        slug: 'active-ingredients',
        name: {
          en: 'Active Ingredients',
          ar: 'المكونات الفعالة النشطة',
          fr: 'Ingrédients Actifs',
        },
      },
      {
        id: 'skincare-serums',
        slug: 'skincare-serums',
        name: {
          en: 'Skincare Serums',
          ar: 'سيرومات العناية بالبشرة',
          fr: 'Sérums Soin de la Peau',
        },
      },
    ],
  },
  {
    id: 'cat_creams',
    slug: 'face-body-creams',
    number: 3,
    name: {
      en: 'Face & Body Creams',
      ar: 'كريمات الوجه والجسم',
      fr: 'Crèmes Visage & Corps',
    },
    subcategories: [
      {
        id: 'moisturizing-creams',
        slug: 'moisturizing-creams',
        name: {
          en: 'Moisturizing Creams',
          ar: 'كريمات الترطيب',
          fr: 'Crèmes Hydratantes',
        },
      },
      {
        id: 'nourishing-care',
        slug: 'nourishing-care',
        name: {
          en: 'Nourishing Care',
          ar: 'العناية المغذية للبشرة',
          fr: 'Soins Nourrissants',
        },
      },
      {
        id: 'body-butter',
        slug: 'body-butter',
        name: {
          en: 'Body Butter',
          ar: 'زبدة الجسم الطبيعية',
          fr: 'Beurre Corporel',
        },
      },
    ],
  },
  {
    id: 'cat_body_scrubs',
    slug: 'body-scrubs',
    number: 4,
    name: {
      en: 'Body Scrubs',
      ar: 'مقشرات الجسم',
      fr: 'Gommages Corporels',
    },
    subcategories: [
      {
        id: 'exfoliating-scrubs',
        slug: 'exfoliating-scrubs',
        name: {
          en: 'Exfoliating Scrubs',
          ar: 'مقشرات التقشير الطبيعية',
          fr: 'Gommages Exfoliants',
        },
      },
      {
        id: 'moroccan-hammam',
        slug: 'moroccan-hammam',
        name: {
          en: 'Moroccan Hammam Products',
          ar: 'منتجات الحمام المغربي التقليدي',
          fr: 'Produits de Hammam Marocain',
        },
      },
    ],
  },
  {
    id: 'cat_face_masks',
    slug: 'face-masks',
    number: 5,
    name: {
      en: 'Face Masks',
      ar: 'أقنعة الوجه',
      fr: 'Masques Visage',
    },
    subcategories: [
      {
        id: 'clay-masks',
        slug: 'clay-masks',
        name: {
          en: 'Clay Masks',
          ar: 'أقنعة الطين والغاسول',
          fr: 'Masques à l\'Argile & Ghassoul',
        },
      },
    ],
  },
  {
    id: 'cat_hydrolats',
    slug: 'hydrosols',
    number: 6,
    name: {
      en: 'Hydrosols & Floral Waters',
      ar: 'المقطرات ومياه الأزهار',
      fr: 'Hydrolats & Eaux Florales',
    },
    subcategories: [
      {
        id: 'floral-waters',
        slug: 'floral-waters',
        name: {
          en: 'Floral Waters',
          ar: 'مياه الأزهار المقطرة',
          fr: 'Eaux Florales',
        },
      },
      {
        id: 'herbal-hydrosols',
        slug: 'herbal-hydrosols',
        name: {
          en: 'Herbal Hydrosols',
          ar: 'المقطرات العشبية',
          fr: 'Hydrolats Botaniques',
        },
      },
    ],
  },
  {
    id: 'cat_amlo',
    slug: 'amlo',
    number: 7,
    name: {
      en: 'Amlo',
      ar: 'أملو',
      fr: 'Amlou',
    },
    subcategories: [
      {
        id: 'moroccan-amlou',
        slug: 'moroccan-amlou',
        name: {
          en: 'Moroccan Amlou',
          ar: 'أملو مغربي أصيل',
          fr: 'Amlou Marocain',
        },
      },
    ],
  },
];

// Product slug to category & subcategory mapping
export const PRODUCT_TO_SUBCATEGORY_MAP: Record<string, { categoryId: string; subcategoryId: string }> = {
  // 1. Natural Oils -> Carrier Oils
  'morocco-argan-oil-suppliers-wholesale': { categoryId: 'cat_natural_oils', subcategoryId: 'carrier-oils' },
  'prickly-pear-seeds-oil-wholesale-bulk': { categoryId: 'cat_natural_oils', subcategoryId: 'carrier-oils' },
  'moroccan-hair-oil-argan-repair-growth': { categoryId: 'cat_natural_oils', subcategoryId: 'carrier-oils' },
  'organic-black-seed-oil-cold-pressed': { categoryId: 'cat_natural_oils', subcategoryId: 'carrier-oils' },
  'cyperus-rotundus-oil-hair-removal': { categoryId: 'cat_natural_oils', subcategoryId: 'carrier-oils' },
  'organic-culinary-argan-oil-morocco': { categoryId: 'cat_natural_oils', subcategoryId: 'carrier-oils' },
  // 1. Natural Oils -> Essential Oils
  'frankincense-oil': { categoryId: 'cat_natural_oils', subcategoryId: 'essential-oils' },

  // 2. Face Serums -> Active Ingredients
  'moroccan-vitamin-c-serum-brightening': { categoryId: 'cat_face_serums', subcategoryId: 'active-ingredients' },
  'best-moroccan-hyaluronic-acid-serum': { categoryId: 'cat_face_serums', subcategoryId: 'active-ingredients' },
  // 2. Face Serums -> Skincare Serums
  'organic-moroccan-rose-water': { categoryId: 'cat_face_serums', subcategoryId: 'skincare-serums' },
  'hair-growth-serum-with-castor-oil': { categoryId: 'cat_face_serums', subcategoryId: 'skincare-serums' },

  // 3. Face & Body Creams -> Moisturizing Creams
  'anti-acne-cream-for-dry-skin': { categoryId: 'cat_creams', subcategoryId: 'moisturizing-creams' },
  // 3. Face & Body Creams -> Nourishing Care
  'regenerating-night-cream-with-verbena-extract': { categoryId: 'cat_creams', subcategoryId: 'nourishing-care' },
  // 3. Face & Body Creams -> Body Butter
  'raw-unrefined-organic-shea-butter-wholesale': { categoryId: 'cat_creams', subcategoryId: 'body-butter' },
  'beurre-de-karite-brut-bio-gros': { categoryId: 'cat_creams', subcategoryId: 'body-butter' },
  'زبدة-الشيا-العضوية-الخام-بالجملة': { categoryId: 'cat_creams', subcategoryId: 'body-butter' },

  // 4. Body Scrubs -> Exfoliating Scrubs
  'moroccan-exfoliating-scrub-and-clay-mask': { categoryId: 'cat_body_scrubs', subcategoryId: 'exfoliating-scrubs' },
  'prickly-pear-cactus-body-scrub': { categoryId: 'cat_body_scrubs', subcategoryId: 'exfoliating-scrubs' },
  'body-scrub-with-coffee': { categoryId: 'cat_body_scrubs', subcategoryId: 'exfoliating-scrubs' },
  // 4. Body Scrubs -> Moroccan Hammam Products
  'moroccan-black-soap-suppliers-wholesale': { categoryId: 'cat_body_scrubs', subcategoryId: 'moroccan-hammam' },
  'authentic-moroccan-kessa-exfoliating-glove': { categoryId: 'cat_body_scrubs', subcategoryId: 'moroccan-hammam' },
  'aker-fassi-clay-pot-mini-tagine-lip-stain': { categoryId: 'cat_body_scrubs', subcategoryId: 'moroccan-hammam' },
  'moroccan-aker-fassi-sabounia-soap-mask-wholesale': { categoryId: 'cat_body_scrubs', subcategoryId: 'moroccan-hammam' },
  'sabounia-marocaine-aker-fassi-savon-masque-gros': { categoryId: 'cat_body_scrubs', subcategoryId: 'moroccan-hammam' },
  'moroccan-aker-fassi-sabounia-wholesale-ar': { categoryId: 'cat_body_scrubs', subcategoryId: 'moroccan-hammam' },
  'moroccan-nila-sabounia-blue-soap-mask-wholesale': { categoryId: 'cat_body_scrubs', subcategoryId: 'moroccan-hammam' },
  'sabounia-marocaine-nila-bleu-savon-masque-gros': { categoryId: 'cat_body_scrubs', subcategoryId: 'moroccan-hammam' },
  'moroccan-nila-sabounia-wholesale-ar': { categoryId: 'cat_body_scrubs', subcategoryId: 'moroccan-hammam' },

  // 5. Face Masks -> Clay Masks
  'moroccan-ghassoul-clay-powder-wholesale': { categoryId: 'cat_face_masks', subcategoryId: 'clay-masks' },
  'moroccan-nila-powder': { categoryId: 'cat_face_masks', subcategoryId: 'clay-masks' },
  'fassi-powder': { categoryId: 'cat_face_masks', subcategoryId: 'clay-masks' },
  'moroccan-sidr-powder-wholesale': { categoryId: 'cat_face_masks', subcategoryId: 'clay-masks' },
  'rhassoul-clay-and-rose-water-face-mask': { categoryId: 'cat_face_masks', subcategoryId: 'clay-masks' },
  'red-clay-hair-mask': { categoryId: 'cat_face_masks', subcategoryId: 'clay-masks' },

  // 6. Hydrolats & Floral Waters (Dedicated Wholesale Entries)
  'moroccan-neroli-floral-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'floral-waters' },
  'moroccan-orange-blossom-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'floral-waters' },
  'moroccan-lavender-floral-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'floral-waters' },
  'moroccan-chamomile-floral-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'floral-waters' },
  'moroccan-peppermint-floral-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'herbal-hydrosols' },
  'moroccan-clove-floral-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'herbal-hydrosols' },
  'moroccan-sage-floral-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'herbal-hydrosols' },
  'moroccan-cannelle-cinnamon-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'herbal-hydrosols' },
  'moroccan-sidr-jujubier-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'herbal-hydrosols' },
  'moroccan-sweet-basil-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'herbal-hydrosols' },
  'moroccan-licorice-reglisse-hydrosol-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'herbal-hydrosols' },
  'moroccan-dried-damask-rosebuds-kelaat-mgouna-wholesale': { categoryId: 'cat_hydrolats', subcategoryId: 'floral-waters' },
  'boutons-de-rose-de-damas-seches-maroc-gros': { categoryId: 'cat_hydrolats', subcategoryId: 'floral-waters' },
  'moroccan-dried-damask-rosebuds-wholesale-ar': { categoryId: 'cat_hydrolats', subcategoryId: 'floral-waters' },

  // 7. Amlo
  'moroccan-amlou-with-almond-and-honey': { categoryId: 'cat_amlo', subcategoryId: 'moroccan-amlou' },
  'amlou-marocain-amandes-et-miel': { categoryId: 'cat_amlo', subcategoryId: 'moroccan-amlou' },
  'moroccan-amlou-almond-honey-ar': { categoryId: 'cat_amlo', subcategoryId: 'moroccan-amlou' },
};

/**
 * Returns category info for a given product slug or categoryId
 */
export function getCategoryAndSubcategory(slug?: string, categoryId?: string) {
  if (slug && PRODUCT_TO_SUBCATEGORY_MAP[slug]) {
    const map = PRODUCT_TO_SUBCATEGORY_MAP[slug];
    const cat = MAIN_CATEGORIES.find(c => c.id === map.categoryId);
    const sub = cat?.subcategories.find(s => s.id === map.subcategoryId);
    return { category: cat, subcategory: sub };
  }

  if (categoryId) {
    const cat = MAIN_CATEGORIES.find(c => c.id === categoryId);
    return { category: cat, subcategory: cat?.subcategories[0] };
  }

  return { category: undefined, subcategory: undefined };
}

export interface CategorizedNavProduct {
  id?: string;
  name: string;
  slug: string;
  href: string;
  image?: string;
  subcategoryId?: string;
  subcategoryName?: string;
}

export interface CategorizedGroup {
  id: string;
  slug: string;
  number: number;
  name: string;
  subcategories: {
    id: string;
    slug: string;
    name: string;
    products: CategorizedNavProduct[];
  }[];
  allProducts: CategorizedNavProduct[];
}

/**
 * Groups top products into the 5 Main Categories with their subcategories for the navbar
 */
export function groupProductsForNavbar(
  products: { id?: string; title?: string; name?: string; slug: string; image?: string; categoryId?: string }[],
  lang: string
): CategorizedGroup[] {
  const currentLang = (lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en') as 'en' | 'ar' | 'fr';

  return MAIN_CATEGORIES.map(cat => {
    const catName = cat.name[currentLang] || cat.name.en;

    const subcategoryMap: Record<string, CategorizedNavProduct[]> = {};
    for (const sub of cat.subcategories) {
      subcategoryMap[sub.id] = [];
    }

    const allCatProducts: CategorizedNavProduct[] = [];

    for (const prod of products) {
      const mapping = PRODUCT_TO_SUBCATEGORY_MAP[prod.slug];
      const belongsToCat = mapping?.categoryId === cat.id || prod.categoryId === cat.id;

      if (belongsToCat) {
        const subId = mapping?.subcategoryId || cat.subcategories[0]?.id;
        const subDef = cat.subcategories.find(s => s.id === subId);
        const subName = subDef ? (subDef.name[currentLang] || subDef.name.en) : '';

        const basePath = (prod as any).basePath || 'organica';
        const navProduct: CategorizedNavProduct = {
          id: prod.id,
          name: prod.name || prod.title || 'Product',
          slug: prod.slug,
          href: `/${basePath}/${prod.slug}`,
          image: prod.image,
          subcategoryId: subId,
          subcategoryName: subName,
        };

        if (subcategoryMap[subId]) {
          subcategoryMap[subId].push(navProduct);
        } else if (cat.subcategories[0]?.id) {
          subcategoryMap[cat.subcategories[0].id].push(navProduct);
        }

        allCatProducts.push(navProduct);
      }
    }

    const subcategoriesWithProducts = cat.subcategories.map(sub => ({
      id: sub.id,
      slug: sub.slug,
      name: sub.name[currentLang] || sub.name.en,
      products: subcategoryMap[sub.id] || [],
    }));

    return {
      id: cat.id,
      slug: cat.slug,
      number: cat.number,
      name: catName,
      subcategories: subcategoriesWithProducts,
      allProducts: allCatProducts,
    };
  });
}
