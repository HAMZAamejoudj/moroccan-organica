import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { BATCH_PRODUCTS as BATCH_2 } from './wholesale-content/batch2-masks-butter.mjs';
import { BATCH_PRODUCTS as BATCH_3 } from './wholesale-content/batch3-hydrosols-a.mjs';
import { BATCH_PRODUCTS as BATCH_4 } from './wholesale-content/batch4-hydrosols-b.mjs';
import { ENGLISH_PRODUCTS_DATA_PART_1 } from './english-products-data-1.mjs';
import { ENGLISH_PRODUCTS_DATA_PART_2 } from './english-products-data-2.mjs';
import { ARABIC_PRODUCTS_DATA as AR_1 } from './arabic-products-data-1.mjs';
import { ARABIC_PRODUCTS_DATA_2 as AR_2 } from './arabic-products-data-2.mjs';
import { ARABIC_PRODUCTS_DATA_3 as AR_3 } from './arabic-products-data-3.mjs';
import { ARABIC_PRODUCTS_DATA_4 as AR_4 } from './arabic-products-data-4.mjs';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const ALL_WHOLESALE_CONTENT = [...BATCH_2, ...BATCH_3, ...BATCH_4];
const ALL_SHOP_EN = { ...ENGLISH_PRODUCTS_DATA_PART_1, ...ENGLISH_PRODUCTS_DATA_PART_2 };
const ALL_SHOP_AR = { ...AR_1, ...AR_2, ...AR_3, ...AR_4 };

