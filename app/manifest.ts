import type {MetadataRoute} from "next";
import {SITE} from "@/constants/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.title,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#05070e",
    theme_color: "#05070e",
    icons: [
      {src: "/icon.svg", sizes: "any", type: "image/svg+xml"},
      {src: "/icons/icon-192.png", sizes: "192x192", type: "image/png"},
      {src: "/icons/icon-512.png", sizes: "512x512", type: "image/png"},
      {src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable"},
    ],
  };
}
