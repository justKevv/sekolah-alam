export const ARTICLE_CATEGORIES = [
	"berita",
	"artikel",
	"opini",
	"blog",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export function isArticleCategory(value: string): value is ArticleCategory {
	return (ARTICLE_CATEGORIES as readonly string[]).includes(value);
}
