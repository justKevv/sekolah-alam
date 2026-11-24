import type { PortableTextComponents } from "@portabletext/react";
import { PortableText } from "@portabletext/react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { ComponentProps, ReactNode } from "react";
import ContentDetailLayout from "#/components/sai/ContentDetailLayout";
import Navbar from "#/components/sai/Navbar";
import NotFoundMessage from "#/components/sai/NotFoundMessage";
import { isArticleCategory } from "#/lib/articleCategories";
import { formatDateTime } from "#/lib/format";
import { sanityClient } from "#/lib/sanity/client";
import { articleSlug } from "#/lib/slugify";
import * as m from "#/paraglide/messages";

type PortableTextValue = NonNullable<
	ComponentProps<typeof PortableText>["value"]
>;

type ArticleDocument = {
	title: string;
	publishedAt: string;
	body: PortableTextValue;
	imageUrl?: string;
};

const ARTICLE_DETAIL_QUERY = `*[_type == $category] | order(publishedAt desc){
  title,
  publishedAt,
  body,
  "imageUrl": image.asset->url
}`;

const portableTextComponents: PortableTextComponents = {
	block: {
		normal: ({ children }: { children?: ReactNode }) => (
			<p className="text-neutral-700 text-base sm:text-lg font-normal font-formata leading-7 sm:leading-8 mb-4 last:mb-0">
				{children}
			</p>
		),
		blockquote: ({ children }: { children?: ReactNode }) => (
			<blockquote className="border-l-4 border-custom-jingga-SAI-500 bg-orange-50 px-4 py-3 my-6 italic text-neutral-600">
				{children}
			</blockquote>
		),
	},
	marks: {
		em: ({ children }: { children?: ReactNode }) => (
			<em className="italic">{children}</em>
		),
		strong: ({ children }: { children?: ReactNode }) => (
			<strong className="font-bold">{children}</strong>
		),
	},
};

const getArticle = createServerFn({ method: "GET" })
	.validator((data: { category: string; slug: string }) => data)
	.handler(async ({ data }) => {
		if (!isArticleCategory(data.category)) {
			return null;
		}

		const articles = await sanityClient.fetch<ArticleDocument[]>(
			ARTICLE_DETAIL_QUERY,
			{ category: data.category },
		);

		return (
			articles.find((item) => articleSlug(item.title) === data.slug) ?? null
		);
	});

export const Route = createFileRoute(
	"/_sai/insight-&-solution/inspirasi/$category/$slug",
)({
	loader: async ({ params }) => {
		const article = await getArticle({ data: params });

		if (!article) {
			throw notFound();
		}

		return article;
	},
	head: ({ loaderData }) => ({
		meta: [
			{
				title: `${loaderData?.title ?? m.nav_artikel()} | Sekolah Alam Indonesia`,
			},
		],
	}),
	notFoundComponent: () => (
		<NotFoundMessage
			message={m.inspiration_article_not_found()}
			backHref="/insight-&-solution/inspirasi"
			backLabel={m.inspiration_back_to_list()}
		/>
	),
	component: InspirationDetailPage,
});

function InspirationDetailPage() {
	const article = Route.useLoaderData();

	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar
				color="bg-custom-navbar-white"
				opacity={100}
				activeTextColor="text-custom-navbar-text-grey"
				svgStrokeColor="#5B5B5B"
			/>

			<ContentDetailLayout
				title={article.title}
				date={formatDateTime(article.publishedAt)}
				backLabel={m.inspiration_article_back_to_list()}
			>
				<div className="w-full h-auto sm:h-64 md:h-80 lg:h-[456px] py-2 sm:py-4 md:py-6 lg:py-10 bg-Primary-Jingga-SAI-Jingga-SAI-500 rounded-lg sm:rounded-2xl inline-flex justify-center items-center gap-6 sm:gap-10 overflow-hidden mb-6">
					{article.imageUrl ? (
						<img
							width={1600}
							height={1200}
							alt={article.title || "Content image"}
							className="w-full h-full object-cover rounded-lg"
							src={article.imageUrl}
						/>
					) : (
						<div className="w-full h-full bg-neutral-200 rounded-lg" />
					)}
				</div>

				<PortableText
					value={article.body}
					components={portableTextComponents}
				/>
			</ContentDetailLayout>
		</div>
	);
}
