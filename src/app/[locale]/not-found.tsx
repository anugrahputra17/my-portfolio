"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function LocaleNotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="glass-card flex w-full max-w-lg flex-col items-center rounded-3xl p-10 text-center">
        <span className="material-symbols-outlined mb-4 text-5xl text-emerald-400">
          search_off
        </span>
        <p className="mb-2 font-mono text-xs tracking-widest text-emerald-400 uppercase">
          404
        </p>
        <h1 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">
          {t("title")}
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          {t("body")}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-6 py-3 text-sm font-bold text-gray-900 transition-colors hover:border-emerald-500 dark:border-gray-600 dark:text-white"
        >
          <span className="material-symbols-outlined text-base">home</span>
          {t("cta")}
        </Link>
      </div>
    </div>
  );
}
