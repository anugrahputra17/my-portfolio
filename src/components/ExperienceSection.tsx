"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

const expKeys = ["it-officer", "contractor", "dicoding"];

export function ExperienceSection() {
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
    <section id="experience" ref={ref} className="py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="reveal mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-4 block font-mono text-xs tracking-widest text-emerald-400 uppercase">
              {t("experience.label")}
            </span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {t("experience.title")}
            </h2>
          </div>
          <div className="hidden h-px flex-1 bg-gray-800/30 md:block" />
        </div>

        <div className="relative space-y-6 before:absolute before:left-[17px] before:top-0 before:h-full before:w-px before:bg-gray-800/30 md:before:left-1/2">
          {expKeys.map((key, i) => {
            const exp = t.raw(`experience.items.${key}`) as Record<string, unknown>;
            const points = exp.points as string[];
            const isFirst = i === 0;

            return (
              <div
                key={key}
                className={`reveal relative flex flex-col items-center justify-between md:flex-row ${
                  i % 2 === 0 ? "" : "md:flex-row-reverse"
                } group`}
              >
                <div className="hidden w-5/12 md:block">
                  {i % 2 === 0 ? (
                    <div className="pr-12 text-right">
                      <span className="font-mono text-xs text-emerald-400">
                        {exp.date as string}
                      </span>
                    </div>
                  ) : null}
                </div>

                <div
                  className={`absolute left-0 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-[#0b0f19] md:left-1/2 ${
                    isFirst
                      ? "border-emerald-500"
                      : "border-gray-600"
                  }`}
                >
                  <span
                    className={`h-3 w-3 rounded-full ${
                      isFirst ? "animate-pulse bg-emerald-400" : "bg-gray-600"
                    }`}
                  />
                </div>

                <div className="w-full pl-12 md:w-5/12 md:pl-0 md:group-odd:pl-12">
                  <div className="glass-card rounded-xl p-6">
                    <span className="mb-2 block font-mono text-xs text-emerald-400 md:hidden">
                      {exp.date as string}
                    </span>
                    <h4 className="mb-1 text-xl font-semibold text-white">
                      {exp.role as string}
                    </h4>
                    <p className="mb-4 text-sm font-bold text-emerald-400">
                      {exp.company as string}
                    </p>
                    <ul className="list-inside list-disc space-y-2 text-base leading-relaxed text-gray-400">
                      {points.map((point: string, idx: number) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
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
