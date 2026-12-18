import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const KEEP_UPPER = new Set(['USDA', 'ECOCERT', 'ISO', 'COA', 'SDS', 'MSDS', 'GMP', 'USA', 'UK', 'EU', 'UV', 'PH', 'B2B', 'OEM', 'ODM', 'ML', 'KG']);

function fixAllCaps(text) {
  if (!text || typeof text !== 'string') return '';
  const trimmed = text.trim();
  const letters = trimmed.replace(/[^A-Za-z]/g, '');
  if (letters.length < 15) return trimmed;
  const upperCount = (letters.match(/[A-Z]/g) || []).length;
  if (upperCount / letters.length < 0.65) return trimmed;

  // Convert ALL CAPS text into clean sentence case while preserving acronyms & proper nouns
  const lowered = trimmed.toLowerCase();
  const sentences = lowered.replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, (m) => m.toUpperCase());
  return sentences
    .replace(/\bmoroccan\b/gi, 'Moroccan')
    .replace(/\bmorocco\b/gi, 'Morocco')
    .replace(/\bargan\b/gi, 'Argan')
    .replace(/\borganica\b/gi, 'Organica')
    .replace(/\bnila\b/gi, 'Nila')
    .replace(/\bghassoul\b/gi, 'Ghassoul')
    .replace(/\brhassoul\b/gi, 'Rhassoul')
    .replace(/\baker fassi\b/gi, 'Aker Fassi')
    .replace(/\bvitamin ([a-ek])\b/gi, (_, v) => `Vitamin ${v.toUpperCase()}`)
    .replace(/\b([a-z]{2,7})\b/gi, (word) => (KEEP_UPPER.has(word.toUpperCase()) ? word.toUpperCase() : word));
}

function clampMeta(text, maxLen = 158) {
  const clean = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const sp = sliced.lastIndexOf(' ');
  return (sp > maxLen * 0.72 ? sliced.slice(0, sp) : sliced).trim() + '…';
}

