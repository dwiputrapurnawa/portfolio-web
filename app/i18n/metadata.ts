import type { Metadata } from "next";
import { getDictionary, type Locale } from "./dictionaries";

export const siteOrigin = "https://dwiputra.my.id";
export const portfolioPaths = { id: "/", en: "/en" } as const;

export function getPortfolioMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(siteOrigin),
    title: "Ida Bagus Dwi Putra Purnawa — Full Stack Web Developer",
    description: getDictionary(locale).metadata,
    alternates: {
      canonical: portfolioPaths[locale],
      languages: { ...portfolioPaths, "x-default": portfolioPaths.id },
    },
    icons: { icon: "/favicon.svg" },
  };
}
