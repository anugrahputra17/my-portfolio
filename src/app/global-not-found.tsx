/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-display",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "404 — Page not found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className="dark">
      <body
        className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} custom-scrollbar bg-[#0b0f19] font-display text-[#dfe2f1] antialiased`}
      >
        <div className="flex min-h-screen items-center justify-center px-4 py-24">
          <div className="glass-card flex w-full max-w-lg flex-col items-center rounded-3xl p-10 text-center">
            <span className="material-symbols-outlined mb-4 text-5xl text-emerald-400">
              search_off
            </span>
            <p className="mb-2 font-mono text-xs tracking-widest text-emerald-400 uppercase">
              404
            </p>
            <h1 className="mb-3 text-2xl font-bold text-white">
              Page not found
            </h1>
            <p className="mb-1 text-sm leading-relaxed text-gray-400">
              The page you are looking for doesn&apos;t exist or has been moved.
            </p>
            <p className="mb-8 text-sm leading-relaxed text-gray-400">
              Halaman yang Anda cari tidak ada atau sudah dipindahkan.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-emerald-500"
            >
              <span className="material-symbols-outlined text-base">home</span>
              Back to home / Kembali ke beranda
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
