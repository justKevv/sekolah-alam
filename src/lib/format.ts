import { getLocale } from "#/paraglide/runtime";

export function formatDateTime(value?: string | null, locale?: string) {
	if (!value) return undefined;

	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;

	const datePart = new Intl.DateTimeFormat(locale ?? getLocale(), {
		day: "numeric",
		month: "long",
		year: "numeric",
	}).format(date);
	const timePart = `${String(date.getHours()).padStart(2, "0")}:${String(
		date.getMinutes(),
	).padStart(2, "0")}`;

	return `${datePart}, ${timePart}`;
}
