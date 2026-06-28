"use client";

import { useTranslations } from "next-intl";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function CTASection() {
  const t = useTranslations();
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="reveal relative overflow-hidden rounded-3xl glass-card p-12 text-center">
          <div className="relative z-10">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              {t("cta.title")}
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              {t("cta.subtitle")}
            </p>
            <a
              href="mailto:contact@anugrahputra.com"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-8 py-4 text-sm font-bold text-gray-900 dark:text-white transition-transform hover:scale-105 active:scale-95"
            >
              {t("cta.button")}
              <span className="material-symbols-outlined">send</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
