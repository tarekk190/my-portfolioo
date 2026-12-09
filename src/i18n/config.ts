import { content as en, type SiteContent } from "@/content/content";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

/** Locales that are actually built and routable. Add "ar" once content.ar.ts exists. */
export const enabledLocales: Locale[] = ["en"];
export const defaultLocale: Locale = "en";

export const isEnabledLocale = (value: string): value is Locale =>
  (enabledLocales as string[]).includes(value);

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

const dictionaries: Record<Locale, SiteContent> = {
  en,
  ar: en, // TODO: replace with content.ar.ts
};

export const getContent = (locale: Locale): SiteContent => dictionaries[locale];