// The 12 products that previously shared a DB row with /shop:
// Create dedicated wholesale Product rows (placement = 'catalogue') with unique slugs & SKUs
const SHARED_PRODUCTS_MAP = [
  {
    shopProductId: 'b1eaf24e-13bb-49bf-a968-7a823281aea5',
    shopSku: 'MO-HV-2928',
    shopCategoryId: 'cat_vegetable_oils',
    wholesaleSku: 'WS-HV-2928',
    wholesaleCategoryId: 'cat_creams',
    slugs: {
      en: 'raw-unrefined-organic-shea-butter-wholesale',
      fr: 'beurre-de-karite-brut-bio-gros',
      ar: 'زبدة-الشيا-العضوية-الخام-بالجملة',
    },
    frRetail: {
      name: 'Beurre de Karité Pur et Naturel',
      desc: 'Beurre de karité brut non raffiné 100% pur et naturel pour nourrir intensément la peau sèche et les cheveux.',
      story: 'Notre beurre de karité pur et non raffiné est récolté de manière éthique et pressé à froid pour préserver toutes ses vitamines naturelles A, D, E et F. Véritable soin multi-usages du quotidien, il protège, apaise et assouplit durablement le visage, le corps et les pointes sèches.',
      ingredients: '100% Butyrospermum Parkii (Shea) Butter pur et non raffiné',
      usage: 'Faites fondre une noisette au creux de la main puis massez délicatement sur le corps, les lèvres ou les longueurs capillaires.',
    },
  },
  {
    shopProductId: 'd1ba24bf-c366-4992-810f-33f52b956d3e',
    shopSku: 'MO-HY-5050',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-5050',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-sweet-basil-hydrosol-wholesale',
      fr: 'hydrolat-de-basilic-bio-gros',
      ar: 'مقطر-الحبق-الريحان-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Basilic Pur',
      desc: 'Eau florale de basilic doux distillée à la vapeur pour tonifier, purifier et raviver l’éclat des peaux fatiguées.',
      story: 'Obtenu par distillation lente à la vapeur d’eau de feuilles fraîches de basilic doux, cet hydrolat 100% pur et sans alcool offre un tonique botanique vivifiant idéal pour clarifier les peaux mixtes à grasses et rafraîchir le cuir chevelu.',
      ingredients: '100% Ocimum Basilicum Leaf Water, sans conservateur ni alcool',
      usage: 'Vaporisez sur le visage propre matin et soir comme lotion tonique avant votre sérum ou huile végétale.',
    },
  },
  {
    shopProductId: '70b35d4b-f299-4d4a-8c80-36d7c12a02aa',
    shopSku: 'MO-HY-2855',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-2855',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-cannelle-cinnamon-hydrosol-wholesale',
      fr: 'hydrolat-de-cannelle-bio-gros',
      ar: 'مقطر-القرفة-العضوي-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Cannelle',
      desc: 'Eau aromatique de cannelle distillée à la vapeur, tonifiante et purifiante pour réveiller les peaux ternes.',
      story: 'Distillé avec soin à la vapeur d’eau, notre hydrolat de cannelle associe des notes chaudes et épicées à une action purifiante et stimulante douce, parfait en brume corporelle tonifiante ou en soin purifiant dilué.',
      ingredients: '100% Cinnamomum Zeylanicum Bark Water, 100% pur et naturel',
      usage: 'Appliquez sur un coton ou en brume diluée sur les zones ciblées, en évitant le contour des yeux.',
    },
  },
  {
    shopProductId: '77f2c283-e784-42ab-88c3-08f59bc9d273',
    shopSku: 'MO-HY-4911',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-4911',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-sage-floral-hydrosol-wholesale',
      fr: 'hydrolat-de-sauge-bio-gros',
      ar: 'مقطر-الميرمية-العضوي-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Sauge',
      desc: 'Eau florale de sauge officinale 100% pure pour rééquilibrer l’excès de sébum et resserrer les pores.',
      story: 'Issu de la distillation à la vapeur des sommités fleuries de sauge, cet hydrolat purifiant aide à matifier les peaux mixtes à grasses, affiner le grain de peau et réguler les cuirs chevelus à tendance grasse.',
      ingredients: '100% Salvia Officinalis Leaf Water, sans alcool ni parfum ajouté',
      usage: 'Vaporisez sur peau nettoyée matin et soir ou appliquez sur les racines capillaires en friction douce.',
    },
  },
  {
    shopProductId: 'e8df68e0-fc87-4361-a6e0-9635a0f08b53',
    shopSku: 'MO-HY-4065',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-4065',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-clove-floral-hydrosol-wholesale',
      fr: 'hydrolat-de-clou-de-girofle-gros',
      ar: 'مقطر-براعم-القرنفل-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Clou de Girofle',
      desc: 'Hydrolat purifiant de clous de girofle distillé à la vapeur pour assainir les peaux à imperfections et fortifier le cuir chevelu.',
      story: 'Notre hydrolat de clou de girofle conserve les fractions aromatiques douces du bouton floral dans une base aqueuse pure. Idéal en lotion assainissante pour les peaux sujettes aux imperfections ou en eau de rinçage fortifiante pour les cheveux.',
      ingredients: '100% Eugenia Caryophyllus Bud Water, pur et sans additifs',
      usage: 'Appliquez localement au coton sur les imperfections ou vaporisez sur le cuir chevelu avant le coiffage.',
    },
  },
  {
    shopProductId: '637af1fb-a886-4f08-9e04-0f42d414cf9d',
    shopSku: 'MO-HY-4397',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-4397',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-chamomile-floral-hydrosol-wholesale',
      fr: 'hydrolat-de-camomille-bio-gros',
      ar: 'مقطر-البابونج-العضوي-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Camomille',
      desc: 'Eau florale de camomille ultra-douce pour calmer les rougeurs, apaiser les peaux sensibles et défatiguer le regard.',
      story: 'Distillée délicatement à la vapeur de fleurs de camomille fraîchement récoltées, cette eau florale apaisante réconforte immédiatement les peaux réactives, sensibles ou échauffées et illumine naturellement les cheveux clairs.',
      ingredients: '100% Matricaria Recutita Flower Water, sans conservateur',
      usage: 'Vaporisez généreusement sur le visage ou imbibez deux compresses pour apaiser le contour des yeux.',
    },
  },
  {
    shopProductId: 'd540f99e-8b50-4503-99e3-2860679d4b6a',
    shopSku: 'MO-HY-5831',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-5831',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-peppermint-floral-hydrosol-wholesale',
      fr: 'hydrolat-de-menthe-poivree-gros',
      ar: 'مقطر-النعناع-الفلفلي-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Menthe Poivrée',
      desc: 'Eau florale rafraîchissante de menthe poivrée pour tonifier la peau, resserrer les pores et procurer un effet frais immédiat.',
      story: 'Distillé à la vapeur à partir de feuilles fraîches de menthe poivrée, cet hydrolat revitalisant rafraîchit instantanément le teint, apaise les sensations d’échauffement après le soleil et dynamise les jambes lourdes.',
      ingredients: '100% Mentha Piperita Leaf Water, 100% pur et naturel',
      usage: 'Conservez au frais et vaporisez sur le visage, la nuque ou le corps dès que vous avez besoin de fraîcheur.',
    },
  },
  {
    shopProductId: 'e02159ee-6f1c-4c3c-be00-445e31d81e53',
    shopSku: 'MO-HY-7556',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-7556',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-neroli-floral-hydrosol-wholesale',
      fr: 'hydrolat-de-neroli-bio-gros',
      ar: 'ماء-زهر-البرتقال-النيرولي-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Néroli (Eau de Fleur d’Oranger)',
      desc: 'Eau florale précieuse de fleurs de bigaradier pour hydrater, apaiser les peaux sèches et illuminer le teint.',
      story: 'Distillé artisanalement à la vapeur de fleurs fraîches de bigaradier, notre hydrolat de néroli dégage un parfum délicat et réconfortant tout en adoucissant les peaux sèches, délicates ou déshydratées.',
      ingredients: '100% Citrus Aurantium Amara Flower Water, pur et sans alcool',
      usage: 'Vaporisez matin et soir sur peau propre avant votre huile d’argan ou votre crème hydratante.',
    },
  },
  {
    shopProductId: '15593a5d-6e6a-4cc5-b5a4-02d59017e0d7',
    shopSku: 'MO-HY-1573',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-1573',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-orange-blossom-hydrosol-wholesale',
      fr: 'hydrolat-dorange-douce-bio-gros',
      ar: 'مقطر-البرتقال-المغربي-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat d’Orange Douce',
      desc: 'Eau florale vitaminée et tonifiante d’orange douce pour réveiller l’éclat naturel des peaux ternes et fatiguées.',
      story: 'Issu de la distillation douce à la vapeur, notre hydrolat d’orange laisse la peau souple, lumineuse et délicatement parfumée d’agrumes frais. Parfait en lotion quotidienne coup d’éclat.',
      ingredients: '100% Citrus Aurantium Dulcis Water, sans conservateur synthétique',
      usage: 'Appliquez en brume légère sur le visage le matin pour tonifier la peau et réveiller le teint.',
    },
  },
  {
    shopProductId: '455e49aa-ef53-4274-964a-d9ccbc9d4c23',
    shopSku: 'MO-HY-8665',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-8665',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-licorice-reglisse-hydrosol-wholesale',
      fr: 'hydrolat-de-reglisse-bio-gros',
      ar: 'مقطر-عرق-السوس-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Réglisse',
      desc: 'Hydrolat botanique de racine de réglisse pour unifier le teint, estomper l’aspect des taches et apaiser la peau.',
      story: 'Distillé lentement à la vapeur de racines de réglisse sélectionnées, cet hydrolat doux aide à raviver la luminosité du visage, calmer les peaux sensibles et préparer la peau aux soins éclaircissants naturels.',
      ingredients: '100% Glycyrrhiza Glabra Root Water, 100% pur et naturel',
      usage: 'Vaporisez sur le visage propre matin et soir ou incorporez-le à vos masques d’argile maison.',
    },
  },
  {
    shopProductId: 'a2f9257b-910c-4a0d-ba08-4bf0b0a3726c',
    shopSku: 'MO-HY-1479',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-1479',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-lavender-floral-hydrosol-wholesale',
      fr: 'hydrolat-de-lavande-atlas-gros',
      ar: 'مقطر-الخزامى-اللافندر-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Lavande',
      desc: 'Eau florale pure de lavande fine pour purifier, apaiser les peaux sensibles ou sujettes aux rougeurs et relaxer.',
      story: 'Distillée à la vapeur à partir de fleurs de lavande de montagne, cette eau florale polyvalente équilibre les peaux mixtes, calme les irritations après le rasage ou l’exposition solaire et parfume délicatement le linge et l’oreiller.',
      ingredients: '100% Lavandula Angustifolia Flower Water, sans alcool',
      usage: 'Vaporisez sur le visage, le corps ou le cuir chevelu après la douche pour un effet apaisant immédiat.',
    },
  },
  {
    shopProductId: 'f86d7217-b58a-4e43-8764-86353277600a',
    shopSku: 'MO-HY-5367',
    shopCategoryId: 'cat_hydrolats',
    wholesaleSku: 'WS-HY-5367',
    wholesaleCategoryId: 'cat_hydrolats',
    slugs: {
      en: 'moroccan-sidr-jujubier-hydrosol-wholesale',
      fr: 'hydrolat-de-jujubier-sidr-gros',
      ar: 'مقطر-السدر-الطبيعي-بالجملة',
    },
    frRetail: {
      name: 'Hydrolat de Jujubier (Sidr)',
      desc: 'Eau botanique de feuilles de Sidr (Jujubier) pour fortifier les cheveux, apaiser le cuir chevelu et purifier la peau.',
      story: 'Distillé à la vapeur de feuilles de Sidr marocain récoltées avec soin, cet hydrolat traditionnel est apprécié pour nettoyer en douceur le cuir chevelu, calmer les démangeaisons et apporter vitalité et brillance aux cheveux.',
      ingredients: '100% Ziziphus Lotus Leaf Water, 100% pur et sans additifs',
      usage: 'Vaporisez directement sur les racines capillaires ou utilisez-le pour préparer vos soins à la poudre de Sidr.',
    },
  },
];

