import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const srcDir = path.resolve('src');

test('Phase 1 & Phase 2 Routes generated in dist', () => {
  const expectedRoutes = [
    // Phase 1 Routes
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
    '404.html',
    // Phase 2 Routes: 08 Impact
    'impact/index.html',
    'en/impact/index.html',
    // Phase 2 Routes: 09 Case Study Detail
    'impact/campus-operations-modernization/index.html',
    'en/impact/campus-operations-modernization/index.html',
    'impact/competency-based-pedagogy/index.html',
    'en/impact/competency-based-pedagogy/index.html',
    'impact/cryptographic-credential-verification/index.html',
    'en/impact/cryptographic-credential-verification/index.html',
    // Phase 2 Routes: 10 Newsroom
    'news/index.html',
    'en/news/index.html',
    // Phase 2 Routes: 11 News Article
    'news/ivs-corporate-strategy-2026/index.html',
    'en/news/ivs-corporate-strategy-2026/index.html',
    'news/tech-education-trends-vietnam/index.html',
    'en/news/tech-education-trends-vietnam/index.html',
    'news/digital-operations-in-education/index.html',
    'en/news/digital-operations-in-education/index.html',
    // Phase 2 Routes: 12 Careers
    'careers/index.html',
    'en/careers/index.html',
    // Phase 2 Routes: 13 Job Detail
    'careers/senior-fullstack-engineer/index.html',
    'en/careers/senior-fullstack-engineer/index.html',
    'careers/curriculum-specialist/index.html',
    'en/careers/curriculum-specialist/index.html'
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
    /\[VERIFIED (?:CONTENT|METRIC|DATA|LOCATION|DATE|VACANCIES) REQUIRED\]/i,
    /John\s*Doe/i,
    /Jane\s*Smith/i,
    /Dr\.\s*Alexander\s*Vance/i,
    /Sarah\s*Jenkins/i,
    /Michael\s*Chang/i,
    /Cambridge\s*(?:Assessment|benchmark)/i,
    /MOET\s*(?:framework|instructional)/i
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

test('SEO & Hreflang Canonical Tags in Phase 2 Routes', () => {
  const testPairs = [
    ['impact/index.html', 'en/impact/index.html'],
    ['news/index.html', 'en/news/index.html'],
    ['careers/index.html', 'en/careers/index.html'],
    ['impact/campus-operations-modernization/index.html', 'en/impact/campus-operations-modernization/index.html'],
    ['news/ivs-corporate-strategy-2026/index.html', 'en/news/ivs-corporate-strategy-2026/index.html'],
    ['careers/senior-fullstack-engineer/index.html', 'en/careers/senior-fullstack-engineer/index.html']
  ];

  for (const [viRel, enRel] of testPairs) {
    const viContent = fs.readFileSync(path.join(distDir, viRel), 'utf-8');
    const enContent = fs.readFileSync(path.join(distDir, enRel), 'utf-8');

    assert.ok(viContent.includes('rel="canonical"'), `Canonical tag missing in ${viRel}`);
    assert.ok(viContent.includes('hreflang="vi"'), `hreflang="vi" missing in ${viRel}`);
    assert.ok(viContent.includes('hreflang="en"'), `hreflang="en" missing in ${viRel}`);
    assert.ok(viContent.includes('hreflang="x-default"'), `hreflang="x-default" missing in ${viRel}`);

    assert.ok(enContent.includes('rel="canonical"'), `Canonical tag missing in ${enRel}`);
    assert.ok(enContent.includes('hreflang="vi"'), `hreflang="vi" missing in ${enRel}`);
    assert.ok(enContent.includes('hreflang="en"'), `hreflang="en" missing in ${enRel}`);
    assert.ok(enContent.includes('hreflang="x-default"'), `hreflang="x-default" missing in ${enRel}`);
  }
});

test('MANDATORY GATE - Absolutely NO JobPosting Structured Data in Career Routes', () => {
  const careerFiles = [
    'careers/index.html',
    'en/careers/index.html',
    'careers/senior-fullstack-engineer/index.html',
    'en/careers/senior-fullstack-engineer/index.html',
    'careers/curriculum-specialist/index.html',
    'en/careers/curriculum-specialist/index.html'
  ];

  for (const file of careerFiles) {
    const filePath = path.join(distDir, file);
    assert.ok(fs.existsSync(filePath), `File should exist: ${file}`);
    const content = fs.readFileSync(filePath, 'utf-8');
    assert.ok(
      !content.includes('"@type":"JobPosting"') &&
      !content.includes('"@type": "JobPosting"'),
      `Mandatory Gate Failed: Career page ${file} must NOT emit JobPosting structured data!`
    );
  }
});

test('Structured Data - News Articles have Article/NewsArticle schema', () => {
  const articleFiles = [
    'news/ivs-corporate-strategy-2026/index.html',
    'en/news/ivs-corporate-strategy-2026/index.html',
    'news/tech-education-trends-vietnam/index.html',
    'en/news/tech-education-trends-vietnam/index.html',
    'news/digital-operations-in-education/index.html',
    'en/news/digital-operations-in-education/index.html'
  ];

  for (const file of articleFiles) {
    const filePath = path.join(distDir, file);
    assert.ok(fs.existsSync(filePath), `File should exist: ${file}`);
    const content = fs.readFileSync(filePath, 'utf-8');
    assert.ok(
      content.includes('NewsArticle') || content.includes('Article'),
      `News article ${file} must emit Article or NewsArticle schema`
    );
  }
});

test('BreadcrumbList Schema present on Detail Routes', () => {
  const detailFiles = [
    'impact/campus-operations-modernization/index.html',
    'en/impact/campus-operations-modernization/index.html',
    'news/ivs-corporate-strategy-2026/index.html',
    'en/news/ivs-corporate-strategy-2026/index.html',
    'careers/senior-fullstack-engineer/index.html',
    'en/careers/senior-fullstack-engineer/index.html'
  ];

  for (const file of detailFiles) {
    const filePath = path.join(distDir, file);
    assert.ok(fs.existsSync(filePath), `File should exist: ${file}`);
    const content = fs.readFileSync(filePath, 'utf-8');
    assert.ok(
      content.includes('"@type":"BreadcrumbList"') || content.includes('"@type": "BreadcrumbList"'),
      `Detail page ${file} must include BreadcrumbList schema`
    );
  }
});

test('Career demo vacancies clearly identified as sample roles', () => {
  const viCareers = fs.readFileSync(path.join(distDir, 'careers/index.html'), 'utf-8');
  const enCareers = fs.readFileSync(path.join(distDir, 'en/careers/index.html'), 'utf-8');

  // Must contain sample role indicators and expression of interest
  assert.ok(viCareers.includes('Bản mẫu cấu trúc') || viCareers.includes('Khung tham khảo'), 'VI Careers must have sample indicator');
  assert.ok(enCareers.includes('Sample Role') || enCareers.includes('Reference Spec'), 'EN Careers must have sample indicator');
  assert.ok(viCareers.includes('Expression of Interest') || viCareers.includes('hồ sơ quan tâm'), 'VI Careers must have expression of interest');
  assert.ok(enCareers.includes('Expression of Interest'), 'EN Careers must have expression of interest');
});

test('Regression Gate - Phase 1 Routes (01-07) intact with full navigation', () => {
  const phase1Files = [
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
    'en/ecosystem/centercare/index.html'
  ];

  for (const file of phase1Files) {
    const filePath = path.join(distDir, file);
    assert.ok(fs.existsSync(filePath), `Phase 1 route must exist: ${file}`);
    const content = fs.readFileSync(filePath, 'utf-8');
    assert.ok(content.includes('IVS JSC'), `Brand text missing in ${file}`);
    assert.ok(content.includes('nav'), `Navigation missing in ${file}`);
    assert.ok(content.includes('footer'), `Footer missing in ${file}`);
  }
});
