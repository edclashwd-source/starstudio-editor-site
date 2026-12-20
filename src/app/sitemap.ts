import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { docs } from "@/data/docs";

const base = "https://starstudio.web.app";
const routes = [
  "", "/tools/", "/features/", "/docs/", "/community/", "/download/", "/launch/", "/changelog/", "/roadmap/",
  "/about/", "/faq/", "/privacy/", "/terms/", "/support/", "/contact/", "/credits/", "/admin/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = routes.map((r) => ({ url: `${base}${r}`, lastModified: new Date() }));
  const docEntries = docs.map((d) => ({ url: `${base}/docs/${d.slug}/`, lastModified: new Date() }));
  return [...staticEntries, ...docEntries];
}
