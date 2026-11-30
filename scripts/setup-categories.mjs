import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import dotenv from 'dotenv';

const env = dotenv.parse(fs.readFileSync('.env'));
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

const categories = [
  {
    id: 'cat_natural_oils',
    image: '/images/products/cosmetic-argan-oil-handmade.webp',
    translations: [
      { language: 'en', name: 'Natural Oils', slug: 'natural-oils', metaTitle: 'Pure Moroccan Natural Oils - Bulk & Wholesale', metaDesc: 'Wholesale organic Moroccan natural oils including pure Argan oil, Prickly pear seed oil, and essential oils.' },
      { language: 'ar', name: 'الزيوت الطبيعية', slug: 'الزيوت-الطبيعية', metaTitle: 'زيوت مغربية طبيعية نقية بالجملة', metaDesc: 'أفضل الزيوت المغربية الطبيعية العضوية بالجملة: زيت الأركان، زيت التين الشوكي، حبة البركة والزيوت العطرية.' },
      { language: 'fr', name: 'Huiles Naturelles', slug: 'huiles-naturelles', metaTitle: 'Huiles Naturelles Marocaines Bio en Gros', metaDesc: 'Grossiste en huiles naturelles marocaines pures : huile d\'argan, huile de pépins de figue de barbarie et huiles essentielles.' }
    ]
  },
  {
    id: 'cat_face_serums',
    image: '/images/products/castor-oil-hair-serum.webp',
    translations: [
      { language: 'en', name: 'Face Serums', slug: 'face-serums', metaTitle: 'Moroccan Face Serums - Active Ingredients & Skincare', metaDesc: 'Wholesale Moroccan face serums with Vitamin C, Hyaluronic acid, Rose water and active natural ingredients.' },
      { language: 'ar', name: 'سيرومات الوجه', slug: 'سيرومات-الوجه', metaTitle: 'سيرومات الوجه المغربية الفعالة بالجملة', metaDesc: 'سيرومات مغربية طبيعية للوجه بفيتامين سي، حمض الهيالورونيك، ماء الورد والمكونات الفعالة.' },
      { language: 'fr', name: 'Sérums Visage', slug: 'serums-visage', metaTitle: 'Sérums Visage Marocains Bio en Gros', metaDesc: 'Sérums pour le visage marocains aux actifs naturels, vitamine C, acide hyaluronique et eau de rose.' }
    ]
  },
  {
    id: 'cat_creams',
    image: '/images/products/anti-acne-cream-dry-skin.webp',
    translations: [
      { language: 'en', name: 'Face & Body Creams', slug: 'face-body-creams', metaTitle: 'Moroccan Face & Body Creams - Moisturizing & Nourishing', metaDesc: 'Wholesale Moroccan moisturizing creams, nourishing night care and natural body butters.' },
      { language: 'ar', name: 'كريمات الوجه والجسم', slug: 'كريمات-الوجه-والجسم', metaTitle: 'كريمات الوجه والجسم المغربية بالجملة', metaDesc: 'كريمات ترطيب طبيعية، عناية مغذية للبشرة وزبدة الجسم المغربية الأصيلة بالجملة.' },
      { language: 'fr', name: 'Crèmes Visage & Corps', slug: 'cremes-visage-corps', metaTitle: 'Crèmes Visage et Corps Marocaines en Gros', metaDesc: 'Crèmes hydratantes, soins nourrissants et beurres corporels naturels du Maroc en gros.' }
    ]
  },
  {
    id: 'cat_body_scrubs',
    image: '/images/products/black-soap-argan-oil.webp',
    translations: [
      { language: 'en', name: 'Body Scrubs', slug: 'body-scrubs', metaTitle: 'Moroccan Body Scrubs & Traditional Hammam Products', metaDesc: 'Wholesale Moroccan body scrubs, authentic black soap (Beldi soap), Kessa gloves and exfoliating scrubs.' },
      { language: 'ar', name: 'مقشرات الجسم', slug: 'مقشرات-الجسم', metaTitle: 'مقشرات الجسم ومنتجات الحمام المغربي بالجملة', metaDesc: 'مقشرات الجسم المغربية، الصابون البلدي الأسود، قفاز الكيسة ومنتجات الحمام المغربي الأصيل.' },
      { language: 'fr', name: 'Gommages Corporels', slug: 'gommages-corporels', metaTitle: 'Gommages Corporels et Produits de Hammam Marocain', metaDesc: 'Gommages exfoliants marocains, savon noir traditionnel, gants de Kessa et soins de hammam en gros.' }
    ]
  },
  {
    id: 'cat_face_masks',
    image: '/images/products/moroccan-ghassoul-clay-powder-wholesale.webp',
    translations: [
      { language: 'en', name: 'Face Masks', slug: 'face-masks', metaTitle: 'Moroccan Face Masks - Clay, Ghassoul & Nila', metaDesc: 'Wholesale Moroccan clay masks, Atlas Ghassoul powder, Blue Nila, Sidr and Aker Fassi natural masks.' },
      { language: 'ar', name: 'أقنعة الوجه', slug: 'أقنعة-الوجه', metaTitle: 'أقنعة الوجه الطبيعية والغاسول المغربي بالجملة', metaDesc: 'أقنعة الطين والغاسول الأطلسي المغربي، النيلة الزرقاء، السدر والعكر الفاسي الطبيعي بالجملة.' },
      { language: 'fr', name: 'Masques Visage', slug: 'masques-visage', metaTitle: 'Masques Visage Marocains à l\'Argile et Ghassoul', metaDesc: 'Masques à l\'argile marocaine, poudre de ghassoul, nila bleue, sidr et aker fassi en gros.' }
    ]
  }
];

