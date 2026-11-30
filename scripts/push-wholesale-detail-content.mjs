import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { BATCH_PRODUCTS as BATCH_1 } from './wholesale-content/batch1-skincare.mjs';
import { BATCH_PRODUCTS as BATCH_2 } from './wholesale-content/batch2-masks-butter.mjs';
import { BATCH_PRODUCTS as BATCH_3 } from './wholesale-content/batch3-hydrosols-a.mjs';
import { BATCH_PRODUCTS as BATCH_4 } from './wholesale-content/batch4-hydrosols-b.mjs';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const DRY_RUN = process.argv.includes('--dry-run');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials in .env or .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const ALL_PRODUCTS = [...BATCH_1, ...BATCH_2, ...BATCH_3, ...BATCH_4];

// Only fix product names where DB had broken placeholder names
const FIX_NAME_PRODUCT_IDS = new Set([
  'f3305a41-3b7c-4870-8f69-d58853b02df1', // Anti-Acne Cream For Dry Skin (had wrong FR & AR names)
]);

function countWords(html) {
  if (!html) return 0;
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
}

function countFaqs(html) {
  if (!html) return 0;
  const faqSectionMatch = html.match(
    /<h2[^>]*>[^<]*(?:frequently asked questions|faq|questions fr[ée]quentes|الأسئلة الشائعة)[^<]*<\/h2>([\s\S]*?)(?=<h2\b|$)/i
  );
  if (!faqSectionMatch) return 0;
  const section = faqSectionMatch[1];
  const matches = [...section.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi)];
  return matches.length;
}

async function main() {
  console.log(`\n=== Wholesale E-E-A-T Content Validation & Sync (${DRY_RUN ? 'DRY RUN' : 'LIVE UPDATE'}) ===`);
  console.log(`Total products loaded: ${ALL_PRODUCTS.length}\n`);

  let issues = 0;
  for (const item of ALL_PRODUCTS) {
    const en = item.translations?.en;
    const fr = item.translations?.fr;
    const ar = item.translations?.ar;

    for (const [lang, t] of [['en', en], ['fr', fr], ['ar', ar]]) {
      if (!t) {
        console.error(`[ERROR] ${item.productId} missing ${lang} translation`);
        issues++;
        continue;
      }
      const words = countWords(t.details);
      const faqs = countFaqs(t.details);
      const hasH1Tag = /<h1\b/i.test(t.details || '');
      const mtLen = (t.metaTitle || '').length;
      const mdLen = (t.metaDesc || '').length;
      const flag =
        (lang === 'en' && words < 1150) ||
        (lang === 'fr' && words < 600) ||
        (lang === 'ar' && words < 550) ||
        faqs < 3 ||
        hasH1Tag ||
        !t.metaTitle ||
        !t.metaDesc ||
        !t.h1
          ? 'WARN'
          : 'OK';
      if (flag === 'WARN') issues++;
      console.log(
        `[${flag}] ${item.productId.slice(0, 8)} (${lang}) | words=${words} | faqs=${faqs} | metaTitle=${mtLen}c | metaDesc=${mdLen}c | h1TagInDetails=${hasH1Tag} | ${t.name}`
      );
    }
  }

  console.log(`\nValidation complete. Total warnings/issues: ${issues}`);

  if (DRY_RUN) {
    console.log('Dry run finished — no DB writes performed.');
    return;
  }

  let updated = 0;
  let failed = 0;

  for (const item of ALL_PRODUCTS) {
    for (const lang of ['en', 'fr', 'ar']) {
      const t = item.translations?.[lang];
      if (!t) continue;

      const payload = {
        h1: t.h1,
        description: t.description,
        metaTitle: t.metaTitle,
        metaDesc: t.metaDesc,
        keywords: t.keywords,
        details: t.details,
      };

      if (FIX_NAME_PRODUCT_IDS.has(item.productId) && t.name) {
        payload.name = t.name;
      }

      const { error } = await supabase
        .from('ProductTranslation')
        .update(payload)
        .eq('productId', item.productId)
        .eq('language', lang);

      if (error) {
        console.error(`[FAIL] ${item.productId} (${lang}):`, error.message);
        failed++;
      } else {
        updated++;
      }
    }
  }

  console.log(`\n=== Sync Finished: ${updated} translations updated, ${failed} failed ===`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
