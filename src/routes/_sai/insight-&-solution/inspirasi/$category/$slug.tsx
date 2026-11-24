import type { PortableTextComponents } from "@portabletext/react";
import { PortableText } from "@portabletext/react";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { ComponentProps, ReactNode } from "react";
import ContentDetailLayout from "#/components/sai/ContentDetailLayout";
import Navbar from "#/components/sai/Navbar";
import NotFoundMessage from "#/components/sai/NotFoundMessage";
import { isArticleCategory } from "#/lib/articleCategories";
import { formatDateTime } from "#/lib/format";
import { sanityClient } from "#/lib/sanity/client";
import type { Locale } from "#/lib/sanity/localization";
import {
	translatedDocumentByIdParams,
	translatedDocumentByIdQuery,
	translatedDocumentBySlugParams,
	translatedDocumentBySlugQuery,
} from "#/lib/sanity/queries";
import * as m from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

type PortableTextValue = NonNullable<
	ComponentProps<typeof PortableText>["value"]
>;

type ArticleDocument = {
	_id?: string;
	slug?: string;
	title: string;
	publishedAt: string;
	body: PortableTextValue;
	imageUrl?: string;
};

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
	.validator((data: { category: string; slug: string; locale: Locale }) => data)
	.handler(async ({ data }) => {
		if (!isArticleCategory(data.category)) {
			return { post: null, isLegacy: false };
		}

		const locale = data.locale;
		const post = await sanityClient.fetch<ArticleDocument | null>(
			translatedDocumentBySlugQuery(data.category),
			translatedDocumentBySlugParams(data.category, locale, data.slug),
		);

		if (post) return { post, isLegacy: false };

		const legacyPost = await sanityClient.fetch<ArticleDocument | null>(
			translatedDocumentByIdQuery(data.category),
			translatedDocumentByIdParams(data.category, locale, data.slug),
		);

		return { post: legacyPost, isLegacy: Boolean(legacyPost) };
	});

export const Route = createFileRoute(
	"/_sai/insight-&-solution/inspirasi/$category/$slug",
)({
	loader: async ({ params }) => {
		const result = await getArticle({
			data: { ...params, locale: getLocale() },
		});

		if (!result.post) {
			throw notFound();
		}

		if (result.isLegacy && result.post.slug) {
			throw redirect({
				to: "/insight-&-solution/inspirasi/$category/$slug",
				params: { category: params.category, slug: result.post.slug },
				replace: true,
			});
		}

		return result.post;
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
