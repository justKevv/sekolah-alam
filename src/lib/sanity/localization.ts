export const supportedLocales = ["id", "en"] as const;

export type Locale = (typeof supportedLocales)[number];

export const baseLocale: Locale = "id";

export const fieldLocalizedCollectionTypes = [
	"berita",
	"artikel",
	"opini",
	"blog",
	"program",
	"karya",
] as const;

export type FieldLocalizedCollectionType =
	(typeof fieldLocalizedCollectionTypes)[number];

export type LocalizedEntryType = FieldLocalizedCollectionType;

export function isLocale(value: unknown): value is Locale {
	return (
		typeof value === "string" && supportedLocales.includes(value as Locale)
	);
}

export function localeParams(locale: Locale) {
	return { locale, baseLocale };
}
