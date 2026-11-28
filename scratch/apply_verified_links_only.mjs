import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

dotenv.config({ path: '.env' });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const sb = createClient(url, serviceKey);

// Real HTTP check to guarantee NO 404s
async function verifyUrl(path) {
  try {
    const res = await fetch(`http://localhost:3000${path}`);
    return res.status === 200;
  } catch (e) {
    return false;
  }
}

// 1. Definition of core products with strictly VERIFIED matching shop products and blog posts
const CORE_PRODUCTS = [
  // 1. ARGAN OIL
  {
    enSlug: 'morocco-argan-oil-suppliers-wholesale',
    frSlug: 'morocco-argan-oil-suppliers-wholesale-fr',
    arSlug: 'morocco-argan-oil-suppliers-wholesale-ar',
    shop: {
      en: { url: '/shop/moroccan-argan-oil-5-l-132086-gallon', text: 'Moroccan Argan Oil in our Shop' },
      fr: { url: '/fr/shop/moroccan-argan-oil-5-l-132086-gallon-fr', text: "Huile d'Argan dans la boutique" },
      ar: { url: '/ar/shop/moroccan-argan-oil-5-l-132086-gallon-ar', text: 'زيت الأركان المغربي في المتجر' }
    },
    blog: {
      en: { url: '/blog-details/what-is-argan-oil-of-morocco', text: 'What is Argan Oil of Morocco? Guide' },
      fr: { url: '/fr/blog-details/what-is-argan-oil-of-morocco', text: "Guide : Qu'est-ce que l'Huile d'Argan du Maroc ?" },
      ar: { url: '/ar/blog-details/what-is-argan-oil-of-morocco', text: 'دليل : ما هو زيت الأركان المغربي؟' }
    }
  },

  // 2. BLACK SEED OIL (Shop only, no blog post exists)
  {
    enSlug: 'organic-black-seed-oil-cold-pressed',
    frSlug: 'organic-black-seed-oil-cold-pressed-fr',
    arSlug: 'organic-black-seed-oil-cold-pressed-ar',
    shop: {
      en: { url: '/shop/black-seed-oil-nigella-oil-5-l-132086-gallon', text: 'Black Seed Oil (Nigella Sativa) in our Shop' },
      fr: { url: '/fr/shop/black-seed-oil-nigella-oil-5-l-132086-gallon-fr', text: 'Huile de Nigelle dans la boutique' },
      ar: { url: '/ar/shop/black-seed-oil-nigella-oil-5-l-132086-gallon-ar', text: 'زيت حبة البركة في المتجر' }
    },
    blog: null
  },

  // 3. PRICKLY PEAR SEED OIL
  {
    enSlug: 'prickly-pear-seeds-oil-wholesale-bulk',
    frSlug: 'prickly-pear-seeds-oil-wholesale-bulk-fr',
    arSlug: 'prickly-pear-seeds-oil-wholesale-bulk-ar',
    shop: {
      en: { url: '/shop/prickly-pear-seed-oil-5-l-132086-gallon', text: 'Prickly Pear Seed Oil in our Shop' },
      fr: { url: '/fr/shop/prickly-pear-seed-oil-5-l-132086-gallon-fr', text: 'Huile de Pépins de Figue de Barbarie dans la boutique' },
      ar: { url: '/ar/shop/prickly-pear-seed-oil-5-l-132086-gallon-ar', text: 'زيت بذور التين الشوكي في المتجر' }
    },
    blog: {
      en: { url: '/blog-details/prickly-pear-seed-oil-benefits', text: 'Prickly Pear Seed Oil Benefits' },
      fr: { url: '/fr/blog-details/prickly-pear-seed-oil-benefits', text: 'Bienfaits de l’Huile de Pépins de Figue de Barbarie' },
      ar: { url: '/ar/blog-details/prickly-pear-seed-oil-benefits', text: 'فوائد زيت بذور التين الشوكي' }
    }
  },

  // 4. NILA POWDER
  {
    enSlug: 'moroccan-nila-powder',
    frSlug: 'moroccan-nila-powder-fr',
    arSlug: 'moroccan-nila-powder-ar',
    shop: {
      en: { url: '/shop/poudre-de-nila-en', text: 'Nila Powder in our Shop' },
      fr: { url: '/fr/shop/poudre-de-nila-fr', text: 'Poudre de Nila dans la boutique' },
      ar: { url: '/ar/shop/poudre-de-nila-ar', text: 'مسحوق النيلة الزرقاء في المتجر' }
    },
    blog: {
      en: { url: '/blog-details/moroccan-nila-powder-benefits', text: 'Moroccan Nila Powder Benefits' },
      fr: { url: '/fr/blog-details/moroccan-nila-powder-benefits', text: 'Bienfaits de la Poudre de Nila Bleue' },
      ar: { url: '/ar/blog-details/moroccan-nila-powder-benefits', text: 'فوائد النيلة الزرقاء المغربية' }
    }
  },

  // 5. BLACK SOAP
  {
    enSlug: 'moroccan-black-soap-suppliers-wholesale',
    frSlug: 'moroccan-black-soap-suppliers-wholesale-fr',
    arSlug: 'moroccan-black-soap-suppliers-wholesale-ar',
    shop: {
      en: { url: '/shop/moroccan-black-soap-10kg-26417-gallon', text: 'Moroccan Black Soap (Savon Beldi) in our Shop' },
      fr: { url: '/fr/shop/moroccan-black-soap-10kg-26417-gallon-fr', text: 'Savon Noir Beldi dans la boutique' },
      ar: { url: '/ar/shop/moroccan-black-soap-10kg-26417-gallon-ar', text: 'الصابون المغربي الأسود في المتجر' }
    },
    blog: {
      en: { url: '/blog-details/moroccan-black-soap-beldi-a-natural-beauty-essential', text: 'Moroccan Black Soap Beldi: Hammam Ritual Guide' },
      fr: { url: '/fr/blog-details/moroccan-black-soap-beldi-a-natural-beauty-essential', text: 'Le Savon Noir Beldi : Essentiel de Beauté Naturelle' },
      ar: { url: '/ar/blog-details/moroccan-black-soap-beldi-a-natural-beauty-essential', text: 'دليل الصابون المغربي الأسود البلدي وطقوس الحمام' }
    }
  },

  // 6. GHASSOUL CLAY (Blog only, no pure ghassoul in shop)
  {
    enSlug: 'moroccan-ghassoul-clay-powder-wholesale',
    frSlug: 'moroccan-ghassoul-clay-powder-wholesale-fr',
    arSlug: 'moroccan-ghassoul-clay-powder-wholesale-ar',
    shop: null,
    blog: {
      en: { url: '/blog-details/moroccan-ghassoul-clay-benefits-uses-how-to-use-it-for-skin-and-hair', text: 'Moroccan Ghassoul Clay: Benefits & Uses Guide' },
      fr: { url: '/fr/blog-details/moroccan-ghassoul-clay-benefits-uses-how-to-use-it-for-skin-and-hair', text: 'Argile Ghassoul du Maroc : Bienfaits pour la Peau et les Cheveux' },
      ar: { url: '/ar/blog-details/moroccan-ghassoul-clay-benefits-uses-how-to-use-it-for-skin-and-hair', text: 'فوائد واستخدامات طين الغاسول المغربي للبشرة والشعر' }
    }
  },

  // 7. ROSE WATER (Blog only, pure rose water in shop is not in shop placement)
  {
    enSlug: 'organic-moroccan-rose-water',
    frSlug: 'organic-moroccan-rose-water-fr',
    arSlug: 'organic-moroccan-rose-water-ar',
    shop: null,
    blog: {
      en: { url: '/blog-details/moroccan-rose-water-benefits-uses-how-to-recognise-the-real-thing', text: 'Moroccan Rose Water Benefits & Recognition Guide' },
      fr: { url: '/fr/blog-details/moroccan-rose-water-benefits-uses-how-to-recognise-the-real-thing', text: 'Eau de Rose Marocaine : Bienfaits et Comment Reconnaître la Vraie' },
      ar: { url: '/ar/blog-details/moroccan-rose-water-benefits-uses-how-to-recognise-the-real-thing', text: 'دليل ماء الورد المغربي الأصلي والفوائد' }
    }
  },

  // 8. AKER FASSI POWDER (Blog only)
  {
    enSlug: 'fassi-powder',
    frSlug: 'fassi-powder-fr',
    arSlug: 'fassi-powder-ar',
    shop: null,
    blog: {
      en: { url: '/blog-details/moroccan-aker-fassi-powder-natural-beauty-for-skin-and-hair', text: 'Moroccan Aker Fassi Powder: Natural Beauty Guide' },
      fr: { url: '/fr/blog-details/moroccan-aker-fassi-powder-natural-beauty-for-skin-and-hair', text: "Guide Complet de la Poudre d'Aker Fassi" },
      ar: { url: '/ar/blog-details/moroccan-aker-fassi-powder-natural-beauty-for-skin-and-hair', text: 'دليل بودرة العكر الفاسي المغربية للبشرة والشعر' }
    }
  },

  // 9. AKER FASSI CLAY POT (Blog only)
  {
    enSlug: 'aker-fassi-clay-pot-mini-tagine-lip-stain',
    frSlug: 'aker-fassi-pot-argile-mini-tajine-teinte-levres',
    arSlug: 'aker-fassi-clay-pot-mini-tagine-lip-stain-ar',
    shop: null,
    blog: {
      en: { url: '/blog-details/aker-fassi-clay-pot-lipstick', text: 'The Ancestral Ritual of Aker Fassi Clay Pot Lip Stain' },
      fr: { url: '/fr/blog-details/aker-fassi-clay-pot-lipstick', text: 'La Tradition du Rouge à Lèvres en Pot de Terre Cuite Aker Fassi' },
      ar: { url: '/ar/blog-details/aker-fassi-clay-pot-lipstick', text: 'طقوس حمرة الشفاه في الفخار المغربي التقليدي' }
    }
  },

  // 10. SIDR POWDER
  {
    enSlug: 'moroccan-sidr-powder-wholesale',
    frSlug: 'moroccan-sidr-powder-wholesale-fr',
    arSlug: 'moroccan-sidr-powder-wholesale-ar',
    shop: {
      en: { url: '/shop/poudre-de-sidr-en', text: 'Sidr Powder in our Shop' },
      fr: { url: '/fr/shop/poudre-de-sidr', text: 'Poudre de Sidr dans la boutique' },
      ar: { url: '/ar/shop/poudre-de-sidr-ar', text: 'مسحوق السدر الطبيعي في المتجر' }
    },
    blog: {
      en: { url: '/blog-details/moroccan-sidr-powder', text: 'Moroccan Sidr Powder Hair & Scalp Health Guide' },
      fr: { url: '/fr/blog-details/moroccan-sidr-powder', text: 'La Poudre de Sidr Marocaine : Soin Capillaire Naturel' },
      ar: { url: '/ar/blog-details/moroccan-sidr-powder', text: 'دليل بودرة السدر المغربية للعناية بالشعر' }
    }
  },

  // 11. CULINARY ARGAN OIL (Blog only)
  {
    enSlug: 'organic-culinary-argan-oil-morocco',
    frSlug: 'organic-culinary-argan-oil-morocco-fr',
    arSlug: 'organic-culinary-argan-oil-morocco-ar',
    shop: null,
    blog: {
      en: { url: '/blog-details/culinary-vs-cosmetic-argan-oil-differences-uses-how-to-choose', text: 'Culinary vs Cosmetic Argan Oil: Key Differences' },
      fr: { url: '/fr/blog-details/culinary-vs-cosmetic-argan-oil-differences-uses-how-to-choose', text: 'Huile d’Argan Alimentaire vs Cosmétique : Différences' },
      ar: { url: '/ar/blog-details/culinary-vs-cosmetic-argan-oil-differences-uses-how-to-choose', text: 'الفرق بين زيت الأركان الغذائي وزيت الأركان التجميلي' }
    }
  },

  // 12. CYPERUS ROTUNDUS OIL (No shop, no blog - Keep pure original)
  {
    enSlug: 'cyperus-rotundus-oil-hair-removal',
    frSlug: 'cyperus-rotundus-oil-hair-removal-fr',
    arSlug: 'cyperus-rotundus-oil-hair-removal-ar',
    shop: null,
    blog: null
  },

  // 13. FRANKINCENSE OIL (No shop, no blog - Keep pure original)
  {
    enSlug: 'frankincense-oil',
    frSlug: 'frankincense-oil-fr',
    arSlug: 'frankincense-oil-ar',
    shop: null,
    blog: null
  }
];