function buildRetailEnHtml(item) {
  const benefitsList = (item.benefits || [])
    .map((b) => `    <li><strong>${b.title}:</strong> ${b.desc}</li>`)
    .join('\n');
  const howToUseList = (item.howToUse || [])
    .map((u) => `    <li><strong>${u.title}:</strong> ${u.desc}</li>`)
    .join('\n');
  return `<div class="product-description space-y-6">
  <div class="product-story mb-6">
    <h3 class="text-xl font-bold text-emerald-950 mb-2">${item.title}: 100% Pure and Natural</h3>
    <p class="text-slate-700 leading-relaxed text-base mb-4">${item.story}</p>
    <ul class="list-disc pl-5 space-y-1.5 text-slate-700">
      <li><strong>Ingredients:</strong> ${item.ingredients}</li>
      <li>No additives or preservatives</li>
      <li>${item.extraction}</li>
      <li>Cruelty-free and vegan</li>
    </ul>
  </div>
  <div class="product-benefits mb-6">
    <h3 class="text-xl font-bold text-emerald-950 mb-3">Product Benefits:</h3>
    <ul class="space-y-3 text-slate-700">
${benefitsList}
    </ul>
  </div>
  <div class="how-to-use mb-6">
    <h3 class="text-xl font-bold text-emerald-950 mb-3">How to Use:</h3>
    <ul class="space-y-2 text-slate-700">
${howToUseList}
    </ul>
  </div>
</div>`;
}

