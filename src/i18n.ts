export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export const languageNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
};

export const homePaths: Record<Locale, string> = {
  es: "/",
  en: "/en/",
};
