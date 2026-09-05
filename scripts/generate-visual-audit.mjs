import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const sourceRoot = 'd:/IVS/Website/ivs.github.io';
const allImages = [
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
  'images/pages/litigation_consulting.jpg',
  // albums
  'images/pages/albums/20242011thcspt.jpg',
  'images/pages/albums/20242011thcspt11.jpg',
  'images/pages/albums/2024thcslp.jpg',
  'images/pages/albums/2024thcspt.jpg',
  'images/pages/albums/2024thcsth.jpg',
  'images/pages/albums/2024thptlp.jpg',
  'images/pages/albums/2024thtp.jpg',
  'images/pages/albums/2024thtp1.jpg',
  'images/pages/albums/2024thtp2.jpg',
  'images/pages/albums/2024thtpht.jpg',
  'images/pages/albums/2025thptlp.jpg',
  'images/pages/albums/2025thptlt.jpg',
  // englishlearners
  'images/pages/englishlearners/1.jpg',
  'images/pages/englishlearners/2.jpg',
  'images/pages/englishlearners/3.jpg',
  'images/pages/englishlearners/4.jpg',
  'images/pages/englishlearners/5.jpg',
  'images/pages/englishlearners/6.jpg',
  'images/pages/englishlearners/7.jpg',
  'images/pages/englishlearners/8.jpg',
  'images/pages/englishlearners/9.jpg',
  'images/pages/englishlearners/10.jpg',
  'images/pages/englishlearners/11.png',
  'images/pages/englishlearners/clb.jpg',
  // eov2025
  'images/pages/eov2025/eov2025.jpg',
  'images/pages/eov2025/eov2025activities.jpg',
  'images/pages/eov2025/eov2025award.jpg',
  'images/pages/eov2025/eov2025round.jpg',
  'images/pages/eov2025/iu-english-academy.jpg',
  // ivscelestech
  'images/pages/ivscelestech/it-learners.png',
  'images/pages/ivscelestech/noithat-amgphuocthai.jpg',
  'images/pages/ivscelestech/noithat-ieltsstation.jpg',
  // careers/website
  'images/pages/careers/website/web-doanhnghiep.jpg',
  'images/pages/careers/website/web-khudulich.jpg',
  'images/pages/careers/website/web-nhahang.jpg',
  'images/pages/careers/website/web-plus.jpg',
  'images/pages/careers/website/web-TMDT.jpg',
  // games
  'images/games/ivsapps.jpg',
  'images/games/ivsgames.jpg',
  'images/games/ivsplaycard.jpg',
  // banners
  'images/banners/ivstech.png',
  'images/banners/ivsacademy.banner.png'
];

async function generateHtml() {
  let cards = '';
  for (const rel of allImages) {
    const full = path.join(sourceRoot, rel);
    if (!fs.existsSync(full)) continue;
    const st = fs.statSync(full);
    const meta = await sharp(full).metadata();
    // Convert to relative URL from scratch dir or file URL
    const fileUrl = 'file:///' + full.replace(/\\/g, '/');
    cards += `
    <div style="border:1px solid #ccc; padding:10px; border-radius:8px; background:#fff;">
      <h3 style="margin:0 0 5px; font-size:14px; word-break:break-all;">${rel}</h3>
      <p style="margin:0 0 5px; font-size:12px; color:#666;">${meta.width}x${meta.height} | ${(st.size/1024).toFixed(1)} KB | ${meta.format}</p>
      <img src="${fileUrl}" style="max-width:100%; height:auto; max-height:220px; object-fit:contain; background:#f0f0f0; display:block;" />
    </div>
    `;
  }

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>IVS Gallery Audit</title>
  <style>
    body { font-family: sans-serif; background: #f8fafc; padding: 20px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
  </style>
</head>
<body>
  <h1>IVS Gallery Visual Audit (${allImages.length} candidate images)</h1>
  <div class="grid">
    ${cards}
  </div>
</body>
</html>`;

  fs.writeFileSync('d:/IVS/Website/ivsjsc.com/scratch/gallery_audit.html', html, 'utf8');
  console.log('Saved scratch/gallery_audit.html');
}

generateHtml();
