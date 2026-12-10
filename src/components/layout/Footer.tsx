"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="border-t border-gray-800/20 bg-[#0a0e18] py-6">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 md:flex-row lg:px-8">
        <div className="flex flex-col items-center md:items-start">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mb-1 text-lg font-bold text-gray-900 dark:text-white"
          >
            M.A.P
          </a>
          <p className="text-xs text-gray-500">{t("footer.copyright")}</p>
        </div>
        <div className="flex items-center gap-6">
          <Link
            href="/blog"
            className="text-xs text-gray-500 transition-colors hover:text-gray-900 dark:hover:text-white"
          >
            {t("nav.blog")}
          </Link>
          <a
            href="https://www.linkedin.com/in/muhammad-anugrah-putra-739a6515a/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 transition-colors hover:text-gray-900 dark:text-white"
          >
            {t("footer.linkedin")}
          </a>
          <a
            href="https://github.com/anugrahputra17"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 transition-colors hover:text-gray-900 dark:text-white"
          >
            {t("footer.github")}
          </a>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-xs text-gray-500 transition-colors hover:text-gray-900 dark:text-white"
          >
            {t("footer.backToTop")}
          </a>
        </div>
      </div>
    </footer>
  );
}
