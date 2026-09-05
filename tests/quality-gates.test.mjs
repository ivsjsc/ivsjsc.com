import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const srcDir = path.resolve('src');

test('Phase 1 Routes generated in dist', () => {
  const expectedRoutes = [
    'index.html',
    'en/index.html',
    'about/index.html',
    'en/about/index.html',
    'businesses/index.html',
    'en/businesses/index.html',
    'businesses/ivs-academy/index.html',
    'en/businesses/ivs-academy/index.html',
    'businesses/ivs-tech/index.html',
    'en/businesses/ivs-tech/index.html',
    'ecosystem/index.html',
    'en/ecosystem/index.html',
    'ecosystem/centercare/index.html',
    'en/ecosystem/centercare/index.html',
    'ecosystem/learningcare/index.html',
    'en/ecosystem/learningcare/index.html',
    'ecosystem/teachermatch/index.html',
    'en/ecosystem/teachermatch/index.html',
    'ecosystem/ivs-learn/index.html',
    'en/ecosystem/ivs-learn/index.html',
    'ecosystem/aivy/index.html',
    'en/ecosystem/aivy/index.html',
    'ecosystem/qrverified/index.html',
    'en/ecosystem/qrverified/index.html',
    '404.html'
  ];

  for (const route of expectedRoutes) {
    const filePath = path.join(distDir, route);
    assert.ok(fs.existsSync(filePath), `Route file should exist: ${route}`);
    const stat = fs.statSync(filePath);
    assert.ok(stat.size > 500, `Route file should not be empty: ${route}`);
  }
});

test('Content Integrity Gate - No fabricated claims in dist', () => {
  const forbiddenPatterns = [
    /ISO\s*(?:9001|27001)/i,
    /Bureau\s*Veritas/i,
    /Deloitte/i,
    /45(?:,\s*|\.)000\s*(?:học viên|learners)/i,
    /99\.99%\s*uptime/i,
    /280ms/i,
    /\[VERIFIED CONTENT REQUIRED\]/i,
    /John\s*Doe/i,
    /Jane\s*Smith/i,
    /Dr\.\s*Alexander\s*Vance/i,
    /Sarah\s*Jenkins/i,
    /Michael\s*Chang/i
  ];

  function checkDir(dir) {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    for (const file of files) {
      const fullPath = path.join(dir, file.name);
      if (file.isDirectory()) {
        checkDir(fullPath);
      } else if (file.name.endsWith('.html') || file.name.endsWith('.js')) {
        const content = fs.readFileSync(fullPath, 'utf-8');
        for (const pattern of forbiddenPatterns) {
          assert.ok(!pattern.test(content), `Found forbidden pattern ${pattern} in ${fullPath}`);
        }
      }
    }
  }

  checkDir(distDir);
});

test('Design Tokens & CSS Variables', () => {
  const globalCss = fs.readFileSync(path.join(srcDir, 'styles', 'global.css'), 'utf-8');
  assert.ok(globalCss.includes('--ivs-navy-950: #07111F;'));
  assert.ok(globalCss.includes('--ivs-blue-600: #2563EB;'));
  assert.ok(globalCss.includes('--academy-600: #0D9488;'));
  assert.ok(globalCss.includes('--tech-600: #2563EB;'));
});

test('SEO & Hreflang Canonical Tags in Homepage', () => {
  const viHome = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const enHome = fs.readFileSync(path.join(distDir, 'en', 'index.html'), 'utf-8');

  assert.ok(viHome.includes('rel="canonical" href="https://ivsjsc.com/"'));
  assert.ok(viHome.includes('hreflang="vi" href="https://ivsjsc.com/"'));
  assert.ok(viHome.includes('hreflang="en" href="https://ivsjsc.com/en/"'));
  assert.ok(viHome.includes('hreflang="x-default" href="https://ivsjsc.com/"'));

  assert.ok(enHome.includes('rel="canonical" href="https://ivsjsc.com/en/"'));
  assert.ok(enHome.includes('hreflang="vi" href="https://ivsjsc.com/"'));
  assert.ok(enHome.includes('hreflang="en" href="https://ivsjsc.com/en/"'));
});

test('Ecosystem wording - No unverified active entities phrasing in dist', () => {
  function checkDir(dir) {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    for (const file of files) {
      const fullPath = path.join(dir, file.name);
      if (file.isDirectory()) {
        checkDir(fullPath);
      } else if (file.name.endsWith('.html')) {
        const content = fs.readFileSync(fullPath, 'utf-8');
        assert.ok(!/active\s+entities/i.test(content), `Found 'active entities' in ${fullPath}`);
        assert.ok(!/active\s+ecosystem\s+entities/i.test(content), `Found 'active ecosystem entities' in ${fullPath}`);
      }
    }
  }
  checkDir(distDir);
});
