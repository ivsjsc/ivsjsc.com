import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const sourceRoot = 'd:/IVS/Website/ivs.github.io';
const imagesDir = path.join(sourceRoot, 'images');

const candidatePaths = [
  'images/pages/ivs_solutions.jpg',
  'images/pages/ivs-contact-banner.jpg',
  'images/pages/footer.jpg',
  'images/pages/ivscelestech/ivs.jpg',
  'images/pages/aiphoto.jpg',
  'images/pages/careers/career.jpg',
  'images/pages/talktask.jpg',
  'images/pages/daotao-gv.jpg',
  'images/pages/daotao-nn-kn.jpg',
  'images/games/ivslibrary.jpg',
  'images/pages/ivs-kindergarten.jpg',
  'images/pages/haynoi_banner.jpg',
  'images/pages/litigation_consulting.jpg'
];

const candidateDirs = [
  'images/pages/albums',
  'images/pages/englishlearners',
  'images/pages/eov2025',
  'images/pages/ivscelestech',
  'images/pages/careers/website',
  'images/banners',
  'images/games'
];

async function inspectFile(relPath) {
  const fullPath = path.join(sourceRoot, relPath);
  if (!fs.existsSync(fullPath)) {
    return { relPath, exists: false };
  }
  const stat = fs.statSync(fullPath);
  try {
    const meta = await sharp(fullPath).metadata();
    return {
      relPath,
      exists: true,
      sizeBytes: stat.size,
      width: meta.width,
      height: meta.height,
      format: meta.format,
      aspectRatio: (meta.width / meta.height).toFixed(2)
    };
  } catch (err) {
    return { relPath, exists: true, sizeBytes: stat.size, error: err.message };
  }
}

async function run() {
  console.log('=== AUDITING SPECIFIC CANDIDATES ===');
  for (const rel of candidatePaths) {
    const res = await inspectFile(rel);
    console.log(JSON.stringify(res));
  }

  console.log('\n=== AUDITING CANDIDATE DIRECTORIES ===');
  for (const d of candidateDirs) {
    const fullDir = path.join(sourceRoot, d);
    if (!fs.existsSync(fullDir)) {
      console.log(`Dir not found: ${d}`);
      continue;
    }
    const files = fs.readdirSync(fullDir);
    console.log(`\n-- ${d} (${files.length} items) --`);
    for (const f of files) {
      const rel = path.join(d, f).replace(/\\/g, '/');
      const stat = fs.statSync(path.join(sourceRoot, rel));
      if (stat.isFile() && /\.(jpg|jpeg|png|webp|svg)$/i.test(f)) {
        const res = await inspectFile(rel);
        console.log(JSON.stringify(res));
      }
    }
  }
}

run();
