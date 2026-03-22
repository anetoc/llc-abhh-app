import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Consenso LLC — ABHH",
    short_name: "LLC",
    description: "Consenso Brasileiro de Leucemia Linfocítica Crônica",
    start_url: "/pt",
    display: "standalone",
    background_color: "#f5f0eb",
    theme_color: "#811519",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
