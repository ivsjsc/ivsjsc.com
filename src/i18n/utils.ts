import { defaultLocale, locales, ui, type Locale, type UIKey } from './ui';

export function getLangFromUrl(url: URL): Locale {
  const [, lang] = url.pathname.split('/');
  if (lang && locales.includes(lang as Locale)) {
    return lang as Locale;
  }
  return defaultLocale;
}

export function useTranslations(lang: Locale) {
  return function t(key: UIKey): string {
    return ui[lang][key] || ui[defaultLocale][key] || key;
  };
}

export function getLocalizedPath(path: string, lang: Locale): string {
  // Normalize leading slash
  const normalized = path.startsWith('/') ? path : `/${path}`;
  
  // Remove existing locale prefix if present
  let cleanPath = normalized;
  for (const loc of locales) {
    if (cleanPath === `/${loc}` || cleanPath.startsWith(`/${loc}/`)) {
      cleanPath = cleanPath.slice(loc.length + 1) || '/';
      break;
    }
  }

  if (lang === defaultLocale) {
    return cleanPath;
  }

  return cleanPath === '/' ? `/${lang}` : `/${lang}${cleanPath}`;
}

export function getAlternateLocalePath(pathname: string, targetLang: Locale): string {
  return getLocalizedPath(pathname, targetLang);
}

export interface HreflangEntry {
  lang: string;
  href: string;
}

export function getHreflangs(siteUrl: string, pathname: string): HreflangEntry[] {
  const base = siteUrl.replace(/\/$/, '');
  const viPath = getLocalizedPath(pathname, 'vi');
  const enPath = getLocalizedPath(pathname, 'en');

  return [
    { lang: 'vi-VN', href: `${base}${viPath}` },
    { lang: 'en-US', href: `${base}${enPath}` },
    { lang: 'x-default', href: `${base}${viPath}` },
  ];
}
