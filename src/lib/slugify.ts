type SlugifyOptions = {
	lower?: boolean;
	remove?: RegExp;
};

const DEFAULT_REMOVE = /[^\w\s$*_+~.()'"!\-:@]+/g;

export function slugify(
	input: string,
	{ lower = false, remove = DEFAULT_REMOVE }: SlugifyOptions = {},
) {
	const slug = input
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[\u2018\u2019]/g, "'")
		.replace(/[\u201c\u201d]/g, '"')
		.replace(/[\u2013\u2014]/g, "-")
		.replace(remove, "")
		.trim()
		.replace(/\s+/g, "-");

	return lower ? slug.toLowerCase() : slug;
}

export function articleSlug(title: string) {
	return slugify(title, { lower: true, remove: /[*+~.()'"!:@]/g });
}