async function updateTranslation(slug, lang, shopConfig, blogConfig) {
  const { data } = await sb
    .from('ProductTranslation')
    .select('id, details')
    .eq('slug', slug)
    .single();

  if (!data || !data.details) {
    console.warn(`No record for slug [${slug}]`);
    return;
  }

  // Strip any previously appended border-t blocks
  let baseText = data.details;
  const marker = '<p class="mt-4 pt-3 border-t border-slate-200';
  const idx = baseText.indexOf(marker);
  if (idx !== -1) {
    baseText = baseText.slice(0, idx).trim();
  }

  // Also strip any <div class="mt-6 pt-4 border-t border-slate-200">
  const divMarker = '<div class="mt-6 pt-4 border-t border-slate-200">';
  const divIdx = baseText.indexOf(divMarker);
  if (divIdx !== -1) {
    baseText = baseText.slice(0, divIdx).trim();
  }

  // Verify links return 200 before including
  const validLinks = [];
  if (shopConfig) {
    const isOk = await verifyUrl(shopConfig.url);
    if (isOk) {
      validLinks.push({ type: 'shop', url: shopConfig.url, text: shopConfig.text });
      console.log(`  ✓ Verified SHOP URL 200 OK: ${shopConfig.url}`);
    } else {
      console.warn(`  ⚠️ SHOP URL NOT 200 (Skipping): ${shopConfig.url}`);
    }
  }

  if (blogConfig) {
    const isOk = await verifyUrl(blogConfig.url);
    if (isOk) {
      validLinks.push({ type: 'blog', url: blogConfig.url, text: blogConfig.text });
      console.log(`  ✓ Verified BLOG URL 200 OK: ${blogConfig.url}`);
    } else {
      console.warn(`  ⚠️ BLOG URL NOT 200 (Skipping): ${blogConfig.url}`);
    }
  }

  let finalDetails = baseText;
  if (validLinks.length > 0) {
    let block = '';
    if (lang === 'fr') {
      const parts = validLinks.map(l =>
        l.type === 'shop'
          ? `Achetez ce produit sur notre boutique : <a href="${l.url}" class="text-emerald-700 hover:text-emerald-800 underline font-medium">${l.text}</a>`
          : `En savoir plus : <a href="${l.url}" class="text-emerald-700 hover:text-emerald-800 underline font-medium">${l.text}</a>`
      );
      block = `<p class="mt-4 pt-3 border-t border-slate-200 text-sm text-slate-600">${parts.join(' &bull; ')}</p>`;
    } else if (lang === 'ar') {
      const parts = validLinks.map(l =>
        l.type === 'shop'
          ? `شراء هذا المنتج من متجرنا: <a href="${l.url}" class="text-emerald-700 hover:text-emerald-800 underline font-medium">${l.text}</a>`
          : `اقرأوا المزيد في مقالنا: <a href="${l.url}" class="text-emerald-700 hover:text-emerald-800 underline font-medium">${l.text}</a>`
      );
      block = `<p class="mt-4 pt-3 border-t border-slate-200 text-sm text-slate-600" style="text-align: right; direction: rtl;">${parts.join(' &bull; ')}</p>`;
    } else {
      const parts = validLinks.map(l =>
        l.type === 'shop'
          ? `Buy this product in our retail shop: <a href="${l.url}" class="text-emerald-700 hover:text-emerald-800 underline font-medium">${l.text}</a>`
          : `Learn more: <a href="${l.url}" class="text-emerald-700 hover:text-emerald-800 underline font-medium">${l.text}</a>`
      );
      block = `<p class="mt-4 pt-3 border-t border-slate-200 text-sm text-slate-600">${parts.join(' &bull; ')}</p>`;
    }

    finalDetails = baseText + '\n\n' + block;
  }

  await sb
    .from('ProductTranslation')
    .update({ details: finalDetails })
    .eq('id', data.id);

  console.log(`✅ [${slug}] updated with ${validLinks.length} verified links.`);
}

