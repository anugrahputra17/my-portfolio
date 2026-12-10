"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { trackEvent } from "@/lib/analytics";

type Status =
  | "idle"
  | "sending"
  | "success"
  | "invalid"
  | "error"
  | "not_configured";

const inputClasses =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-900/40 dark:text-white dark:placeholder:text-gray-500";

const labelClasses =
  "mb-1.5 block font-mono text-xs uppercase tracking-widest text-gray-500";

const panelClasses =
  "rounded-2xl border border-gray-200/70 bg-white/60 p-6 backdrop-blur sm:p-8 dark:border-gray-700/40 dark:bg-gray-900/40";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const t = useTranslations("contactForm");
  const tInfo = useTranslations("contactInfo");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const website = String(formData.get("website") ?? "");

    if (!name || !EMAIL_PATTERN.test(email) || message.length < 10) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      if (response.ok) {
        form.reset();
        setStatus("success");
        trackEvent("contact_submit");
      } else if (response.status === 503) {
        setStatus("not_configured");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className={`${panelClasses} flex min-h-[320px] flex-col items-center justify-center text-center`}>
        <span className="material-symbols-outlined mb-4 text-5xl text-emerald-400">
          check_circle
        </span>
        <p className="max-w-sm text-base leading-relaxed text-gray-600 dark:text-gray-300">
          {t("success")}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-bold text-gray-900 transition-colors hover:border-emerald-500 dark:border-gray-600 dark:text-white"
        >
          {t("sendAnother")}
          <span className="material-symbols-outlined text-base">edit</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={panelClasses}
    >
      <h3 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
        {t("title")}
      </h3>

      <div className="space-y-4">
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            {t("name")}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            placeholder={t("namePlaceholder")}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            {t("email")}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClasses}>
            {t("message")}
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            placeholder={t("messagePlaceholder")}
            className={`${inputClasses} resize-y`}
          />
        </div>

        {/* Honeypot: bots fill this, humans never see it. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
      </div>

      {status !== "idle" && status !== "sending" && (
        <p
          role="status"
          className="mt-4 text-sm leading-relaxed text-red-500 dark:text-red-400"
        >
          {status === "invalid" && t("invalid")}
          {status === "error" && t("error")}
          {status === "not_configured" && (
            <>
              {t("notConfigured")}{" "}
              <a
                href={`mailto:${tInfo("email")}`}
                className="font-semibold underline underline-offset-2 hover:text-emerald-400"
              >
                {tInfo("email")}
              </a>
            </>
          )}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-gray-900 transition-transform hover:scale-[1.01] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 dark:text-white"
      >
        {status === "sending" ? t("sending") : t("submit")}
        <span className="material-symbols-outlined text-base">send</span>
      </button>
    </form>
  );
}
