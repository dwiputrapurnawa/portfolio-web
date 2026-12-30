import type { Metadata } from "next";
import { getDictionary, type Locale } from "./dictionaries";

export function getPortfolioMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL("https://dwiputra.my.id"),
    title: "Ida Bagus Dwi Putra Purnawa — Full Stack Web Developer",
    description: getDictionary(locale).metadata,
    alternates: {
      canonical: locale === "id" ? "/" : "/en",
      languages: { id: "/", en: "/en", "x-default": "/" },
    },
    icons: { icon: "/favicon.svg" },
  };
}
