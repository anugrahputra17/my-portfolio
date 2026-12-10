import { getMessages, setRequestLocale } from "next-intl/server";
import localFont from "next/font/local";
import { Providers } from "@/components/core/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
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
