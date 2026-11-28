const sharp = require('sharp');
const fs = require('fs');

async function test() {
  const src = 'public/images/blog/1769186535681-0g05qep.png';
  const out = 'public/images/blog/test_blog.webp';
  
  const origSize = fs.statSync(src).size / 1024;
  await sharp(src)
    .webp({ quality: 85, effort: 4 })
    .toFile(out);
  
  const newSize = fs.statSync(out).size / 1024;
  console.log(`Original PNG: ${origSize.toFixed(1)} KB -> Sharp WebP (Q85): ${newSize.toFixed(1)} KB (Saved: ${((1 - newSize/origSize)*100).toFixed(1)}%)`);
  fs.unlinkSync(out);
}

test().catch(console.error);
