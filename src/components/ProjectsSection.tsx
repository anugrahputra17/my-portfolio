"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

const projectKeys = ["qa", "api"];

export function ProjectsSection() {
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
    <section id="projects" ref={ref} className="bg-[#0f131d] py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="reveal mb-12">
          <span className="mb-4 block font-mono text-xs tracking-widest text-emerald-400 uppercase">
            {t("projects.label")}
          </span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {t("projects.title")}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projectKeys.map((key) => {
            const p = t.raw(`projects.items.${key}`) as Record<string, string>;

            return (
              <div
                key={key}
                className="reveal glass-card group rounded-2xl p-8"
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

                <h3 className="mb-6 text-2xl font-semibold text-white">
                  {p.title}
                </h3>

                <div className="space-y-4">
                  <div>
                    <p className="mb-1 text-sm font-bold uppercase tracking-wider text-white">
                      The Challenge
                    </p>
                    <p className="text-base leading-relaxed text-gray-400">
                      {p.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-bold uppercase tracking-wider text-white">
                      The Solution
                    </p>
                    <p className="text-base leading-relaxed text-gray-400">
                      {p.solution}
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-4">
                    <p className="mb-1 text-sm font-bold uppercase tracking-wider text-emerald-400">
                      Key Result
                    </p>
                    <p className="text-base font-bold text-white">
                      {p.result}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
