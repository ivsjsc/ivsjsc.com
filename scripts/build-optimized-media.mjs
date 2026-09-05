import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const sourceRoot = 'd:/IVS/Website/ivs.github.io';
const outputRoot = 'd:/IVS/Website/ivsjsc.com/public/media';

const targets = [
  // 1. About
  {
    src: 'images/pages/ivscelestech/ivs.jpg',
    destDir: 'about',
    baseName: 'mission-vision',
    width: 1200,
    height: 800,
    fit: 'cover',
    position: 'centre',
    generateOg: true,
    ogName: 'og-about'
  },
  // 2. Home - Solutions Overview
  {
    src: 'images/pages/ivs_solutions.jpg',
    destDir: 'home',
    baseName: 'solutions-overview',
    width: 1200,
    height: 675,
    fit: 'cover',
    position: 'centre',
    generateOg: false
  },
  // 3. Businesses - Academy Training Overview
  {
    src: 'images/pages/daotao-nn-kn.jpg',
    destDir: 'businesses/academy',
    baseName: 'training-overview',
    width: 1037, // preserve intrinsic max
    height: 727,
    fit: 'cover',
    position: 'centre',
    generateOg: true,
    ogName: 'og-academy'
  },
  // 4. Businesses - Academy Faculty Training
  {
    src: 'images/pages/daotao-gv.jpg',
    destDir: 'businesses/academy',
    baseName: 'faculty-training',
    width: 698,
    height: 652,
    fit: 'cover',
    position: 'centre',
    generateOg: false
  },
  // 5. Businesses - Academy Talk & Task
  {
    src: 'images/pages/talktask.jpg',
    destDir: 'businesses/academy',
    baseName: 'talktask',
    width: 1200,
    height: 500,
    fit: 'cover',
    position: 'centre',
    generateOg: false
  },
  // 6. Businesses - Tech Digital Solutions
  {
    src: 'images/pages/aiphoto.jpg',
    destDir: 'businesses/tech',
    baseName: 'digital-solutions',
    width: 1194,
    height: 800,
    fit: 'cover',
    position: 'centre',
    generateOg: true,
    ogName: 'og-tech'
  },
  // 7. Businesses - Tech Platform Analytics
  {
    src: 'images/pages/englishlearners/2.jpg',
    destDir: 'businesses/tech',
    baseName: 'platform-analytics',
    width: 1200,
    height: 800,
    fit: 'cover',
    position: 'top',
    generateOg: false
  },
  // 8. Careers - Career Hero
  {
    src: 'images/pages/careers/career.jpg',
    destDir: 'careers',
    baseName: 'career-hero',
    width: 1024,
    height: 624,
    fit: 'cover',
    position: 'centre',
    generateOg: true,
    ogName: 'og-careers'
  },
  // 9. Contact - Contact Banner
  {
    src: 'images/pages/ivs-contact-banner.jpg',
    destDir: 'contact',
    baseName: 'contact-banner',
    width: 1280,
    height: 296,
    fit: 'cover',
    position: 'centre',
    generateOg: true,
    ogName: 'og-contact'
  },
  // 10. Ecosystem - Learning Portal
  {
    src: 'images/pages/englishlearners/1.jpg',
    destDir: 'ecosystem',
    baseName: 'ivs-learning-portal',
    width: 1200,
    height: 675,
    fit: 'cover',
    position: 'top',
    generateOg: false
  },
  // 11. News - EOV Award
  {
    src: 'images/pages/eov2025/eov2025award.jpg',
    destDir: 'news',
    baseName: 'eov-award',
    width: 1024,
    height: 576,
    fit: 'cover',
    position: 'centre',
    generateOg: false
  },
  // 12. News - Corporate Strategy
  {
    src: 'images/pages/ivs_solutions.jpg',
    destDir: 'news',
    baseName: 'corporate-strategy',
    width: 1200,
    height: 675,
    fit: 'cover',
    position: 'centre',
    generateOg: false
  },
  // 13. News - Tech Education
  {
    src: 'images/pages/daotao-nn-kn.jpg',
    destDir: 'news',
    baseName: 'tech-education',
    width: 1037,
    height: 675,
    fit: 'cover',
    position: 'centre',
    generateOg: false
  },
  // 14. News - Digital Operations
  {
    src: 'images/pages/englishlearners/2.jpg',
    destDir: 'news',
    baseName: 'digital-operations',
    width: 1200,
    height: 675,
    fit: 'cover',
    position: 'centre',
    generateOg: true,
    ogName: 'og-news'
  },
  // 15. Impact - Campus Operations
  {
    src: 'images/pages/ivscelestech/noithat-ieltsstation.jpg',
    destDir: 'impact',
    baseName: 'campus-operations',
    width: 1200,
    height: 675,
    fit: 'cover',
    position: 'centre',
    generateOg: false
  },
  // 16. Impact - Pedagogy Training
  {
    src: 'images/pages/daotao-nn-kn.jpg',
    destDir: 'impact',
    baseName: 'pedagogy-training',
    width: 1037,
    height: 675,
    fit: 'cover',
    position: 'centre',
    generateOg: false
  },
  // 17. Impact - Student Award
  {
    src: 'images/pages/eov2025/eov2025award.jpg',
    destDir: 'impact',
    baseName: 'eov-award',
    width: 1024,
    height: 576,
    fit: 'cover',
    position: 'centre',
    generateOg: false
  }
];

