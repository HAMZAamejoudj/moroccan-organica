import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config({ path: '.env' });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const sb = createClient(url, serviceKey);

async function checkUrl(path) {
  try {
    const res = await fetch(`http://localhost:3000${path}`);
    return res.status;
  } catch (e) {
    return 500;
  }
}

async function main() {
  console.log('Testing shop URLs...');
  const candidates = [
    '/shop/moroccan-argan-oil-5-l-132086-gallon',
    '/shop/black-seed-oil-nigella-oil-5-l-132086-gallon',
    '/shop/prickly-pear-seed-oil-5-l-132086-gallon',
    '/shop/blue-nila-face-mask-10kg-26417-gallon',
    '/shop/moroccan-black-soap-10kg-26417-gallon',
    '/shop/poudre-de-sidr-en',
    '/shop/poudre-de-nila-en',
    '/shop/argile-verte-en',
    '/shop/pure-natural-rose-water',
    '/shop/aker-fassi-powder-from-morocco'
  ];

  for (const c of candidates) {
    const status = await checkUrl(c);
    console.log(`${c} -> ${status}`);
  }

  console.log('\nTesting blog URLs...');
  const blogs = [
    '/blog-details/what-is-argan-oil-of-morocco',
    '/blog-details/argan-oil-for-hair',
    '/blog-details/prickly-pear-seed-oil-benefits',
    '/blog-details/moroccan-nila-powder-benefits',
    '/blog-details/moroccan-black-soap-beldi-a-natural-beauty-essential',
    '/blog-details/moroccan-ghassoul-clay-benefits-uses-how-to-use-it-for-skin-and-hair',
    '/blog-details/moroccan-rose-water-benefits-uses-how-to-recognise-the-real-thing',
    '/blog-details/moroccan-aker-fassi-powder-natural-beauty-for-skin-and-hair',
    '/blog-details/aker-fassi-clay-pot-lipstick',
    '/blog-details/moroccan-sidr-powder',
    '/blog-details/culinary-vs-cosmetic-argan-oil-differences-uses-how-to-choose'
  ];

  for (const b of blogs) {
    const status = await checkUrl(b);
    console.log(`${b} -> ${status}`);
  }
}

main();
