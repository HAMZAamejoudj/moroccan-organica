const sharp = require('sharp');
const fs = require('fs');

async function test() {
  const src = 'public/images/benefits/aker-fassi.jpg';
  const out = 'public/images/benefits/aker-fassi_sharp.webp';
  
  const origSize = fs.statSync(src).size / 1024;
  await sharp(src)
    .webp({ quality: 85, effort: 4 })
    .toFile(out);
  
  const newSize = fs.statSync(out).size / 1024;
  console.log(`Original JPG: ${origSize.toFixed(1)} KB -> Sharp WebP (Q85): ${newSize.toFixed(1)} KB (Saved: ${(1 - newSize/origSize)*100}%)`);
  fs.unlinkSync(out);
}

test().catch(console.error);
