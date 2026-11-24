import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import InspirationContent from "#/components/sai/InspirationContent";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import { ARTICLE_CATEGORIES } from "#/lib/articleCategories";
import { formatDateTime } from "#/lib/format";
import { sanityClient } from "#/lib/sanity/client";
import type { Locale } from "#/lib/sanity/localization";
import {
	translatedDocumentListParams,
	translatedDocumentListQuery,
} from "#/lib/sanity/queries";
import * as m from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

type ArticleDocument = {
	title: string;
	publishedAt: string;
	slug: string;
	imageUrl?: string;
};

const getArticleList = createServerFn({ method: "GET" })
	.validator((data: { locale: Locale }) => data)
	.handler(async ({ data }) => {
		const locale = data.locale;
		const lists = await Promise.all(
			ARTICLE_CATEGORIES.map((category) =>
				sanityClient.fetch<ArticleDocument[]>(
					translatedDocumentListQuery(category),
					translatedDocumentListParams(category, locale),
				),
			),
		);

		const articlesByCategory = Object.fromEntries(
			ARTICLE_CATEGORIES.map((category, index) => [
				category,
				lists[index].map((item) => ({
					title: item.title,
					slug: item.slug,
					date: formatDateTime(item.publishedAt, locale) ?? "",
					image: item.imageUrl || "https://placehold.co/262x179",
				})),
			]),
		);

		return { articlesByCategory };
	});

export const Route = createFileRoute("/_sai/insight-&-solution/inspirasi/")({
	loader: () => getArticleList({ data: { locale: getLocale() } }),
	head: () => ({
		meta: [{ title: `${m.nav_inspirasi()} | Sekolah Alam Indonesia` }],
	}),
	component: InspirationPage,
});

function InspirationPage() {
	const { articlesByCategory } = Route.useLoaderData();

	return (
		<div className="w-full min-h-fit flex flex-col">
			<Navbar />

			<PageHeader
				title={m.nav_inspirasi()}
				backgroundColor="bg-custom-jingga-SAI-500"
				decorationColor="custom-jingga-SAI-400"
			/>

			<InspirationContent articlesByCategory={articlesByCategory} />
		</div>
	);
}
