import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getBlogPosts } from "@/lib/content";
import { languageAlternates, localePath } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });

  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: localePath(locale, "/blog"),
      languages: languageAlternates("/blog"),
    },
    openGraph: {
      title: t("title"),
      description: t("subtitle"),
      url: localePath(locale, "/blog"),
      type: "website",
    },
  };
}

function formatDate(date: string | undefined, locale: string) {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export default async function BlogIndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "blog" });
  const posts = getBlogPosts();

  return (
    <div className="mx-auto max-w-4xl px-4 py-32 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-emerald-400 dark:text-gray-400"
      >
        <span className="material-symbols-outlined text-base">arrow_back</span>
        {t("backToHome")}
      </Link>

      <div className="mb-12">
        <span className="mb-4 block font-mono text-xs tracking-widest text-emerald-400 uppercase">
          {t("label")}
        </span>
        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
          {t("subtitle")}
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">{t("empty")}</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="glass-card group block rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-emerald-400">
                  {formatDate(post.date, locale)}
                </span>
                {post.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-200 px-2.5 py-0.5 font-mono text-[10px] text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h2 className="mb-2 text-xl font-semibold text-gray-900 transition-colors group-hover:text-emerald-400 dark:text-white">
                {post.title}
              </h2>

              <p className="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {post.description}
              </p>

              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
                {t("readMore")}
                <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
