import type { MetadataRoute } from "next";
const site = process.env.NEXT_PUBLIC_SITE_URL;
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site) return [];
  return ["/", "/services", "/projects", "/about", "/pricing", "/contact"].map(
    (path) => ({ url: new URL(path, site).toString() }),
  );
}