async function run() {
  console.log('1. Upgrading SHOP StaticPage SEO translations...');
  const { data: shopPage } = await supabase
    .from('StaticPage')
    .select('id, translations:StaticPageTranslation(*)')
    .eq('systemName', 'SHOP')
    .maybeSingle();

  if (shopPage) {
    const shopUpdates = {
      en: {
        h1: 'Wholesale Moroccan Organic Cosmetics, Bulk Oils & Hammam Skincare Shop',
        metaTitle: 'Wholesale Moroccan Cosmetics Shop | Bulk Argan Oil, Black Soap & Hydrosols',
        metaDesc: 'Buy wholesale Moroccan Argan oil, black soap, essential oils, hydrosols & botanical powders in bulk directly from Morocco. Certified organic & private label ready.',
        keywords: 'wholesale moroccan cosmetics, bulk argan oil shop, moroccan black soap wholesale, bulk hydrosols morocco, essential oils wholesale supplier, moroccan skincare bulk export, private label cosmetics morocco',
      },
      fr: {
        h1: 'Boutique Grossiste Cosmétiques Bio Marocains, Huiles en Vrac & Soins Hammam',
        metaTitle: 'Boutique Cosmétiques Marocains en Gros | Huile d’Argan, Savon Noir & Hydrolats',
        metaDesc: 'Achetez en gros huile d’argan bio, savon noir, huiles essentielles, hydrolats et poudres botaniques directement du Maroc. Vrac et marque blanche certifiés.',
        keywords: 'grossiste cosmétique bio maroc, boutique huile d’argan en gros, savon noir marocain vrac, hydrolats en gros maroc, huiles essentielles grossiste, marque blanche cosmétique maroc',
      },
      ar: {
        h1: 'متجر مستحضرات التجميل المغربية العضوية والزيوت الطبيعية بالجملة',
        metaTitle: 'متجر المنتجات المغربية بالجملة | زيت الأركان والصابون البلدي والمقطرات',
        metaDesc: 'تسوق بالجملة زيت الأركان المغربي العضوي، الصابون البلدي، الزيوت الأساسية، المقطرات والمساحيق الطبيعية مباشرة من المصنع بالمغرب مع التصدير والعلامة الخاصة.',
        keywords: 'منتجات تجميل مغربية بالجملة, متجر زيت الأركان بالجملة, الصابون البلدي المغربي بالجملة, زيوت طبيعية بالجملة المغرب, مورد مستحضرات تجميل عضوية, علامة خاصة المغرب',
      },
    };

    for (const tr of shopPage.translations || []) {
      const upd = shopUpdates[tr.language];
      if (upd) {
        await supabase.from('StaticPageTranslation').update(upd).eq('id', tr.id);
      }
    }
    console.log('SHOP StaticPage translations upgraded.');
  }

  console.log('2. Fetching all non-shop products missing wholesale SEO...');
  const { data: products, error } = await supabase
    .from('Product')
    .select(`
      id,
      sku,
      placement,
      category:Category(id, translations:CategoryTranslation(language, name)),
      translations:ProductTranslation(*)
    `)
    .neq('placement', 'shop');

  if (error) throw error;
  console.log(`Found ${products.length} shop products.`);

  let updatedTranslations = 0;
  let descriptionsEnriched = 0;

  for (const prod of products) {
    const catTrans = prod.category?.translations || [];
    const catEn = catTrans.find((c) => c.language === 'en')?.name || 'Organic Moroccan Botanicals';
    const catFr = catTrans.find((c) => c.language === 'fr')?.name || 'Cosmétiques Bio Marocains';
    const catAr = catTrans.find((c) => c.language === 'ar')?.name || 'منتجات تجميل مغربية عضوية';

    for (const tr of prod.translations || []) {
      const lang = tr.language;
      const cleanName = (tr.name || '').replace(/\s+/g, ' ').trim();
      if (!cleanName) continue;

      let desc = fixAllCaps(tr.description || '');
      let h1 = (tr.h1 || '').trim();
      let metaTitle = (tr.metaTitle || '').trim();
      let metaDesc = (tr.metaDesc || '').trim();
      let keywords = (tr.keywords || '').trim();

      if (lang === 'en') {
        if (!/wholesale|bulk/i.test(desc)) {
          const suffix = 'Available for wholesale bulk supply, B2B export, and custom private label packaging directly from our certified facility in Morocco (ECOCERT, USDA Organic, ISO 22716, COA & SDS).';
          desc = desc ? `${desc.replace(/\.*$/, '.')} ${suffix}` : `${cleanName} — 100% pure Moroccan ${catEn.toLowerCase()}. ${suffix}`;
          descriptionsEnriched++;
        }
        if (!h1 || !/wholesale|bulk|private label/i.test(h1)) {
          h1 = /wholesale/i.test(cleanName) ? cleanName : `${cleanName} — Wholesale & Bulk Morocco`;
        }
        if (!metaTitle || !/wholesale|bulk/i.test(metaTitle)) {
          metaTitle = /wholesale/i.test(cleanName) ? `${cleanName} | Moroccan Organica` : `${cleanName} Wholesale | Bulk Morocco`;
          if (metaTitle.length > 68) metaTitle = /wholesale/i.test(cleanName) ? cleanName : `${cleanName} Wholesale`;
        }
        if (!metaDesc || !/wholesale|bulk/i.test(metaDesc) || metaDesc.length > 175) {
          metaDesc = clampMeta(
            `Buy ${cleanName} wholesale in bulk directly from Morocco. 100% pure certified ${catEn.toLowerCase()} for skincare brands, spas & private label. Fast global export with COA.`
          );
        }
        if (!keywords || !/wholesale/i.test(keywords)) {
          const baseNameNoSize = cleanName.replace(/\b\d+(\.\d+)?\s*(ml|l|kg|g|oz|gallon)s?\b.*/i, '').trim() || cleanName;
          keywords = `${cleanName} wholesale, bulk ${baseNameNoSize.toLowerCase()}, wholesale ${catEn.toLowerCase()} morocco, private label ${baseNameNoSize.toLowerCase()}, moroccan organica bulk supplier`;
        }
      } else if (lang === 'fr') {
        if (!/\bgros\b|grossiste|\bvrac\b|wholesale/i.test(desc)) {
          const suffix = 'Disponible pour la vente en gros, l’achat en vrac et la fabrication en marque blanche directement depuis le Maroc (certifié ECOCERT, ISO 22716, COA & SDS).';
          desc = desc ? `${desc.replace(/\.*$/, '.')} ${suffix}` : `${cleanName} — ${catFr.toLowerCase()} 100 % pur du Maroc. ${suffix}`;
          descriptionsEnriched++;
        }
        if (!h1 || !/\bgros\b|\bvrac\b|marque blanche/i.test(h1)) {
          h1 = /\bgros\b|\bvrac\b/i.test(cleanName) ? cleanName : `${cleanName} — Vente en Gros & Vrac Maroc`;
        }
        if (!metaTitle || !/\bgros\b|\bvrac\b/i.test(metaTitle)) {
          metaTitle = /\bgros\b|\bvrac\b/i.test(cleanName) ? `${cleanName} | Moroccan Organica` : `${cleanName} en Gros | Vrac Bio Maroc`;
          if (metaTitle.length > 68) metaTitle = /\bgros\b/i.test(cleanName) ? cleanName : `${cleanName} en Gros`;
        }
        if (!metaDesc || !/\bgros\b|\bvrac\b/i.test(metaDesc) || metaDesc.length > 175) {
          metaDesc = clampMeta(
            `Achetez ${cleanName} en gros et en vrac directement du Maroc. ${catFr} 100 % pur certifié bio (ISO 22716, COA) pour marques cosmétiques, spas et marque blanche.`
          );
        }
        if (!keywords || !/\bgros\b/i.test(keywords)) {
          keywords = `${cleanName} en gros, grossiste ${cleanName.toLowerCase()} maroc, ${catFr.toLowerCase()} vrac, marque blanche cosmétique maroc, fournisseur bio maroc`;
        }
      } else if (lang === 'ar') {
        if (!/بالجملة/.test(desc)) {
          const suffix = 'متوفر للبيع بالجملة والتوريد بكميات تجارية والعلامة الخاصة مباشرة من المصنع في المغرب مع شهادات ECOCERT وISO 22716 وCOA للتصدير الدولي.';
          desc = desc ? `${desc.replace(/[.،]*$/, '.')} ${suffix}` : `${cleanName} — ${catAr} نقي 100% من المغرب. ${suffix}`;
          descriptionsEnriched++;
        }
        if (!h1 || !/بالجملة/.test(h1)) {
          h1 = /بالجملة/.test(cleanName) ? cleanName : `${cleanName} — بيع بالجملة وتصدير من المغرب`;
        }
        if (!metaTitle || !/بالجملة/.test(metaTitle)) {
          metaTitle = /بالجملة/.test(cleanName) ? `${cleanName} | موروكان أورغانيكا` : `${cleanName} بالجملة | تصدير من المغرب`;
        }
        if (!metaDesc || !/بالجملة/.test(metaDesc) || metaDesc.length > 175) {
          metaDesc = clampMeta(
            `اطلب ${cleanName} بالجملة مباشرة من المصنع في المغرب. ${catAr} طبيعي نقي 100% معتمد للعلامات التجارية والسبا والتصدير الدولي السريع مع شهادة COA.`
          );
        }
        if (!keywords || !/بالجملة/.test(keywords)) {
          keywords = `${cleanName} بالجملة, بيع ${cleanName} بالجملة المغرب, ${catAr} بالجملة, مورد منتجات مغربية للتصدير, علامة خاصة مستحضرات تجميل`;
        }
      }

      const { error: uErr } = await supabase
        .from('ProductTranslation')
        .update({
          description: desc,
          h1,
          metaTitle,
          metaDesc,
          keywords,
        })
        .eq('id', tr.id);

      if (uErr) throw uErr;
      updatedTranslations++;
    }
  }

  console.log(`Done! Upgraded ${updatedTranslations} ProductTranslation rows (${descriptionsEnriched} descriptions enriched with wholesale positioning).`);
}

run().catch((err) => {
  console.error('SEO upgrade script failed:', err);
  process.exit(1);
});
