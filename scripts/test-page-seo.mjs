import fetch from 'node-fetch';

const SLUGS = [
  'hair-growth-serum-with-castor-oil',
  'hydrolat-de-neroli-en',
  'beurre-de-karite-en',
  'anti-acne-cream-for-dry-skin',
  'body-scrub-with-coffee',
  'rhassoul-clay-and-rose-water-face-mask',
  'red-clay-hair-mask'
];

async function testPages() {
  console.log('Testing Organica Wholesale Product Pages:\n');
  for (const slug of SLUGS) {
    const url = `http://localhost:3000/organica/${slug}`;
    try {
      const res = await fetch(url, { redirect: 'manual' });
      console.log(`[STATUS ${res.status}] ${url}`);
      if (res.status >= 300 && res.status < 400) {
        console.log(`  -> Redirect to: ${res.headers.get('location')}`);
        continue;
      }
      const html = await res.text();
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || 'NO TITLE';
      const metaDesc = html.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/i)?.[1] || 'NO DESC';
      const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
      const h1 = h1Matches.map(m => m[1].replace(/<[^>]*>/g, '').trim()).join(' | ') || 'NO H1';
      
      const schemaMatch = html.match(/<script[^>]+id="organica-product-schema-[^"]+"[^>]*>([\s\S]*?)<\/script>/i);
      let schemaTypes = [];
      let faqCount = 0;
      if (schemaMatch) {
        try {
          const parsed = JSON.parse(schemaMatch[1]);
          const graph = parsed['@graph'] || [parsed];
          schemaTypes = graph.map(g => g['@type']);
          const faqObj = graph.find(g => g['@type'] === 'FAQPage');
          if (faqObj) {
            faqCount = (faqObj.mainEntity || []).length;
          }
        } catch (e) {
          console.log(`  Schema Parse Error: ${e.message}`);
        }
      }

      const hasTable = /<table\b/i.test(html);
      const hasQuoteForm = /wholesale|quote/i.test(html);

      console.log(`  Title: "${title}"`);
      console.log(`  MetaDesc (${metaDesc.length}c): "${metaDesc}"`);
      console.log(`  H1 (count=${h1Matches.length}): "${h1}"`);
      console.log(`  Schemas: [${schemaTypes.join(', ')}] | FAQ items=${faqCount}`);
      console.log(`  Has COA Table: ${hasTable} | Quote Form: ${hasQuoteForm}\n`);
    } catch (e) {
      console.error(`  Error fetching ${url}:`, e.message);
    }
  }
}

testPages();