function buildRetailArHtml(item) {
  const benefitsList = (item.details?.benefits || [])
    .map((b) => `    <li>${b}</li>`)
    .join('\n');
  return `<div class="product-description space-y-6" dir="rtl">
  <div class="product-story mb-6">
    <h3 class="text-xl font-bold text-[#606C38] mb-3">قصة المنتج</h3>
    <p class="text-slate-700 leading-relaxed text-base">${item.story}</p>
  </div>
  <div class="product-details mb-6">
    <h3 class="text-xl font-bold text-[#606C38] mb-3">تفاصيل المنتج والفوائد الرئيسية</h3>
    <ul class="list-disc pr-5 space-y-2 text-slate-700">
      <li><strong>المكونات:</strong> ${item.details?.ingredients || ''}</li>
      <li><strong>بلد المنشأ:</strong> ${item.details?.origin || 'المغرب'}</li>
      <li><strong>مدة الصلاحية:</strong> ${item.details?.shelfLife || ''}</li>
${benefitsList}
    </ul>
  </div>
  <div class="how-to-use mb-6">
    <h3 class="text-xl font-bold text-[#606C38] mb-3">طريقة الاستخدام</h3>
    <p class="text-slate-700 leading-relaxed text-base">${item.howToUse}</p>
  </div>
</div>`;
}