async function build() {
  const manifest = [];

  for (const t of targets) {
    const srcPath = path.join(sourceRoot, t.src);
    const targetDir = path.join(outputRoot, t.destDir);
    fs.mkdirSync(targetDir, { recursive: true });

    if (!fs.existsSync(srcPath)) {
      console.error(`Source not found: ${srcPath}`);
      continue;
    }

    const srcStat = fs.statSync(srcPath);
    const srcMeta = await sharp(srcPath).metadata();

    // 1. Build WebP
    const webpPath = path.join(targetDir, `${t.baseName}.webp`);
    await sharp(srcPath)
      .resize({
        width: t.width,
        height: t.height,
        fit: t.fit,
        position: t.position,
        withoutEnlargement: true
      })
      .webp({ quality: 82, effort: 6 })
      .toFile(webpPath);
    const webpStat = fs.statSync(webpPath);
    const webpMeta = await sharp(webpPath).metadata();

    // 2. Build AVIF
    const avifPath = path.join(targetDir, `${t.baseName}.avif`);
    await sharp(srcPath)
      .resize({
        width: t.width,
        height: t.height,
        fit: t.fit,
        position: t.position,
        withoutEnlargement: true
      })
      .avif({ quality: 75, effort: 6 })
      .toFile(avifPath);
    const avifStat = fs.statSync(avifPath);

    manifest.push({
      section: t.destDir,
      name: t.baseName,
      source: t.src,
      srcDimensions: `${srcMeta.width}x${srcMeta.height}`,
      srcSizeBytes: srcStat.size,
      outDimensions: `${webpMeta.width}x${webpMeta.height}`,
      webpSizeBytes: webpStat.size,
      avifSizeBytes: avifStat.size,
      relPath: `/media/${t.destDir}/${t.baseName}.webp`
    });

    console.log(`Generated: /media/${t.destDir}/${t.baseName}.webp (${webpMeta.width}x${webpMeta.height}, ${(webpStat.size/1024).toFixed(1)} KB, AVIF: ${(avifStat.size/1024).toFixed(1)} KB)`);

    // 3. Optional OG derivative (1200x630)
    if (t.generateOg && t.ogName) {
      const ogPath = path.join(targetDir, `${t.ogName}.webp`);
      await sharp(srcPath)
        .resize({
          width: 1200,
          height: 630,
          fit: 'cover',
          position: t.position
        })
        .webp({ quality: 80, effort: 5 })
        .toFile(ogPath);
      const ogStat = fs.statSync(ogPath);
      console.log(`  -> OG derivative: /media/${t.destDir}/${t.ogName}.webp (${(ogStat.size/1024).toFixed(1)} KB)`);
    }
  }

  fs.writeFileSync(
    'd:/IVS/Website/ivsjsc.com/scripts/media-manifest.json',
    JSON.stringify(manifest, null, 2),
    'utf8'
  );
  console.log(`\nSuccessfully built ${manifest.length} optimized media assets.`);
}

build().catch(err => {
  console.error('Error generating media:', err);
  process.exit(1);
});
