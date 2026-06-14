"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export function HeroSection() {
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
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center pt-20 hero-gradient"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-20 px-6 lg:grid-cols-12 lg:px-8">
        <div className="float-anim lg:col-span-8">
          <div className="reveal mb-4 flex items-center gap-2">
            <span className="status-pip bg-emerald-400" />
            <span className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
              {t("hero.status")}
            </span>
          </div>

          <h1 className="reveal mb-2 text-[40px] font-extrabold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            {t("hero.greeting")}{" "}
            <span className="text-emerald-400">{t("hero.name")}</span>
          </h1>

          <div className="reveal mb-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-bold tracking-wider text-emerald-400 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {t("hero.badge")}
            </span>
          </div>

          <p className="reveal mb-8 max-w-2xl text-lg leading-relaxed text-gray-400">
            {t("hero.tagline")}
          </p>

          <div className="reveal flex flex-wrap gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-8 py-4 text-sm font-bold text-white transition-transform hover:scale-105 active:scale-95"
            >
              {t("hero.cta")}
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
            <a
              href="/cv.pdf"
              download
              className="rounded-xl border border-gray-600 px-8 py-4 text-sm font-bold text-white transition-colors hover:border-emerald-500 active:scale-95"
            >
              {t("hero.learnMore")}
            </a>
          </div>
        </div>

        <div className="hidden flex-col items-center gap-4 lg:absolute lg:right-8 lg:top-1/2 lg:-translate-y-1/2 lg:flex">
          <a
            href="https://github.com/anugrahputra17"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card flex h-12 w-12 items-center justify-center rounded-full transition-all hover:text-emerald-400 active:scale-90"
          >
            <span className="material-symbols-outlined">code</span>
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-anugrah-putra-739a6515a/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card flex h-12 w-12 items-center justify-center rounded-full transition-all hover:text-emerald-400 active:scale-90"
          >
            <span className="material-symbols-outlined">link</span>
          </a>
          <a
            href="mailto:contact@anugrahputra.com"
            className="glass-card flex h-12 w-12 items-center justify-center rounded-full transition-all hover:text-emerald-400 active:scale-90"
          >
            <span className="material-symbols-outlined">mail</span>
          </a>
        </div>
      </div>
    </section>
  );
}
