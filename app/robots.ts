import type { MetadataRoute } from "next";
import { isLive, site } from "@/content/site";

/** Search engines stay out until the site is on the clinic's own domain. */
export default function robots(): MetadataRoute.Robots {
  return isLive
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
