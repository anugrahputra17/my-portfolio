"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { trackEvent } from "@/lib/analytics";

type Project = {
  icon: string;
  badge: string;
  title: string;
  summary: string;
  result: string;
  slug: string;
};

export function ProjectsSection() {
  const t = useTranslations();
  const ref = useScrollReveal<HTMLElement>();
  const items = t.raw("projects.items") as Record<string, Project>;

  return (
    <section id="projects" ref={ref} className="bg-[#0f131d] py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="reveal mb-12">
          <span className="mb-4 block font-mono text-xs tracking-widest text-emerald-400 uppercase">
            {t("projects.label")}
          </span>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            {t("projects.title")}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(items).map(([key, p]) => (
            <Link
              key={key}
              href={`/projects/${p.slug}`}
              onClick={() => trackEvent("project_open", { slug: p.slug })}
              className="reveal glass-card group flex flex-col rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="mb-6 flex items-start justify-between">
                <span
                  className="material-symbols-outlined text-4xl text-emerald-400"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {p.icon}
                </span>
                <span className="rounded-full border border-emerald-500/30 px-3 py-1 font-mono text-xs text-emerald-400">
                  {p.badge}
                </span>
              </div>

              <h3 className="mb-3 text-2xl font-semibold text-gray-900 dark:text-white">
                {p.title}
              </h3>

              <p className="mb-6 flex-1 text-base leading-relaxed text-gray-600 dark:text-gray-400">
                {p.summary}
              </p>

              <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-4">
                <p className="mb-1 text-sm font-bold uppercase tracking-wider text-emerald-400">
                  Key Result
                </p>
                <p className="text-base font-bold text-gray-900 dark:text-white">
                  {p.result}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
                {t("projects.readMore")}
                <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
