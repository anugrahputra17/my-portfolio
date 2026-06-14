"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

const expertiseKeys = ["pm", "qa", "dev"];

const expertiseIcons: Record<string, string> = {
  pm: "architecture",
  qa: "settings_suggest",
  dev: "terminal",
};

export function ExpertiseSection() {
  const t = useTranslations();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("active");
        });
      },
      { threshold: 0.1 }
    );
    const els = ref.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="expertise" ref={ref} className="py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="reveal mb-12 text-center">
          <span className="mb-4 block font-mono text-xs tracking-widest text-emerald-400 uppercase">
            {t("expertise.label")}
          </span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {t("expertise.title")}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {expertiseKeys.map((key) => {
            const tags = t.raw(`expertise.items.${key}.tags`) as string[];
            return (
              <div
                key={key}
                className="reveal glass-card flex h-full flex-col rounded-xl border-l-4 border-l-emerald-500 p-6"
              >
                <span className="material-symbols-outlined mb-4 text-3xl text-emerald-400">
                  {expertiseIcons[key]}
                </span>
                <h3 className="mb-4 text-2xl font-semibold text-white">
                  {t(`expertise.items.${key}.title`)}
                </h3>
                <p className="mb-6 flex-1 text-base leading-relaxed text-gray-400">
                  {t(`expertise.items.${key}.desc`)}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 rounded-sm border-l-2 border-l-emerald-500 bg-gray-800/50 px-3 py-1 font-mono text-xs text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
