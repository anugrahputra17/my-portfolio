"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export function CertificationsSection() {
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

  const items = t.raw("certifications.items") as Array<{ title: string; issuer: string }>;

  return (
    <section id="certifications" ref={ref} className="bg-[#0f131d] py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="reveal mb-12 text-center">
          <span className="mb-4 block font-mono text-xs tracking-widest text-emerald-400 uppercase">
            {t("certifications.label")}
          </span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {t("certifications.title")}
          </h2>
        </div>

        <div className="reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((cert, i) => (
            <div
              key={i}
              className="glass-card flex items-center gap-4 rounded-xl p-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/10">
                <span className="material-symbols-outlined text-emerald-400">
                  verified
                </span>
              </div>
              <div>
                <h5 className="text-lg font-semibold leading-tight text-white">
                  {cert.title}
                </h5>
                <p className="text-xs text-gray-500">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
