import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import dotenv from 'dotenv';

const env = dotenv.parse(fs.readFileSync('.env'));
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function main() {
  console.log('--- MOVING HYDROLATS TO TOPSALE / WHOLESALE PRODUCTS ---');

  const { data: prods, error } = await supabase
    .from('Product')
    .select('id, categoryId, placement, translations:ProductTranslation(name, slug, language)')
    .eq('categoryId', 'cat_hydrolats');

  if (error) {
    console.error('Error fetching hydrolats:', error);
    return;
  }

  console.log(`Found ${prods.length} products with categoryId = cat_hydrolats.`);

  for (const p of prods) {
    const en = p.translations?.find(t => t.language === 'en');
    const { error: updateErr } = await supabase
      .from('Product')
      .update({
        placement: 'topsale',
        isAvailable: true,
        updatedAt: new Date().toISOString()
      })
      .eq('id', p.id);

    if (updateErr) {
      console.error(`Error updating product ${p.id} (${en?.name}):`, updateErr);
    } else {
      console.log(`Updated ${en?.name} (${p.id}) -> placement: topsale`);
    }
  }

  console.log('--- FINISHED SUCCESSFULLY ---');
}

main().catch(console.error);
