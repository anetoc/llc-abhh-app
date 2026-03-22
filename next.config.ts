import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import createNextIntlPlugin from "next-intl/plugin";
import withSerwistInit from "@serwist/next";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

const withMDX = createMDX({});

// Serwist requires webpack (not compatible with output: "export" + Turbopack).
// We wrap with disable:true so the manifest and metadata still work (installability),
// while the service worker can be enabled once the project moves to a server-rendered deploy.
const withSerwist = withSerwistInit({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  disable: true,
});

export default withSerwist(withNextIntl(withMDX(nextConfig)));
