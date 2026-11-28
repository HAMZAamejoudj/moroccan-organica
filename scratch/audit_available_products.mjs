import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config({ path: '.env' });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const sb = createClient(url, serviceKey);

async function main() {
  // 1. Fetch all available shop products
  const { data: shopProducts, error } = await sb
    .from('Product')
    .select('id, sku, placement, isAvailable, ProductTranslation(language, slug, name)')
    .eq('placement', 'shop')
    .eq('isAvailable', true);

  console.log(`=== AVAILABLE SHOP PRODUCTS (${shopProducts?.length || 0}) ===`);
  for (const p of shopProducts || []) {
    const en = p.ProductTranslation?.find(t => t.language === 'en') || p.ProductTranslation?.[0];
    console.log(`[${p.sku}] /shop/${en?.slug} - ${en?.name}`);
  }

  // 2. Fetch all published blog posts
  const { data: blogs } = await sb
    .from('BlogPost')
    .select('id, slug, title')
    .eq('status', 'published');

  console.log(`\n=== PUBLISHED BLOG POSTS (${blogs?.length || 0}) ===`);
  for (const b of blogs || []) {
    console.log(`/blog-details/${b.slug} - ${b.title}`);
  }
}

main();
