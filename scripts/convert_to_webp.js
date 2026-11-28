const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 1. Files explicitly excluded from conversion
const EXCLUDED_FILES = [
  'favicon.png', // Browsers need PNG/ICO favicon
  'next.svg',
  'vercel.svg',
  'file.svg',
  'globe.svg',
  'window.svg',
  'placeholder.svg'
];

// 2. Specific renames for files with non-descriptive names
const SPECIAL_RENAMES = {
  // Certification logos (slider)
  'public/images/slider/1.webp': 'public/images/slider/usda-organic-certified.webp',
  'public/images/slider/2.webp': 'public/images/slider/ab-agriculture-biologique-certified.webp',
  'public/images/slider/3.webp': 'public/images/slider/fda-certified.webp',
  'public/images/slider/4.webp': 'public/images/slider/ccis-marrakech-certified.webp',
  'public/images/slider/5.webp': 'public/images/slider/eacce-morocco-certified.webp',
  'public/images/slider/6.webp': 'public/images/slider/morocco-organic-certified.webp',
  // Footer Stripe badge
  'public/images/footer/62a382de6209494ec2b17086.webp': 'public/images/footer/stripe-secure-payment.webp',
  // Contact image with space
  'public/images/contact/moroccan organica_contact.png': 'public/images/contact/moroccan-organica-contact.webp'
};

const TARGET_FOLDERS = ['public', 'src'];
const EXCLUDE_DIRS = ['node_modules', '.git', '.next', '.vercel', 'scratch', '.cursor', 'supabase_backup', 'transparent'];

function walk(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  for (const file of list) {
    if (EXCLUDE_DIRS.includes(file)) continue;
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      results = results.concat(walk(full));
    } else {
      results.push(full.replace(/\\/g, '/'));
    }
  }
  return results;
}

async function isTransparentPng(filePath) {
  try {
    const meta = await sharp(filePath).metadata();
    return meta.hasAlpha && meta.format === 'png';
  } catch {
    return false;
  }
}

async function convertImage(srcPath, destPath) {
  const isTransparent = await isTransparentPng(srcPath);

  let pipeline = sharp(srcPath);

  if (isTransparent) {
    // Preserve transparent alpha and sharp edges
    pipeline = pipeline.webp({ quality: 95, lossless: false, nearLossless: true, effort: 5 });
  } else {
    // Visually lossless for photos
    pipeline = pipeline.webp({ quality: 86, effort: 4 });
  }

  await pipeline.toFile(destPath);
}

function buildReplacements() {
  const replacements = new Map();

  // Special renames
  for (const [oldPath, newPath] of Object.entries(SPECIAL_RENAMES)) {
    const oldWeb = oldPath.replace(/^public/, '');
    const newWeb = newPath.replace(/^public/, '');
    replacements.set(oldWeb, newWeb);
    replacements.set(path.basename(oldPath), path.basename(newPath));
  }

  return replacements;
}

async function updateCodeReferences(replacements) {
  const allFiles = walk('src');
  const codeFiles = allFiles.filter(f => /\.(ts|tsx|js|jsx|json|css)$/.test(f));

  let modifiedFilesCount = 0;
  let totalReplacementsCount = 0;

  for (const file of codeFiles) {
    let content = fs.readFileSync(file, 'utf-8');
    let hasChanged = false;

    for (const [oldRef, newRef] of replacements.entries()) {
      if (content.includes(oldRef)) {
        // Safe regex escaping
        const escaped = oldRef.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(escaped, 'g');
        content = content.replace(regex, newRef);
        hasChanged = true;
        totalReplacementsCount++;
      }
    }

    if (hasChanged) {
      fs.writeFileSync(file, content, 'utf-8');
      modifiedFilesCount++;
    }
  }

  return { modifiedFilesCount, totalReplacementsCount };
}

