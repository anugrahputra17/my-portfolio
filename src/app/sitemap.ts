import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getBlogPosts, getProjects } from "@/lib/content";
import { absoluteLanguageAlternates, absoluteUrl } from "@/lib/site";

const staticPaths: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
];

function toDate(value: string | undefined, fallback: Date): Date {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const { path, changeFrequency, priority } of staticPaths) {
    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(locale, path),
        lastModified: now,
        changeFrequency,
        priority,
        alternates: { languages: absoluteLanguageAlternates(path) },
      });
    }
  }

  for (const post of getBlogPosts()) {
    const path = `/blog/${post.slug}`;

    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(locale, path),
        lastModified: toDate(post.date, now),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: absoluteLanguageAlternates(path) },
      });
    }
  }

  for (const project of getProjects()) {
    const path = `/projects/${project.slug}`;

    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(locale, path),
        lastModified: toDate(project.date, now),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: absoluteLanguageAlternates(path) },
      });
    }
  }

  return entries;
}
