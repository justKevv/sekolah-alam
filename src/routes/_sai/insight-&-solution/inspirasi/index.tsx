import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import InspirationContent from "#/components/sai/InspirationContent";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import { ARTICLE_CATEGORIES } from "#/lib/articleCategories";
import { formatDateTime } from "#/lib/format";
import { sanityClient } from "#/lib/sanity/client";
import { articleSlug } from "#/lib/slugify";
import * as m from "#/paraglide/messages";

type ArticleDocument = {
	title: string;
	publishedAt: string;
	imageUrl?: string;
};

const ARTICLES_QUERY = `*[_type == $category] | order(publishedAt desc){
  title,
  publishedAt,
  "imageUrl": image.asset->url
}`;

const getArticleList = createServerFn({ method: "GET" }).handler(async () => {
	const lists = await Promise.all(
		ARTICLE_CATEGORIES.map((category) =>
			sanityClient.fetch<ArticleDocument[]>(ARTICLES_QUERY, { category }),
		),
	);

	const articlesByCategory = Object.fromEntries(
		ARTICLE_CATEGORIES.map((category, index) => [
			category,
			lists[index].map((item) => ({
				title: item.title,
				slug: articleSlug(item.title),
				date: formatDateTime(item.publishedAt) ?? "",
				image: item.imageUrl || "https://placehold.co/262x179",
			})),
		]),
	);

	return { articlesByCategory };
});

export const Route = createFileRoute("/_sai/insight-&-solution/inspirasi/")({
	loader: () => getArticleList(),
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
