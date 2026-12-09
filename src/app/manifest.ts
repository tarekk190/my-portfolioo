import type { MetadataRoute } from "next";
import { content } from "@/content/content";

export default function manifest(): MetadataRoute.Manifest {
  const { identity, meta } = content;
  return {
    id: "/en",
    name: `${identity.model} · ${identity.name}`,
    short_name: identity.model,
    description: meta.description,
    start_url: "/en",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#e9e7e1",
    theme_color: "#e9e7e1",
    categories: ["business", "portfolio"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Work", url: "/en#work" },
      { name: "Contact", url: "/en#contact" },
    ],
  };
}