async function main() {
  const isExecute = process.argv.includes('--run');
  const shouldDeleteOld = process.argv.includes('--delete-old');

  console.log('='.repeat(70));
  console.log(`🚀 SCRIPT DE CONVERSION WEBP & RENOMMAGE (Mode: ${isExecute ? 'EXECUTION REELLE' : 'DRY RUN - SIMULATION'})`);
  console.log('='.repeat(70));

  const allFiles = TARGET_FOLDERS.flatMap(f => walk(f));
  const rasterImages = allFiles.filter(f => {
    const base = path.basename(f);
    if (EXCLUDED_FILES.includes(base)) return false;
    return /\.(jpg|jpeg|png)$/i.test(f);
  });

  console.log(`Images trouvées pour conversion: ${rasterImages.length}`);
  console.log(`Fichiers spéciaux à renommer: ${Object.keys(SPECIAL_RENAMES).length}\n`);

  const replacements = buildReplacements();
  let totalOriginalBytes = 0;
  let totalNewBytes = 0;
  let convertedCount = 0;
  let failedCount = 0;

  // 1. Process special renames
  for (const [oldPath, newPath] of Object.entries(SPECIAL_RENAMES)) {
    if (fs.existsSync(oldPath)) {
      if (isExecute) {
        if (oldPath.endsWith('.webp')) {
          fs.renameSync(oldPath, newPath);
        } else {
          // It's a non-webp that has a special target (like contact)
          await convertImage(oldPath, newPath);
          if (shouldDeleteOld) fs.unlinkSync(oldPath);
        }
        console.log(`[RENAMED] ${oldPath} -> ${newPath}`);
      } else {
        console.log(`[DRY-RUN RENAMED] ${oldPath} -> ${newPath}`);
      }
    }
  }

  // 2. Convert raster images
  for (const imgPath of rasterImages) {
    if (SPECIAL_RENAMES[imgPath]) continue; // handled above

    const origSize = fs.statSync(imgPath).size;
    totalOriginalBytes += origSize;

    const parsed = path.parse(imgPath);
    const destWebp = path.join(parsed.dir, `${parsed.name}.webp`).replace(/\\/g, '/');

    // Setup code replacement mapping
    if (imgPath.startsWith('public/')) {
      const oldWeb = imgPath.replace(/^public/, '');
      const newWeb = destWebp.replace(/^public/, '');
      replacements.set(oldWeb, newWeb);
    }
    // Also map filename with extension (e.g. "hero-1.jpg" -> "hero-1.webp")
    replacements.set(parsed.base, `${parsed.name}.webp`);

    if (isExecute) {
      try {
        await convertImage(imgPath, destWebp);
        const newSize = fs.statSync(destWebp).size;
        totalNewBytes += newSize;
        convertedCount++;

        const savedPct = ((1 - newSize / origSize) * 100).toFixed(1);
        console.log(`[OK] ${imgPath} (${(origSize/1024).toFixed(1)} KB) -> ${(newSize/1024).toFixed(1)} KB (-${savedPct}%)`);

        if (shouldDeleteOld) {
          fs.unlinkSync(imgPath);
        }
      } catch (err) {
        console.error(`[ERROR] ${imgPath}:`, err.message);
        failedCount++;
      }
    } else {
      console.log(`[DRY-RUN] ${imgPath} -> ${destWebp}`);
    }
  }

  // 3. Update references in code
  console.log('\nMise à jour des références dans src/ ...');
  if (isExecute) {
    const { modifiedFilesCount, totalReplacementsCount } = await updateCodeReferences(replacements);
    console.log(`✅ Mis à jour: ${totalReplacementsCount} références dans ${modifiedFilesCount} fichiers sources.`);
  } else {
    console.log(`Simulé: ${replacements.size} règles de remplacement prêtes.`);
  }

  console.log('\n' + '='.repeat(70));
  console.log('BILAN:');
  console.log(`- Images converties: ${convertedCount} / ${rasterImages.length}`);
  if (isExecute && convertedCount > 0) {
    const origMB = (totalOriginalBytes / (1024 * 1024)).toFixed(2);
    const newMB = (totalNewBytes / (1024 * 1024)).toFixed(2);
    const savedMB = ((totalOriginalBytes - totalNewBytes) / (1024 * 1024)).toFixed(2);
    const totalSavedPct = ((1 - totalNewBytes / totalOriginalBytes) * 100).toFixed(1);

    console.log(`- Poids initial: ${origMB} MB`);
    console.log(`- Nouveau poids: ${newMB} MB`);
    console.log(`- Espace économisé: ${savedMB} MB (-${totalSavedPct}%) 🚀`);
  }
  console.log('='.repeat(70));
}

main().catch(console.error);