function buildRetailFrHtml(fr) {
  return `<div class="product-description space-y-6">
  <div class="product-story mb-6">
    <h3 class="text-xl font-bold text-emerald-950 mb-2">${fr.name} — 100% Pur & Naturel</h3>
    <p class="text-slate-700 leading-relaxed text-base mb-4">${fr.story}</p>
    <ul class="list-disc pl-5 space-y-1.5 text-slate-700">
      <li><strong>Ingrédients :</strong> ${fr.ingredients}</li>
      <li>Sans alcool, sans parabènes et sans conservateurs synthétiques</li>
      <li>Origine certifiée et traçabilité directe du Maroc</li>
    </ul>
  </div>
  <div class="how-to-use mb-6">
    <h3 class="text-xl font-bold text-emerald-950 mb-3">Conseils d'utilisation</h3>
    <p class="text-slate-700 leading-relaxed text-base">${fr.usage}</p>
  </div>
</div>`;
}

async function main() {
  console.log('=== Separating Wholesale (Top Selling Catalog) from Shop Products ===\n');

  const now = new Date().toISOString();
  let createdCount = 0;
  let updatedWholesaleCount = 0;
  let restoredShopCount = 0;

  for (const cfg of SHARED_PRODUCTS_MAP) {
    // 1. Fetch shop product & its images by exact SKU
    const { data: shopProd, error: shopErr } = await supabase
      .from('Product')
      .select('*, images:ProductImage(*)')
      .eq('sku', cfg.shopSku)
      .single();

    if (shopErr || !shopProd) {
      console.error(`[ERROR] Could not fetch shop product ${cfg.shopSku}:`, shopErr?.message);
      process.exit(1);
    }

    const contentEntry = ALL_WHOLESALE_CONTENT.find((c) => c.productId === shopProd.id);
    if (!contentEntry) {
      console.error(`[ERROR] Missing E-E-A-T content entry for ${cfg.shopSku} (${shopProd.id})`);
      process.exit(1);
    }

    // 2. Check if dedicated wholesale Product already exists by SKU
    const { data: existingWs } = await supabase
      .from('Product')
      .select('id, sku')
      .eq('sku', cfg.wholesaleSku)
      .maybeSingle();

    let wsProductId = existingWs?.id;

    if (!wsProductId) {
      wsProductId = crypto.randomUUID();
      const { error: insErr } = await supabase.from('Product').insert({
        id: wsProductId,
        categoryId: cfg.wholesaleCategoryId,
        basePrice: Number(shopProd.basePrice) || 0,
        sku: cfg.wholesaleSku,
        stock: Number(shopProd.stock) || 100,
        isAvailable: true,
        isFeatured: false,
        isTopSale: false,
        placement: 'catalogue',
        createdAt: now,
        updatedAt: now,
      });

      if (insErr) {
        console.error(`[ERROR] Failed to insert wholesale product ${cfg.wholesaleSku}:`, insErr.message);
        process.exit(1);
      }

      // Copy images from shop product
      const imgs = (shopProd.images || []).map((img) => ({
        id: crypto.randomUUID(),
        productId: wsProductId,
        url: img.url,
        isPrimary: !!img.isPrimary,
      }));
      if (imgs.length > 0) {
        const { error: imgErr } = await supabase.from('ProductImage').insert(imgs);
        if (imgErr) {
          console.error(`[ERROR] Failed to copy images for ${cfg.wholesaleSku}:`, imgErr.message);
        }
      }
      createdCount++;
      console.log(`[CREATED] ${cfg.wholesaleSku} (${wsProductId.slice(0, 8)}) | cat=${cfg.wholesaleCategoryId} | imgs=${imgs.length}`);
    } else {
      await supabase
        .from('Product')
        .update({
          categoryId: cfg.wholesaleCategoryId,
          placement: 'catalogue',
          isAvailable: true,
          updatedAt: now,
        })
        .eq('id', wsProductId);
      updatedWholesaleCount++;
      console.log(`[EXISTS]  ${cfg.wholesaleSku} (${wsProductId.slice(0, 8)}) — updating translations`);
    }

    // 3. Upsert EN/FR/AR wholesale E-E-A-T translations on the dedicated wholesale product
    for (const lang of ['en', 'fr', 'ar']) {
      const t = contentEntry.translations[lang];
      const slug = cfg.slugs[lang];

      const { data: existingTrans } = await supabase
        .from('ProductTranslation')
        .select('id')
        .eq('productId', wsProductId)
        .eq('language', lang)
        .maybeSingle();

      const payload = {
        name: t.name,
        h1: t.h1,
        description: t.description,
        details: t.details,
        slug,
        metaTitle: t.metaTitle,
        metaDesc: t.metaDesc,
        keywords: t.keywords,
      };

      if (existingTrans) {
        const { error: upErr } = await supabase
          .from('ProductTranslation')
          .update(payload)
          .eq('id', existingTrans.id);
        if (upErr) console.error(`[FAIL WS TRANS UPDATE] ${cfg.wholesaleSku} (${lang}):`, upErr.message);
      } else {
        const { error: insTransErr } = await supabase.from('ProductTranslation').insert({
          id: crypto.randomUUID(),
          productId: wsProductId,
          language: lang,
          ...payload,
        });
        if (insTransErr) console.error(`[FAIL WS TRANS INSERT] ${cfg.wholesaleSku} (${lang}):`, insTransErr.message);
      }
    }

    // 4. Restore retail B2C content on the original /shop Product row
    await supabase
      .from('Product')
      .update({
        categoryId: cfg.shopCategoryId,
        placement: 'shop',
        updatedAt: now,
      })
      .eq('id', shopProd.id);

    const shopEn = ALL_SHOP_EN[cfg.shopSku];
    if (shopEn) {
      const enHtml = buildRetailEnHtml(shopEn);
      const { error: enErr } = await supabase
        .from('ProductTranslation')
        .update({
          name: shopEn.title,
          h1: `${shopEn.title} — 100% Pure & Natural`,
          description: shopEn.shortDesc,
          details: enHtml,
          metaTitle: `${shopEn.title} | Buy Pure Moroccan Natural Care`,
          metaDesc: (shopEn.shortDesc || '').slice(0, 158),
          keywords: `${shopEn.title}, buy ${shopEn.title.toLowerCase()}, pure moroccan skincare, moroccan organica shop`,
        })
        .eq('productId', shopProd.id)
        .eq('language', 'en');
      if (enErr) console.error(`[FAIL SHOP EN RESTORE] ${cfg.shopSku}:`, enErr.message);
    }

    const shopAr = ALL_SHOP_AR[cfg.shopSku];
    if (shopAr) {
      const arHtml = buildRetailArHtml(shopAr);
      const cleanArName = (shopAr.name || '').replace(/\s*\([^)]*\)\s*/g, '').trim() || shopAr.name;
      const { error: arErr } = await supabase
        .from('ProductTranslation')
        .update({
          name: cleanArName,
          h1: cleanArName,
          description: shopAr.description,
          details: arHtml,
          metaTitle: `${cleanArName} | متجر Moroccan Organica`,
          metaDesc: (shopAr.description || '').slice(0, 158),
          keywords: `${cleanArName}, منتجات مغربية طبيعية, متجر Moroccan Organica`,
        })
        .eq('productId', shopProd.id)
        .eq('language', 'ar');
      if (arErr) console.error(`[FAIL SHOP AR RESTORE] ${cfg.shopSku}:`, arErr.message);
    }

    const frRetail = cfg.frRetail;
    if (frRetail) {
      const frHtml = buildRetailFrHtml(frRetail);
      const { error: frErr } = await supabase
        .from('ProductTranslation')
        .update({
          name: frRetail.name,
          h1: `${frRetail.name} — 100% Pur & Naturel`,
          description: frRetail.desc,
          details: frHtml,
          metaTitle: `${frRetail.name} | Boutique Moroccan Organica`,
          metaDesc: frRetail.desc.slice(0, 158),
          keywords: `${frRetail.name}, soins naturels marocains, boutique moroccan organica`,
        })
        .eq('productId', shopProd.id)
        .eq('language', 'fr');
      if (frErr) console.error(`[FAIL SHOP FR RESTORE] ${cfg.shopSku}:`, frErr.message);
    }

    restoredShopCount++;
  }

  console.log(
    `\n=== DONE: ${createdCount} wholesale created, ${updatedWholesaleCount} updated, ${restoredShopCount} shop products restored ===`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
