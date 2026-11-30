// scripts/apply-wholesale-eeat-content.mjs
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { GROUP_A_PRODUCTS } from './wholesale-eeat-content-group-a.mjs';
import { GROUP_B_HYDROSOLS } from './wholesale-eeat-content-group-b.mjs';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials in .env or .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const ALL_WHOLESALE_CONTENT = {
  ...GROUP_A_PRODUCTS,
  ...GROUP_B_HYDROSOLS,
};

async function main() {
  console.log('================================================================');
  console.log('Applying E-E-A-T Content to 19 Wholesale Products in Supabase');
  console.log('================================================================');

  const skus = Object.keys(ALL_WHOLESALE_CONTENT);
  console.log(`Loaded content for ${skus.length} products.`);

  // 1. Fetch products from DB
  const { data: dbProducts, error: prodErr } = await supabase
    .from('Product')
    .select('id, sku, translations:ProductTranslation(id, language, slug, name)')
    .in('sku', skus);

  if (prodErr || !dbProducts) {
    console.error('Failed to query products from Supabase:', prodErr);
    process.exit(1);
  }

  console.log(`Found ${dbProducts.length} matching products in Supabase.`);

  let updatedCount = 0;
  let errorCount = 0;

  for (const product of dbProducts) {
    const content = ALL_WHOLESALE_CONTENT[product.sku];
    if (!content) {
      console.warn(`No content defined for SKU: ${product.sku}`);
      continue;
    }

    console.log(`\n---------------------------------------------------------`);
    console.log(`Processing Product: ${product.sku} (ID: ${product.id})`);

    for (const lang of ['en', 'fr', 'ar']) {
      const langContent = content[lang];
      if (!langContent) continue;

      const existingTranslation = product.translations?.find(t => t.language === lang);

      const payload = {
        name: langContent.name,
        h1: langContent.h1,
        metaTitle: langContent.metaTitle,
        metaDesc: langContent.metaDesc,
        keywords: langContent.keywords,
        description: langContent.description,
        details: langContent.details,
      };

      if (existingTranslation) {
        const { error: updateErr } = await supabase
          .from('ProductTranslation')
          .update(payload)
          .eq('id', existingTranslation.id);

        if (updateErr) {
          console.error(`  [${lang}] Error updating translation ${existingTranslation.id}:`, updateErr);
          errorCount++;
        } else {
          const wordCount = (langContent.details || '').replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
          console.log(`  [${lang}] Updated translation ID ${existingTranslation.id} (slug: ${existingTranslation.slug}, ~${wordCount} words)`);
          updatedCount++;
        }
      } else {
        // Create new translation if missing
        const newSlug = lang === 'en'
          ? langContent.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
          : `${product.translations?.[0]?.slug || product.sku}-${lang}`;

        const { error: insertErr } = await supabase
          .from('ProductTranslation')
          .insert({
            productId: product.id,
            language: lang,
            slug: newSlug,
            ...payload
          });

        if (insertErr) {
          console.error(`  [${lang}] Error creating translation:`, insertErr);
          errorCount++;
        } else {
          console.log(`  [${lang}] Created new translation with slug: ${newSlug}`);
          updatedCount++;
        }
      }
    }
  }

  console.log(`\n================================================================`);
  console.log(`Summary: Successfully updated/created ${updatedCount} translations.`);
  if (errorCount > 0) {
    console.error(`Encountered ${errorCount} errors.`);
  }
  console.log(`================================================================`);
}

main().catch(console.error);
