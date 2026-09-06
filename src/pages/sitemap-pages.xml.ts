import type { APIRoute } from 'astro';
import { ecosystemData } from '../data/ecosystem';
import { caseStudiesData } from '../data/caseStudies';
import { articlesData } from '../data/articles';
import { careersData } from '../data/careers';
import { getPublishedArticles } from '../utils/publication';

export const prerender = true;

const SITE = 'https://ivsjsc.com';

type SitemapEntry = {
  loc: string;
  vi?: string;
  en?: string;
  lastmod?: string;
};

const staticPaths = [
  '/',
  '/about',
  '/businesses',
  '/businesses/ivs-academy',
  '/businesses/ivs-tech',
  '/ecosystem',
  '/impact',
  '/news',
  '/careers',
  '/contact',
  '/company-information',
  '/search',
  '/privacy',
  '/terms',
];

const absolute = (path: string) => `${SITE}${path}`;
const localizedPair = (path: string, lastmod?: string): SitemapEntry[] => {
  const vi = absolute(path);
  const en = absolute(path === '/' ? '/en/' : `/en${path}`);
  return [{ loc: vi, vi, en, lastmod }, { loc: en, vi, en, lastmod }];
};

const escapeXml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const dynamicPairs = (base: string, slugs: string[], lastmods: Map<string, string> = new Map()) =>
  [...new Set(slugs)].flatMap((slug) => localizedPair(`${base}/${slug}`, lastmods.get(slug)));

const ecosystemSlugs = [
  ...ecosystemData.vi.map((item) => item.slug),
  ...ecosystemData.en.map((item) => item.slug),
];

const caseStudyLastmods = new Map<string, string>();
for (const item of [...caseStudiesData.vi, ...caseStudiesData.en]) {
  if (item.publishedAt) caseStudyLastmods.set(item.slug, item.publishedAt);
}

const publishedArticles = [
  ...getPublishedArticles(articlesData.vi),
  ...getPublishedArticles(articlesData.en),
];
const articleLastmods = new Map<string, string>();
for (const article of publishedArticles) {
  articleLastmods.set(article.slug, article.updatedAt || article.publishedAt);
}

const publicCareers = [...careersData.vi, ...careersData.en].filter(
  (career) =>
    career.verificationState === 'verified' &&
    career.isPublic === true &&
    career.applicationStatus === 'open',
);
const careerLastmods = new Map<string, string>();
for (const career of publicCareers) {
  if (career.publishedAt) careerLastmods.set(career.slug, career.publishedAt);
}

const entries: SitemapEntry[] = [
  ...staticPaths.flatMap((path) => localizedPair(path)),
  ...dynamicPairs('/ecosystem', ecosystemSlugs),
  ...dynamicPairs('/impact', [...caseStudyLastmods.keys()], caseStudyLastmods),
  ...dynamicPairs('/news', [...articleLastmods.keys()], articleLastmods),
  ...dynamicPairs('/careers', [...careerLastmods.keys()], careerLastmods),
];

const deduped = [...new Map(entries.map((entry) => [entry.loc, entry])).values()];

export const GET: APIRoute = () => {
  const urls = deduped.map((entry) => {
    const alternates = [
      entry.vi ? `    <xhtml:link rel="alternate" hreflang="vi" href="${escapeXml(entry.vi)}" />` : '',
      entry.en ? `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(entry.en)}" />` : '',
      entry.vi ? `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(entry.vi)}" />` : '',
    ].filter(Boolean).join('\n');

    return [
      '  <url>',
      `    <loc>${escapeXml(entry.loc)}</loc>`,
      entry.lastmod ? `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '',
      alternates,
      '  </url>',
    ].filter(Boolean).join('\n');
  }).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
