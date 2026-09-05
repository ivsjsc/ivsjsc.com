import fs from 'node:fs';
import path from 'node:path';

const srcRoot = 'd:/IVS/Website/ivs.github.io';
const dstRoot = 'd:/IVS/Website/ivsjsc.com/public/scratch-gallery';

fs.mkdirSync(dstRoot, { recursive: true });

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
  'images/pages/litigation_consulting.jpg',
  'images/pages/eov2025/eov2025.jpg',
  'images/pages/eov2025/eov2025award.jpg',
  'images/pages/eov2025/eov2025activities.jpg',
  'images/pages/englishlearners/1.jpg',
  'images/pages/englishlearners/2.jpg',
  'images/pages/englishlearners/3.jpg',
  'images/pages/englishlearners/4.jpg',
  'images/pages/englishlearners/5.jpg',
  'images/pages/englishlearners/6.jpg',
  'images/pages/englishlearners/clb.jpg',
  'images/pages/albums/20242011thcspt.jpg',
  'images/pages/albums/2024thcslp.jpg',
  'images/pages/albums/2024thcspt.jpg',
  'images/pages/albums/2024thtp.jpg',
  'images/pages/albums/2025thptlp.jpg',
  'images/pages/ivscelestech/it-learners.png',
  'images/pages/ivscelestech/noithat-amgphuocthai.jpg',
  'images/pages/ivscelestech/noithat-ieltsstation.jpg',
  'images/pages/careers/website/web-doanhnghiep.jpg',
  'images/pages/careers/website/web-khudulich.jpg',
  'images/pages/careers/website/web-nhahang.jpg',
  'images/pages/careers/website/web-plus.jpg',
  'images/pages/careers/website/web-TMDT.jpg',
  'images/games/ivsapps.jpg',
  'images/games/ivsgames.jpg',
  'images/banners/ivstech.png',
  'images/banners/ivsacademy.banner.png'
];

let itemsHtml = '';
for (const rel of candidatePaths) {
  const src = path.join(srcRoot, rel);
  if (!fs.existsSync(src)) continue;
  const fileName = rel.replace(/\//g, '_');
  const dst = path.join(dstRoot, fileName);
  fs.copyFileSync(src, dst);
  itemsHtml += `
    <div style="border:1px solid #ddd; border-radius:8px; padding:12px; background:#fff;">
      <h3 style="font-size:13px; margin:0 0 6px; word-break:break-all;">${rel}</h3>
      <img src="/scratch-gallery/${fileName}" style="max-width:100%; height:200px; object-fit:contain; background:#f4f4f5; display:block; margin-bottom:8px; border-radius:4px;" />
    </div>
  `;
}

const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Gallery Review</title>
  <style>
    body { font-family:sans-serif; background:#f0f2f5; padding:20px; margin:0; }
    .grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:16px; }
  </style>
</head>
<body>
  <h1>IVS Academy Gallery Candidate Review</h1>
  <div class="grid">
    ${itemsHtml}
  </div>
</body>
</html>`;

fs.writeFileSync(path.join(dstRoot, 'index.html'), html, 'utf8');
console.log(`Copied ${candidatePaths.length} candidates to public/scratch-gallery and generated index.html`);
