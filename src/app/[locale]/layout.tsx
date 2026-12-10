import type { Metadata } from "next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import localFont from "next/font/local";
import { Providers } from "@/components/core/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";
import "../globals.css";

// Self-hosted (OFL) instead of next/font/google: the Google loader currently
// fails on Vercel's Turbopack build ("Can't resolve
// '@vercel/turbopack-next/internal/font/google/font'").
const plusJakartaSans = localFont({
  src: "../../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-display",
});

const jetbrainsMono = localFont({
  src: "../../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-mono",
});

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const tHome = await getTranslations({ locale, namespace: "home" });
  const tHero = await getTranslations({ locale, namespace: "hero" });

  const title = `${tHome("name")} — ${tHome("role")}`;
  const description = tHero("tagline");

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${tHome("name")}`,
    },
    description,
    applicationName: tHome("name"),
    authors: [{ name: tHome("name") }],
    creator: tHome("name"),
    publisher: tHome("name"),
    category: "technology",
    keywords: [
      "Software Quality Assurance",
      "QA Engineer",
      "Test Automation",
      "IT Project Management",
      "Katalon",
      "Cypress",
      "Muhammad Anugrah Putra",
    ],
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    openGraph: {
      type: "website",
      siteName: tHome("name"),
      locale: locale === "id" ? "id_ID" : "en_US",
      title,
      description,
    },
    twitter: {
      card: "summary",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Enables static rendering: without this, next-intl reads request headers
  // and every nested page throws DYNAMIC_SERVER_USAGE during prerendering.
  setRequestLocale(locale);

  const messages = await getMessages({ locale });

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} custom-scrollbar overflow-x-hidden font-display antialiased bg-white text-gray-900 dark:bg-[#0b0f19] dark:text-[#dfe2f1]`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'light' || (!theme && window.matchMedia('(prefers-color-scheme: light)').matches)) {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            `,
          }}
        />
        <div className="bg-particle" />
        <Providers locale={locale} messages={messages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