// Product assignment mapping
const productAssignments = [
  // 1. Natural Oils
  { slug: 'morocco-argan-oil-suppliers-wholesale', categoryId: 'cat_natural_oils', placement: 'topsale' },
  { slug: 'prickly-pear-seeds-oil-wholesale-bulk', categoryId: 'cat_natural_oils', placement: 'topsale' },
  { slug: 'moroccan-hair-oil-argan-repair-growth', categoryId: 'cat_natural_oils', placement: 'topsale' },
  { slug: 'organic-black-seed-oil-cold-pressed', categoryId: 'cat_natural_oils', placement: 'topsale' },
  { slug: 'cyperus-rotundus-oil-hair-removal', categoryId: 'cat_natural_oils', placement: 'topsale' },
  { slug: 'organic-culinary-argan-oil-morocco', categoryId: 'cat_natural_oils', placement: 'topsale' },
  { slug: 'frankincense-oil', categoryId: 'cat_natural_oils', placement: 'topsale' },

  // 2. Face Serums
  { slug: 'moroccan-vitamin-c-serum-brightening', categoryId: 'cat_face_serums', placement: 'topsale' },
  { slug: 'best-moroccan-hyaluronic-acid-serum', categoryId: 'cat_face_serums', placement: 'topsale' },
  { slug: 'organic-moroccan-rose-water', categoryId: 'cat_face_serums', placement: 'topsale' },
  { slug: 'hair-growth-serum-with-castor-oil', categoryId: 'cat_face_serums', placement: 'topsale' },

  // 3. Face & Body Creams
  { slug: 'anti-acne-cream-for-dry-skin', categoryId: 'cat_creams', placement: 'topsale' },
  { slug: 'regenerating-night-cream-with-verbena-extract', categoryId: 'cat_creams', placement: 'topsale' },
  { slug: 'beurre-de-karite-en', categoryId: 'cat_creams', placement: 'topsale' },

  // 4. Body Scrubs
  { slug: 'moroccan-exfoliating-scrub-and-clay-mask', categoryId: 'cat_body_scrubs', placement: 'topsale' },
  { slug: 'moroccan-black-soap-suppliers-wholesale', categoryId: 'cat_body_scrubs', placement: 'topsale' },
  { slug: 'authentic-moroccan-kessa-exfoliating-glove', categoryId: 'cat_body_scrubs', placement: 'topsale' },
  { slug: 'aker-fassi-clay-pot-mini-tagine-lip-stain', categoryId: 'cat_body_scrubs', placement: 'topsale' },
  { slug: 'prickly-pear-cactus-body-scrub', categoryId: 'cat_body_scrubs', placement: 'topsale' },
  { slug: 'body-scrub-with-coffee', categoryId: 'cat_body_scrubs', placement: 'topsale' },

  // 5. Face Masks
  { slug: 'moroccan-ghassoul-clay-powder-wholesale', categoryId: 'cat_face_masks', placement: 'topsale' },
  { slug: 'moroccan-nila-powder', categoryId: 'cat_face_masks', placement: 'topsale' },
  { slug: 'fassi-powder', categoryId: 'cat_face_masks', placement: 'topsale' },
  { slug: 'moroccan-sidr-powder-wholesale', categoryId: 'cat_face_masks', placement: 'topsale' },
  { slug: 'rhassoul-clay-and-rose-water-face-mask', categoryId: 'cat_face_masks', placement: 'topsale' },
  { slug: 'red-clay-hair-mask', categoryId: 'cat_face_masks', placement: 'topsale' }
];

async function main() {
  console.log('--- 1. UPSERTING CATEGORIES ---');
  for (const cat of categories) {
    const { error: catErr } = await supabase.from('Category').upsert({
      id: cat.id,
      image: cat.image,
      updatedAt: new Date().toISOString()
    });
    if (catErr) console.error(`Error upserting category ${cat.id}:`, catErr);
    else console.log(`Category ${cat.id} upserted`);

    for (const trans of cat.translations) {
      const { error: transErr } = await supabase.from('CategoryTranslation').upsert({
        categoryId: cat.id,
        language: trans.language,
        name: trans.name,
        slug: trans.slug,
        metaTitle: trans.metaTitle,
        metaDesc: trans.metaDesc
      }, { onConflict: 'categoryId,language' });
      if (transErr) console.error(`Error upserting translation ${cat.id} - ${trans.language}:`, transErr);
      else console.log(`  Translation ${trans.language}: ${trans.name} upserted`);
    }
  }

  console.log('\n--- 2. UPDATING PRODUCTS ---');
  // First, find product IDs by slug
  const { data: allTranslations, error: tErr } = await supabase
    .from('ProductTranslation')
    .select('productId, slug, language');

  if (tErr) {
    console.error('Error fetching product translations:', tErr);
    return;
  }

  for (const item of productAssignments) {
    const match = allTranslations.find(t => t.slug === item.slug);
    if (!match) {
      console.warn(`Could not find product with slug: ${item.slug}`);
      continue;
    }

    const { error: pErr } = await supabase
      .from('Product')
      .update({
        categoryId: item.categoryId,
        placement: item.placement,
        isAvailable: true,
        updatedAt: new Date().toISOString()
      })
      .eq('id', match.productId);

    if (pErr) {
      console.error(`Error updating product ${match.productId} (${item.slug}):`, pErr);
    } else {
      console.log(`Updated product ${item.slug} -> category: ${item.categoryId}, placement: ${item.placement}`);
    }
  }

  console.log('\n--- FINISHED SETUP SUCCESSFULLY ---');
}

main().catch(console.error);
