import type { MetadataRoute } from "next";
import { pieces } from "@/lib/pieces";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/collection", "/workshop", "/timber", "/contact", "/credits", ...pieces.map((p) => `/collection/${p.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
