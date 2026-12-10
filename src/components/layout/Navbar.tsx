"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/core/ThemeToggle";
import { LanguageSwitcher } from "@/components/core/LanguageSwitcher";

const navLinks = ["about", "expertise", "projects", "experience", "certifications"];

export function Navbar() {
  const t = useTranslations();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-[#0b0f19]/95 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800/30 shadow-xl"
          : "bg-white/80 dark:bg-[#0b0f19]/80 backdrop-blur-xl"
      } h-20`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => handleNav(e, "home")}
          className="text-lg font-bold tracking-tighter text-gray-900 dark:text-white"
        >
          M.A.P
        </a>

        <nav className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              onClick={(e) => handleNav(e, link)}
              className="text-base font-medium text-gray-400 transition-colors duration-300 hover:text-emerald-400"
            >
              {t(`nav.${link}`)}
            </a>
          ))}
          <Link
            href="/blog"
            className="text-base font-medium text-gray-400 transition-colors duration-300 hover:text-emerald-400"
          >
            {t("nav.blog")}
          </Link>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <a
            href="#contact"
            onClick={(e) => handleNav(e, "contact")}
            className="rounded-lg bg-emerald-500 px-6 py-2 text-sm font-bold text-white transition-transform hover:opacity-90 active:scale-95"
          >
            {t("nav.contact")}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-gray-300 hover:text-white"
            aria-label="Menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-gray-200 dark:border-gray-800/30 bg-white/95 dark:bg-[#0b0f19]/95 backdrop-blur-xl lg:hidden">
          <div className="space-y-1 px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link}`}
                onClick={(e) => handleNav(e, link)}
                className="block rounded-lg px-3 py-2 text-base font-medium text-gray-400 transition-colors hover:text-emerald-400"
              >
                {t(`nav.${link}`)}
              </a>
            ))}
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-medium text-gray-400 transition-colors hover:text-emerald-400"
            >
              {t("nav.blog")}
            </Link>
            <a
              href="#contact"
              onClick={(e) => handleNav(e, "contact")}
              className="mt-2 block rounded-lg bg-emerald-500 px-6 py-2 text-center text-sm font-bold text-white transition-transform hover:opacity-90 active:scale-95"
            >
              {t("nav.contact")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
