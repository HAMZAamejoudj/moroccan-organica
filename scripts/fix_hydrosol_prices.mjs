import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import crypto from 'crypto';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function run() {
  const { data: prods, error } = await supabase
    .from('Product')
    .select('id, sku, basePrice, stock, placement, categoryId, translations:ProductTranslation(language, name, slug), variants:ProductVariant(*)')
    .eq('placement', 'shop');

  if (error) throw error;

  const hydrosols = prods.filter(p => {
    const en = p.translations?.find(t => t.language === 'en') || p.translations?.[0];
    return p.categoryId === 'cat_hydrolats' || (en?.name || '').toLowerCase().includes('hydrosol');
  });

  console.log(`Found ${hydrosols.length} shop hydrosols to update.\n`);

  for (const h of hydrosols) {
    const en = h.translations?.find(t => t.language === 'en') || h.translations?.[0];

    // If already has 5L variant, use that as P5L; otherwise current basePrice is the 5L price
    const existing5L = h.variants?.find(v => v.sizeName.includes('5 L') || v.sizeName.includes('5L'));
    const price5L = existing5L ? Number(existing5L.price) : Number(h.basePrice);

    const price100ml = 45;
    const price250ml = 59;

    const stock = h.stock || 50;

    // 1. Update Product basePrice to 100 ml price
    const { error: pErr } = await supabase
      .from('Product')
      .update({ basePrice: price100ml, updatedAt: new Date().toISOString() })
      .eq('id', h.id);

    if (pErr) {
      console.error(`Failed updating product ${h.sku}:`, pErr);
      continue;
    }

    // 2. Replace variants with 100 ml, 250 ml, and 5 L - 1.32 GAL
    await supabase.from('ProductVariant').delete().eq('productId', h.id);

    const { error: vErr } = await supabase.from('ProductVariant').insert([
      {
        id: crypto.randomUUID(),
        productId: h.id,
        sku: `${h.sku}-100ML`,
        sizeName: '100 ml',
        price: price100ml,
        stock,
      },
      {
        id: crypto.randomUUID(),
        productId: h.id,
        sku: `${h.sku}-250ML`,
        sizeName: '250 ml',
        price: price250ml,
        stock,
      },
      {
        id: crypto.randomUUID(),
        productId: h.id,
        sku: `${h.sku}-5L`,
        sizeName: '5 L - 1.32 GAL',
        price: price5L,
        stock,
      },
    ]);

    if (vErr) {
      console.error(`Failed inserting variants for ${h.sku}:`, vErr);
      continue;
    }

    console.log(`[${h.sku}] ${en?.name} -> 100 ml: $${price100ml} | 250 ml: $${price250ml} | 5 L: $${price5L}`);
  }

  console.log('\nAll Hydrosol prices and variants updated successfully!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