async function cleanNonCoreShopProducts() {
  console.log('\nCleaning any trailing blocks from non-core shop products...');
  const { data: prods } = await sb
    .from('Product')
    .select('id, sku, placement, ProductTranslation(id, slug, details)')
    .eq('placement', 'shop');

  let cleaned = 0;
  for (const p of prods || []) {
    for (const t of p.ProductTranslation || []) {
      if (!t.details) continue;
      const marker = '<p class="mt-4 pt-3 border-t border-slate-200';
      const divMarker = '<div class="mt-6 pt-4 border-t border-slate-200">';
      
      let base = t.details;
      if (base.includes(marker)) {
        base = base.slice(0, base.indexOf(marker)).trim();
      }
      if (base.includes(divMarker)) {
        base = base.slice(0, base.indexOf(divMarker)).trim();
      }

      if (base !== t.details) {
        await sb
          .from('ProductTranslation')
          .update({ details: base })
          .eq('id', t.id);
        cleaned++;
      }
    }
  }
  console.log(`Cleaned ${cleaned} shop products to ensure zero dead links!`);
}

async function main() {
  console.log('Verifying and applying strictly valid links (HTTP 200 verified)...\n');

  for (const item of CORE_PRODUCTS) {
    console.log(`\nProcessing [${item.enSlug}]...`);
    await updateTranslation(item.enSlug, 'en', item.shop?.en, item.blog?.en);
    await updateTranslation(item.frSlug, 'fr', item.shop?.fr, item.blog?.fr);
    await updateTranslation(item.arSlug, 'ar', item.shop?.ar, item.blog?.ar);
  }

  await cleanNonCoreShopProducts();

  console.log('\nAll done! Every link is 100% verified HTTP 200.');
}

main();
