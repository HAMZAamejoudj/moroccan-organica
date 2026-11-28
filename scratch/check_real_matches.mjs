import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config({ path: '.env' });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const sb = createClient(url, serviceKey);

async function main() {
  // 1. Get all available shop products
  const { data: shopProducts } = await sb
    .from('Product')
    .select('id, sku, placement, isAvailable, ProductTranslation(language, slug, name)')
    .eq('placement', 'shop')
    .eq('isAvailable', true);

  // 2. Get all published blog posts
  const { data: blogPosts } = await sb
    .from('BlogPost')
    .select('id, slug, title')
    .eq('status', 'published');

  console.log('Available Shop Products:', shopProducts.length);
  console.log('Published Blog Posts:', blogPosts.length);

  // Check for each core product:
  const queries = [
    { name: 'Argan Oil', terms: ['argan'] },
    { name: 'Black Seed Oil', terms: ['black-seed', 'nigella', 'nigelle', 'حبة-البركة', 'habba'] },
    { name: 'Prickly Pear Seed Oil', terms: ['prickly', 'figue-de-barbarie', 'التين-الشوكي'] },
    { name: 'Nila Powder', terms: ['nila', 'النيلة'] },
    { name: 'Black Soap', terms: ['black-soap', 'savon-noir', 'الصابون-الأسود', 'beldi'] },
    { name: 'Ghassoul Clay', terms: ['ghassoul', 'rhassoul', 'الغاسول'] },
    { name: 'Rose Water', terms: ['rose-water', 'eau-de-rose', 'ماء-الورد', 'rose'] },
    { name: 'Aker Fassi Powder', terms: ['aker-fassi', 'fassi', 'العكر-الفاسي'] },
    { name: 'Aker Fassi Clay Pot', terms: ['clay-pot', 'tajine', 'طاجين', 'فخار'] },
    { name: 'Sidr Powder', terms: ['sidr', 'السدر'] },
    { name: 'Culinary Argan Oil', terms: ['culinary', 'edible', 'طهي'] },
    { name: 'Cyperus Rotundus Oil', terms: ['cyperus', 'rotundus', 'souchet', 'السعد'] },
    { name: 'Frankincense Oil', terms: ['frankincense', 'oliban', 'اللبان'] }
  ];

  console.log('\n================ MATCHING RESULTS ================');
  for (const q of queries) {
    console.log(`\n>>> Product: ${q.name} <<<`);
    
    // Find matching shop products
    const matchingShop = shopProducts.filter(p => {
      return p.ProductTranslation?.some(t => {
        const text = (t.slug + ' ' + t.name).toLowerCase();
        return q.terms.some(term => text.includes(term.toLowerCase()));
      });
    });

    if (matchingShop.length > 0) {
      console.log(`  Found ${matchingShop.length} matching SHOP products:`);
      for (const sp of matchingShop) {
        for (const t of sp.ProductTranslation || []) {
          console.log(`    - [${t.language}] /shop/${t.slug} (${t.name})`);
        }
      }
    } else {
      console.log(`  ❌ NO matching product in /shop!`);
    }

    // Find matching blog posts
    const matchingBlog = blogPosts.filter(b => {
      const text = (b.slug + ' ' + b.title).toLowerCase();
      return q.terms.some(term => text.includes(term.toLowerCase()));
    });

    if (matchingBlog.length > 0) {
      console.log(`  Found ${matchingBlog.length} matching BLOG posts:`);
      for (const bp of matchingBlog) {
        console.log(`    - /blog-details/${bp.slug} (${bp.title})`);
      }
    } else {
      console.log(`  ❌ NO matching article in /blog!`);
    }
  }
}

main();
