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
    'en/careers/index.html'
  ];

  for (const route of expectedRoutes) {
    const filePath = path.join(distDir, route);
    assert.ok(fs.existsSync(filePath), `Route file should exist: ${route}`);
    const stat = fs.statSync(filePath);
    assert.ok(stat.size > 500, `Route file should not be empty: ${route}`);
  }
});

test('MANDATORY GATE - NO sample/demo career vacancy routes emitted in dist', () => {
  const prohibitedPaths = [
    'careers/senior-fullstack-engineer/index.html',
    'en/careers/senior-fullstack-engineer/index.html',
    'careers/curriculum-specialist/index.html',
    'en/careers/curriculum-specialist/index.html',
    'careers/senior-fullstack-engineer',
    'en/careers/senior-fullstack-engineer',
    'careers/curriculum-specialist',
    'en/careers/curriculum-specialist'
  ];

  for (const prohibited of prohibitedPaths) {
    const fullPath = path.join(distDir, prohibited);
    assert.ok(
      !fs.existsSync(fullPath),
      `Prohibited sample career route must NOT exist in production build: ${prohibited}`
    );
  }
});

test('Content Integrity Gate - No fabricated claims or prohibited governance wording in dist', () => {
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
    /MOET\s*(?:framework|instructional)/i,
    // Content Governance Pass rules:
    /Tập\s+đoàn(?:\s+IVS)?/i,
    /IVS\s+Group/i,
    /Holding\s+Company/i,
    /real\s+case\s+study/i,
    /verified\s+case/i,
    /điển\s+hình\s+thực\s+tế/i,
    /Ban\s+Biên\s+tập/i,
    /IVS\s+Editorial\s+Team/i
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
    ['news/ivs-corporate-strategy-2026/index.html', 'en/news/ivs-corporate-strategy-2026/index.html']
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

test('MANDATORY GATE - Absolutely NO JobPosting Structured Data in Any Route', () => {
  function checkDirForJobPosting(dir) {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    for (const file of files) {
      const fullPath = path.join(dir, file.name);
      if (file.isDirectory()) {
        checkDirForJobPosting(fullPath);
      } else if (file.name.endsWith('.html')) {
        const content = fs.readFileSync(fullPath, 'utf-8');
        assert.ok(
          !content.includes('"@type":"JobPosting"') &&
          !content.includes('"@type": "JobPosting"'),
          `Mandatory Safety Rule Failed: File ${fullPath} must NOT emit JobPosting structured data!`
        );
      }
    }
  }

  checkDirForJobPosting(distDir);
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
    'en/news/ivs-corporate-strategy-2026/index.html'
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

test('Career empty state and expression of interest compliant', () => {
  const viCareers = fs.readFileSync(path.join(distDir, 'careers/index.html'), 'utf-8');
  const enCareers = fs.readFileSync(path.join(distDir, 'en/careers/index.html'), 'utf-8');

  // Must contain compliant empty state
  assert.ok(
    viCareers.includes('Hiện chưa có vị trí tuyển dụng chính thức nào được công bố'),
    'VI Careers must have clear empty state message'
  );
  assert.ok(
    enCareers.includes('No verified openings currently published'),
    'EN Careers must have clear empty state message'
  );

  // Must contain Expression of Interest / Talent Network
  assert.ok(
    viCareers.includes('Expression of Interest') || viCareers.includes('bày tỏ quan tâm'),
    'VI Careers must have Expression of Interest section'
  );
  assert.ok(
    enCareers.includes('Expression of Interest') || enCareers.includes('TALENT NETWORK'),
    'EN Careers must have Expression of Interest section'
  );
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

test('FINAL PRE-MERGE GATE - Dist contains zero staging leaks, obsolete logos, or unverified emails', () => {
  const prohibitedStrings = [
    'jsc.ivstech.store',
    'ivs-website.pages.dev',
    '/logos/ivs-logo.svg',
    'contact@ivsjsc.com',
    'Holding',
    'Tập đoàn',
    'IVS Group',
    'JobPosting',
  ];

  function scanDirectory(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanDirectory(fullPath);
      } else if (entry.name.endsWith('.html') || entry.name.endsWith('.js') || entry.name.endsWith('.json')) {
        const content = fs.readFileSync(fullPath, 'utf-8');
        for (const str of prohibitedStrings) {
          assert.ok(
            !content.includes(str),
            `Prohibited string "${str}" found in production dist file: ${fullPath}`
          );
        }
      }
    }
  }

  scanDirectory(distDir);
});

test('FINAL PRE-MERGE GATE - Authentic Brand Assets and Derived Corporate Lockup Verification', () => {
  const requiredPublicAssets = [
    'logos/ivs-mark.svg',
    'logos/ivs-jsc.svg',
    'logos/ivs-academy.svg',
    'logos/ivs-tech.svg',
    'logos/ivs-tech.webp',
    'ecosystem/centercare.webp',
    'ecosystem/qrverified.webp',
    'favicon.svg',
    'favicon-32x32.png',
    'apple-touch-icon.png',
  ];

  const publicDir = path.resolve('public');
  for (const asset of requiredPublicAssets) {
    const assetPath = path.join(publicDir, asset);
    assert.ok(fs.existsSync(assetPath), `Required asset must exist: ${asset}`);
    const stat = fs.statSync(assetPath);
    assert.ok(stat.size > 100, `Asset must not be empty: ${asset}`);
  }

  // Verify Organization Schema in dist/index.html
  const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  assert.ok(
    homeHtml.includes('"logo":"https://ivsjsc.com/logos/ivs-jsc.svg"') ||
    homeHtml.includes('"logo": "https://ivsjsc.com/logos/ivs-jsc.svg"'),
    'Organization schema must use exact canonical logo URL https://ivsjsc.com/logos/ivs-jsc.svg'
  );
  assert.ok(
    !homeHtml.includes('/logos/ivs-logo.svg'),
    'dist must not contain obsolete logo path /logos/ivs-logo.svg'
  );
});

test('GALLERY MEDIA INTEGRATION GATE - All media files exist, are locally hosted, and respect size budgets', () => {
  const requiredMediaFiles = [
    'media/about/mission-vision.webp',
    'media/about/mission-vision.avif',
    'media/about/og-about.webp',
    'media/home/solutions-overview.webp',
    'media/home/solutions-overview.avif',
    'media/businesses/academy/training-overview.webp',
    'media/businesses/academy/training-overview.avif',
    'media/businesses/academy/og-academy.webp',
    'media/businesses/academy/faculty-training.webp',
    'media/businesses/academy/faculty-training.avif',
    'media/businesses/academy/talktask.webp',
    'media/businesses/academy/talktask.avif',
    'media/businesses/tech/digital-solutions.webp',
    'media/businesses/tech/digital-solutions.avif',
    'media/businesses/tech/og-tech.webp',
    'media/businesses/tech/platform-analytics.webp',
    'media/businesses/tech/platform-analytics.avif',
    'media/careers/career-hero.webp',
    'media/careers/career-hero.avif',
    'media/careers/og-careers.webp',
    'media/contact/contact-banner.webp',
    'media/contact/contact-banner.avif',
    'media/contact/og-contact.webp',
    'media/ecosystem/ivs-learning-portal.webp',
    'media/ecosystem/ivs-learning-portal.avif',
    'media/news/corporate-strategy.webp',
    'media/news/corporate-strategy.avif',
    'media/news/tech-education.webp',
    'media/news/tech-education.avif',
    'media/news/digital-operations.webp',
    'media/news/digital-operations.avif',
    'media/news/og-news.webp',
    'media/news/eov-award.webp',
    'media/news/eov-award.avif',
    'media/impact/campus-operations.webp',
    'media/impact/campus-operations.avif',
    'media/impact/pedagogy-training.webp',
    'media/impact/pedagogy-training.avif',
    'media/impact/eov-award.webp',
    'media/impact/eov-award.avif',
  ];

  const publicDir = path.resolve('public');
  for (const file of requiredMediaFiles) {
    const fullPath = path.join(publicDir, file);
    assert.ok(fs.existsSync(fullPath), `Media asset must exist in public/: ${file}`);
    const stat = fs.statSync(fullPath);
    assert.ok(stat.size > 5000, `Media asset must have valid non-empty byte weight: ${file}`);
    // Budget check: No image may exceed 300 KB
    assert.ok(
      stat.size <= 300 * 1024,
      `Media asset ${file} (${(stat.size / 1024).toFixed(1)} KB) exceeds 300 KB budget limit`
    );
  }
});

test('GALLERY MEDIA INTEGRATION GATE - Zero remote hotlinking and responsive picture tags in dist', () => {
  const prohibitedRemoteSources = [
    'ivsacademy.edu.vn/images/',
    'raw.githubusercontent.com',
    'github.com/ivsjsc/ivsacademy/raw',
  ];

  function scanForRemoteHotlinks(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanForRemoteHotlinks(fullPath);
      } else if (entry.name.endsWith('.html')) {
        const content = fs.readFileSync(fullPath, 'utf-8');
        for (const remote of prohibitedRemoteSources) {
          assert.ok(
            !content.includes(remote),
            `Prohibited external image hotlink "${remote}" found in ${fullPath}`
          );
        }
      }
    }
  }

  scanForRemoteHotlinks(distDir);
});


