import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import createMDX from "@next/mdx";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const withMDX = createMDX();

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  pageExtensions: ["ts", "tsx", "mdx"],
  experimental: {
    // Provides a real 404 page for unmatched URLs. Needed because the root
    // layout is a passthrough and the only layout lives in `[locale]`.
    globalNotFound: true,
  },
};

export default withNextIntl(withMDX(nextConfig));
