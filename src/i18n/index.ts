import type { Locale } from "@/lib/site-config";
import type { Dictionary } from "./types";
import { pt } from "./pt";
import { en } from "./en";

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getDictionary(locale: string): Dictionary {
  return locale === "en" ? dictionaries.en : dictionaries.pt;
}

export function isValidLocale(locale: string): locale is Locale {
  return locale === "pt" || locale === "en";
}
