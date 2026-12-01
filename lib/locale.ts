export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export const localeCookie = "sekko-language";
export const localePaths = { pt: "/", en: "/en" } as const;
export const reservationPaths = { pt: "/reservation", en: "/reservation?lang=en" } as const;
export const languageTags = { pt: "pt-PT", en: "en" } as const;

export function isLocale(value: string): value is Locale {
  return value === "pt" || value === "en";
}
