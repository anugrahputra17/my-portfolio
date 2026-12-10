"use client";

import { useTranslations } from "next-intl";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { trackEvent } from "@/lib/analytics";
import { ContactForm } from "./ContactForm";

export function CTASection() {
  const t = useTranslations();
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="reveal glass-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                {t("cta.title")}
              </h2>
              <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                {t("cta.subtitle")}
              </p>

              <p className="mt-8 mb-3 font-mono text-[11px] uppercase tracking-widest text-gray-500">
                {t("contactForm.note")}
              </p>
              <div className="space-y-3 font-mono text-xs text-gray-600 dark:text-gray-400">
                <a
                  href={`mailto:${t("contactInfo.email")}`}
                  onClick={() => trackEvent("email_click", { location: "cta" })}
                  className="flex items-center gap-2 transition-colors hover:text-emerald-400"
                >
                  <span className="material-symbols-outlined text-base">mail</span>
                  {t("contactInfo.email")}
                </a>
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">location_on</span>
                  {t("contactInfo.location")}
                </span>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
