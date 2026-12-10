import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getBlogPost, getBlogSlugs } from "@/lib/content";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Link } from "@/i18n/navigation";
import { languageAlternates, localePath } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

// Unknown slugs return a real 404 instead of a streamed 200 "soft 404".
// (Next.js also logs a harmless "NoFallbackError" for these requests.)
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = getBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return { title: "Article not found" };
  }

  const path = `/blog/${slug}`;

  return {
    title: post.meta.title,
    description: post.meta.description,
    keywords: post.meta.tags,
    alternates: {
      canonical: localePath(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "article",
      title: post.meta.title,
      description: post.meta.description,
      url: localePath(locale, path),
      publishedTime: post.meta.date,
      tags: post.meta.tags,
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getBlogPost(slug);
  if (!post) notFound();

  const t = await getTranslations({ locale, namespace: "blog" });
  const formattedDate = post.meta.date
    ? new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(post.meta.date))
    : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-32 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 transition-colors hover:text-emerald-400"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          {t("backToBlog")}
        </Link>
      </div>

      <div className="glass-card rounded-2xl p-8">
        <div className="mb-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {post.meta.tags?.map((tag: string) => (
              <span
                key={tag}
                className="rounded-full bg-gray-800 px-3 py-1 font-mono text-xs text-gray-600 dark:text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            {post.meta.title}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{post.meta.description}</p>
          {formattedDate && (
            <p className="mt-2 font-mono text-xs text-gray-500">
              {formattedDate}
            </p>
          )}
        </div>

        <div className="prose prose-invert prose-emerald max-w-none">
          <MDXRemote source={post.content} />
        </div>
      </div>
    </div>
  );
}
