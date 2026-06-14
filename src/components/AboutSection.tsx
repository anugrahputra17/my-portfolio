"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export function AboutSection() {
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
    <section id="about" ref={ref} className="bg-[#0f131d] py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <span className="mb-4 block font-mono text-xs tracking-widest text-emerald-400 uppercase">
              {t("about.label")}
            </span>
            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              {t("about.title")}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-gray-400">
              <p dangerouslySetInnerHTML={{ __html: t.raw("about.bio1") }} />
              <p>{t("about.bio2")}</p>
            </div>
          </div>

          <div className="reveal grid grid-cols-2 gap-4">
            <div className="glass-card flex flex-col items-center rounded-xl p-6 text-center">
              <div className="mb-2 text-3xl font-extrabold text-emerald-400">
                {t("about.stats.years")}
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-gray-500">
                {t("about.stats.yearsLabel")}
              </span>
            </div>
            <div className="glass-card flex flex-col items-center rounded-xl p-6 text-center">
              <div className="mb-2 text-3xl font-extrabold text-emerald-400">
                {t("about.stats.projects")}
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-gray-500">
                {t("about.stats.projectsLabel")}
              </span>
            </div>
            <div className="glass-card col-span-2 flex flex-col items-center rounded-xl p-6 text-center">
              <span
                className="material-symbols-outlined mb-2 text-3xl text-emerald-400"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified_user
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-gray-500">
                {t("about.stats.certLabel")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
