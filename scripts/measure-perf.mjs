import fs from 'node:fs';
import path from 'node:path';

const html = fs.readFileSync('dist/index.html', 'utf-8');
const regex = /(?:src|srcset)="([^"]+)"/g;
let match;
const images = new Set();
while ((match = regex.exec(html)) !== null) {
  const url = match[1];
  if (/\.(svg|png|webp|avif|jpg|jpeg)/i.test(url)) {
    url.split(',').forEach(p => {
      const clean = p.trim().split(' ')[0];
      if (clean.startsWith('/')) images.add(clean);
    });
  }
}

console.log('Homepage referenced local image assets:');
let totalBytes = 0;
let largest = { path: '', size: 0 };
for (const img of images) {
  const local = path.join('public', img.replace(/^\//, ''));
  if (fs.existsSync(local)) {
    const st = fs.statSync(local);
    totalBytes += st.size;
    if (st.size > largest.size) largest = { path: img, size: st.size };
    console.log(`- ${img}: ${(st.size / 1024).toFixed(1)} KB`);
  } else {
    console.log(`- ${img}: (not found in public)`);
  }
}
console.log(`\nTotal referenced images count: ${images.size}`);
console.log(`Total potential image payload: ${(totalBytes / 1024).toFixed(1)} KB`);
console.log(`Largest single image on homepage: ${largest.path} (${(largest.size / 1024).toFixed(1)} KB)`);
