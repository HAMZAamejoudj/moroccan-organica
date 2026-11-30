import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import dotenv from 'dotenv';

const env = dotenv.parse(fs.readFileSync('.env'));
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

const originalTopSaleSlugs = [
  'best-moroccan-hyaluronic-acid-serum',
  'moroccan-exfoliating-scrub-and-clay-mask',
  'moroccan-hair-oil-argan-repair-growth',
  'moroccan-vitamin-c-serum-brightening',
  'organic-black-seed-oil-cold-pressed',
  'cyperus-rotundus-oil-hair-removal',
  'frankincense-oil',
  'authentic-moroccan-kessa-exfoliating-glove',
  'morocco-argan-oil-suppliers-wholesale',
  'prickly-pear-seeds-oil-wholesale-bulk',
  'moroccan-nila-powder',
  'moroccan-black-soap-suppliers-wholesale',
  'organic-moroccan-rose-water',
  'fassi-powder',
  'moroccan-sidr-powder-wholesale',
  'organic-culinary-argan-oil-morocco',
  'moroccan-ghassoul-clay-powder-wholesale',
  'aker-fassi-clay-pot-mini-tagine-lip-stain'
];

const featuredSlugs = [
  'anti-acne-cream-for-dry-skin',
  'regenerating-night-cream-with-verbena-extract',
  'hair-growth-serum-with-castor-oil',
  'prickly-pear-cactus-body-scrub',
  'body-scrub-with-coffee',
  'rhassoul-clay-and-rose-water-face-mask',
  'red-clay-hair-mask'
];

const shopSlugs = [
  'beurre-de-karite-en',
  'hydrolat-de-neroli-en',
  'hydrolat-de-menthe-poivree-en',
  'hydrolat-de-camomille-2-en',
  'hydrolat-de-clou-de-girofle-en',
  'hydrolat-de-sauge-en',
  'hydrolat-de-cannelle-en',
  'hydrolat-de-jujubier-sidr-en',
  'hydrolat-de-basilic-en',
  'hydrolat-de-lavande-en',
  'hydrolat-de-reglisse-en',
  'hydrolat-dorange-en'
];

async function main() {
  console.log('--- RESTORING ORIGINAL PLACEMENTS ---');

  const { data: allTranslations } = await supabase
    .from('ProductTranslation')
    .select('productId, slug, language');

  const updatePlacement = async (slugs, placement) => {
    for (const slug of slugs) {
      const match = allTranslations.find(t => t.slug === slug);
      if (!match) {
        console.warn(`Product not found: ${slug}`);
        continue;
      }
      const { error } = await supabase
        .from('Product')
        .update({ placement, isAvailable: true, updatedAt: new Date().toISOString() })
        .eq('id', match.productId);

      if (error) {
        console.error(`Error updating ${slug}:`, error);
      } else {
        console.log(`Set ${slug} -> placement: ${placement}`);
      }
    }
  };

  console.log('1. Setting topsale for original 18 products...');
  await updatePlacement(originalTopSaleSlugs, 'topsale');

  console.log('\n2. Setting featured for featured products...');
  await updatePlacement(featuredSlugs, 'featured');

  console.log('\n3. Setting shop for shop/hydrolat products...');
  await updatePlacement(shopSlugs, 'shop');

  console.log('\n--- VERIFYING PLACEMENT COUNTS ---');
  const { data: products } = await supabase.from('Product').select('placement');
  const counts = {};
  products.forEach(p => {
    counts[p.placement] = (counts[p.placement] || 0) + 1;
  });
  console.log('Placements count:', counts);
}

main().catch(console.error);
