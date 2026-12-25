import { site, vehicules } from "@/data/site";
export default function sitemap() {
  return ["", "/vehicules", "/personnaliser", "/services", "/agence", "/contact", ...vehicules.map((v) => `/vehicules/${v.slug}`)].map((p) => ({ url: site.url + p }));
}
