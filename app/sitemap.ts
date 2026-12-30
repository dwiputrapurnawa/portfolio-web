import type { MetadataRoute } from "next";
import { banyuatisPaths } from "./i18n/banyuatis-case-study";
import { portfolioPaths, siteOrigin } from "./i18n/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [portfolioPaths, banyuatisPaths].flatMap((paths) => {
    const id = new URL(paths.id, siteOrigin).href;
    const en = new URL(paths.en, siteOrigin).href;
    const languages = { id, en, "x-default": id };

    return [id, en].map((url) => ({ url, alternates: { languages } }));
  });
}
