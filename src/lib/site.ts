import { routing } from "@/i18n/routing";

const fallbackUrl = "http://localhost:3000";

/**
 * Canonical site origin. Set NEXT_PUBLIC_SITE_URL in production; on Vercel the
 * system URL variables are used as a fallback so metadata never breaks.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : fallbackUrl)
).replace(/\/+$/, "");

/** Locale-aware path for the `as-needed` prefix strategy. */
export function localePath(locale: string, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;

  if (locale === routing.defaultLocale) {
    return normalized;
  }

  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

/** Absolute URL, used by the sitemap and Open Graph tags. */
export function absoluteUrl(locale: string, path: string): string {
  return `${siteUrl}${localePath(locale, path)}`;
}

/** hreflang map for `metadata.alternates.languages` and the sitemap. */
export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    languages[locale] = localePath(locale, path);
  }

  languages["x-default"] = localePath(routing.defaultLocale, path);

  return languages;
}

/** Absolute hreflang map for the sitemap. */
export function absoluteLanguageAlternates(
  path: string
): Record<string, string> {
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    languages[locale] = absoluteUrl(locale, path);
  }

  languages["x-default"] = absoluteUrl(routing.defaultLocale, path);

  return languages;
}
