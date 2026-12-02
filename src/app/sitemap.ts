import type { MetadataRoute } from "next";

const SITE_URL = "https://zizkovskytunel.cz";
const LOCALES = ["cs", "en"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const homepageEntries = LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: {
      languages: Object.fromEntries(
        LOCALES.map((l) => [l, `${SITE_URL}/${l}`])
      ),
    },
  }));

  return homepageEntries;
}
